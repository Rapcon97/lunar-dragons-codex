import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { test } from "node:test";

import { changedFiles, integrationLane, localPlan } from "../scripts/verification-plan.mjs";

test("local work selects only the named scope even in a shared checkout", () => {
  const component = "app/_components/relay-transmission.ts";
  const suite = "tests/relay-transmission.test.mjs";
  const otherTask = "db/schema.ts";
  assert.deepEqual(localPlan([component]), { lane: "local", tests: [suite], lint: [component] });
  assert.deepEqual(localPlan(["tests\\relay-transmission.test.mjs", suite]).tests, [suite]);
  assert.equal(integrationLane("ui", [component, otherTask]), "protected");
  assert.deepEqual(localPlan(["app/_components/LoreStatusControl.tsx", "tests/lore-publication.test.mjs"]).tests,
    ["tests/lore-publication.test.mjs"]);
});

test("unknown, empty and unmatched local scopes cannot silently succeed", () => {
  assert.throws(() => localPlan([]), /Supply your files/);
  assert.throws(() => localPlan(["tests/missing-check.test.mjs"]), /existing project file/);
  assert.throws(() => localPlan(["app/_components/LoreStatusControl.tsx"]), /No matching suite/);
  assert.throws(() => integrationLane("local", []), /Unknown validation lane/);
});

test("local selection cannot downgrade sensitive paths or use stale rendered output", () => {
  for (const file of ["app/api/gpt/v1/lore/route.ts", "app/archive-data.ts", "app/admin-config.ts",
    "tests/gpt-development-contract.test.mjs", "db/schema.ts", "storage/chapter-records.ts",
    "scripts/verify-change.mjs", "package.json"]) {
    assert.equal(localPlan(["tests/lore-publication.test.mjs", file]).lane, "protected", file);
  }
  assert.equal(localPlan(["app/_components/../archive-data.ts"]).lane, "protected");
  assert.equal(localPlan(["tests/rendered-html.test.mjs"]).lane, "ui");
  assert.equal(localPlan(["tests/rendered-html.test.mjs", "tests/lore-publication.test.mjs"]).lane, "standard");
  assert.deepEqual(localPlan(["app/api/AGENTS.md"]).tests, ["tests/verification.test.mjs"]);
});

test("the CLI rejects narrowed whole-tree checks and implicit local scopes", () => {
  for (const [args, reason] of [
    [["standard", "tests/relay-transmission.test.mjs"], /Only verify:local/],
    [["local"], /Supply your files/],
    [["unknown"], /Unknown validation lane/],
  ]) {
    const result = spawnSync(process.execPath, ["scripts/verify-change.mjs", ...args], { encoding: "utf8" });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, reason);
  }
});

test("integration includes untracked files, staged deletions, branch changes and both sides of renames", () => {
  const files = changedFiles(args => {
    assert.ok(args.includes("-z"));
    if (args[0] === "ls-files") return "app/_components/Other editor.tsx\0";
    assert.ok(args.includes("--no-renames"));
    if (args.includes("--cached")) return "storage/previous.ts\0";
    if (args.includes("origin/master...HEAD")) return "app/new.ts\0";
    return "app/new.ts\0app/renamed.ts\0";
  });
  assert.deepEqual(files, ["app/_components/Other editor.tsx", "app/new.ts", "app/renamed.ts", "storage/previous.ts"]);
  assert.equal(integrationLane("standard", files), "protected");
  assert.throws(() => changedFiles(() => { throw new Error("Missing Git base"); }), /Missing Git base/);
});

test("full verification can only promote and keeps the milestone gate intact", () => {
  const docs = ["AGENTS.md", "storage/AGENTS.md", "app/api/AGENTS.md", "docs/ROADMAP.md"];
  assert.equal(integrationLane("ui", [...docs, "app/globals.css"]), "ui");
  assert.equal(integrationLane("standard", docs), "standard");
  assert.equal(integrationLane("ui", ["app/world-engine-project.ts"]), "standard");
  for (const file of ["app/admin-mutation-auth.ts", "drizzle/example.sql", "worker/index.ts",
    "app/api/test/route.ts", "openapi/test.yaml", ".openai/hosting.json", "wrangler.sites.jsonc"]) {
    assert.equal(integrationLane("ui", [file]), "protected", file);
  }
  assert.equal(integrationLane("protected", []), "protected");
  const { scripts } = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(scripts["verify:milestone"], scripts["verify:protected"]);
  for (const step of ["test:workflow", "build", "test:rendered", "test:unit"]) assert.ok(scripts.test.includes(step));
  assert.doesNotMatch(scripts["test:fast"], /test:unit|run build/);
});

test("the project index, active guides and module instructions have working local links", () => {
  const files = new Set(["AGENTS.md", "PROJECT_INDEX.md", "CHANGELOG.md", "README.md"].map(file => resolve(file)));
  for (const file of files) {
    const source = readFileSync(file, "utf8");
    for (const [, href] of source.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/gu)) {
      if (/^https?:/u.test(href)) continue;
      const target = resolve(dirname(file), href);
      assert.ok(existsSync(target), file + " has a broken link to " + href);
      if (target.endsWith(".md") && !target.startsWith(resolve("archive")) && !target.endsWith("CODEX_TECHNICAL_HANDOFF.md")) {
        files.add(target);
      }
    }
  }
});
