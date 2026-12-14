import { realpathSync, statSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";

export const lanes = ["ui", "standard", "protected"];
const protectedPaths = [
  /^(?:\.openai|app\/api|db|drizzle|openapi|storage|worker|build)\//u,
  /^app\/(?:admin-config|admin-mutation-auth|archive-auth|archive-data|character-extractor|character-records|chatgpt-auth|chronicle-visibility|gpt-[^/]+|lore-assistant|lore-editor|lore-limits|lore-publication)\.ts$/u,
  /^tests\/(?:gpt-|admin-mutation-security\.)/u,
  /^(?:wrangler(?:\.sites)?\.jsonc|vite\.config\.ts|package(?:-lock)?\.json|pnpm-lock\.yaml)$/u,
  /^scripts\/(?:verification-plan|verify-change)\.mjs$/u,
];
const isDoc = file => /^(?:[^/]+|docs\/.+|(?:app|db|drizzle|storage|scripts|tests|worker)\/(?:.*\/)?AGENTS)\.md$/u.test(file);
const isProtected = file => !isDoc(file) && protectedPaths.some(pattern => pattern.test(file));
const isUi = file => /^(?:app\/.*\.(?:css|tsx)$|public\/|tests\/rendered-html\.test\.mjs$)/u.test(file);

export function integrationLane(requested, files) {
  if (!lanes.includes(requested)) throw new Error("Unknown validation lane: " + requested);
  if (requested === "protected" || files.some(isProtected)) return "protected";
  if (requested === "standard" || files.some(file => !isDoc(file) && !isUi(file))) return "standard";
  return "ui";
}

// Only the local command accepts an explicit scope. A full check always sees
// the whole checkout, including both sides of renames and untracked files.
export function changedFiles(git) {
  const commands = [
    ["diff", "--no-renames", "--name-only", "-z", "HEAD"],
    ["diff", "--no-renames", "--cached", "--name-only", "-z"],
    ["diff", "--no-renames", "--name-only", "-z", "origin/master...HEAD"],
    ["ls-files", "-z", "--others", "--exclude-standard"],
  ];
  return [...new Set(commands.flatMap(args => git(args).split("\0").filter(Boolean)))].sort();
}

function scopePath(input, root) {
  const path = resolve(root, input.replaceAll("\\", "/"));
  const file = statSync(path, { throwIfNoEntry: false })?.isFile()
    ? relative(root, realpathSync.native(path)).split(sep).join("/") : "";
  if (!file || file.startsWith("-") || file.startsWith("../") || isAbsolute(file)) {
    throw new Error("Expected an existing project file. For deletes or renames use the full verifier.");
  }
  return file;
}

export function localPlan(inputs, root = process.cwd()) {
  if (!inputs.length) throw new Error("Supply your files, e.g. npm run verify:local -- tests/relay-transmission.test.mjs");
  root = realpathSync.native(root);
  const files = [...new Set(inputs.map(input => scopePath(input, root)))];
  if (files.some(isProtected)) return { lane: "protected" };
  if (files.includes("tests/rendered-html.test.mjs")) return { lane: integrationLane("ui", files) };

  const tests = new Set(files.filter(file => /^tests\/[\w./-]+\.test\.mjs$/u.test(file)));
  const explicit = tests.size > 0;
  for (const file of files) {
    if (isDoc(file)) {
      tests.add("tests/verification.test.mjs");
    } else if (!tests.has(file) && !explicit) {
      // Only infer a same-name suite. Cross-module work declares its own tests.
      const name = file.split("/").at(-1).replace(/\.[^.]+$/u, "").replace(/([a-z0-9])([A-Z])/gu, "$1-$2").toLowerCase();
      const test = "tests/" + name + ".test.mjs";
      if (!/^[\w.-]+$/u.test(name) || !statSync(resolve(root, test), { throwIfNoEntry: false })?.isFile()) {
        throw new Error("No matching suite for " + file + ". Include the relevant tests/*.test.mjs paths explicitly.");
      }
      tests.add(test);
    }
  }
  return { lane: "local", tests: [...tests], lint: files.filter(file => /\.(?:[cm]?js|tsx?)$/u.test(file)) };
}
