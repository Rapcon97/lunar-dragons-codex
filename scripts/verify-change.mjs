import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

import { changedFiles, integrationLane, lanes, localPlan } from "./verification-plan.mjs";

const textLikeArtifact = /\.(?:js|mjs|cjs|json|jsonc|html|css|txt|sql|yaml|yml|map)$/u;

function run(command, args) {
  let executable = command;
  let commandArgs = args;

  if (command === "npm" && process.platform === "win32") {
    if (!process.env.npm_execpath) {
      throw new Error("Run this verifier through an npm script so npm_execpath is available");
    }
    executable = process.execPath;
    commandArgs = [process.env.npm_execpath, ...args];
  } else if (command === "node") {
    executable = process.execPath;
  }

  const result = spawnSync(executable, commandArgs, { stdio: "inherit", shell: false });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function walkFiles(directory) {
  if (!existsSync(directory)) return [];

  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walkFiles(path) : [path];
  });
}

function auditBuild() {
  const dist = resolve("dist");
  const copiedDevVars = join(dist, "server", ".dev.vars");

  // vinext may copy the local development file into dist. It must never enter a Site archive.
  if (existsSync(copiedDevVars) && statSync(copiedDevVars).isFile()) {
    rmSync(copiedDevVars);
  }

  const files = walkFiles(dist);
  const forbiddenEnvironmentFiles = files.filter((file) => {
    const name = file.split(/[\\/]/u).at(-1) ?? "";
    return name === ".env" || name.startsWith(".env.") || name.startsWith(".dev.vars");
  });

  if (forbiddenEnvironmentFiles.length > 0) {
    throw new Error(
      `Build contains forbidden environment files:\n${forbiddenEnvironmentFiles
        .map((file) => `- ${relative(process.cwd(), file)}`)
        .join("\n")}`,
    );
  }

  const hostingPath = join(dist, ".openai", "hosting.json");
  if (!existsSync(hostingPath)) {
    throw new Error("Build is missing dist/.openai/hosting.json");
  }

  const hosting = JSON.parse(readFileSync(hostingPath, "utf8"));
  if (!hosting.project_id || hosting.d1 !== "DB" || hosting.r2 !== "CHAPTER_ASSETS") {
    throw new Error("Site hosting metadata does not preserve the expected project and logical bindings");
  }

  const stagingMarkers = new Set(["wandering-mud-e6c1"]);
  const stagingConfig = resolve("wrangler.jsonc");

  if (existsSync(stagingConfig)) {
    const configSource = readFileSync(stagingConfig, "utf8");
    for (const match of configSource.matchAll(/"(?:account_id|database_id)"\s*:\s*"([^"]+)"/gu)) {
      stagingMarkers.add(match[1]);
    }
  }

  const stagingMarkerBuffers = [...stagingMarkers].map((marker) => Buffer.from(marker));

  const stagingHits = files.filter((file) => {
    if (!textLikeArtifact.test(file)) return false;

    try {
      const source = readFileSync(file);
      return stagingMarkerBuffers.some((marker) => source.includes(marker));
    } catch {
      return false;
    }
  });

  if (stagingHits.length > 0) {
    throw new Error(
      `Build contains a staging-resource marker:\n${stagingHits
        .map((file) => `- ${relative(process.cwd(), file)}`)
        .join("\n")}`,
    );
  }
}

const [, , requestedLane = "standard", ...inputs] = process.argv;
let lane = requestedLane;
if (requestedLane === "local") {
  const plan = localPlan(inputs);
  if (plan.lane === "local") {
    console.log("Local check only. Selected suites: " + plan.tests.join(", "));
    if (plan.lint.length) run("node", ["node_modules/eslint/bin/eslint.js", "--", ...plan.lint]);
    run("node", ["--experimental-strip-types", "--test", ...plan.tests]);
    console.log("Local checks passed. Milestone and release checks are separate.");
    process.exit(0);
  }
  lane = plan.lane;
} else if (!lanes.includes(requestedLane)) {
  throw new Error("Unknown validation lane: " + requestedLane);
} else if (inputs.length) {
  throw new Error("Only verify:local accepts a file selection.");
}

let files;
try {
  files = changedFiles(args => execFileSync("git", args, { encoding: "utf8" }));
} catch {
  console.warn("Could not establish the full Git change set. Running protected checks.");
  lane = "protected";
}
const effectiveLane = integrationLane(lane, files ?? []);
console.log("Requested lane: " + requestedLane);
console.log("Effective lane: " + effectiveLane);
console.log("Changed files: " + (files?.length ?? "unknown"));
if (effectiveLane !== requestedLane) {
  console.log("Safety escalation: " + requestedLane + " -> " + effectiveLane);
}

const startedAt = Date.now();

if (effectiveLane === "ui") {
  run("npm", ["run", "build"]);
  run("node", ["--test", "tests/rendered-html.test.mjs"]);
} else if (effectiveLane === "standard") {
  run("npm", ["run", "lint"]);
  run("npm", ["run", "typecheck"]);
  run("npm", ["test"]);
} else {
  run("npm", ["run", "lint"]);
  run("npm", ["run", "typecheck"]);
  run("npm", ["test"]);
  run("npm", ["run", "test:gpt-api"]);
}

auditBuild();

console.log(`Validation passed (${effectiveLane}) in ${Math.ceil((Date.now() - startedAt) / 1000)}s.`);
console.log("Build audit passed: logical bindings preserved; no environment files or staging marker found.");
