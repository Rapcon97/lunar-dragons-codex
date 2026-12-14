# Development and delivery

## Start a task

Read the [project index](../PROJECT_INDEX.md), then the relevant directory instructions. Agree the phase goal with the author. Work from source. Check `git status --short --branch` and inspect the target files before editing. Include all your changes and their dependencies in your check. Keep unrelated changes intact.

Other chats may share the checkout, index, local data and `dist/`. Record the starting state of shared files. Recheck before writing or staging. Never use a blanket add, stash, clean or reset. Coordinate actual overlaps or use an isolated worktree. A worktree starts at a commit and will lack other chats' uncommitted dependencies. Check that the intended feature is present before testing. Avoid concurrent builds into one `dist/`.

## Pick the check

| Need | Command | Coverage |
| --- | --- | --- |
| Quick smoke | `npm run test:fast` | Workflow, Relay, lore publication and character records. No build. |
| One local task | `npm run verify:local -- <paths>` | Lint named code and run the selected source suites. Ordinary work leaves `dist/` untouched. |
| Documentation or verification rules | `npm run test:workflow` | Link integrity and validation plans |
| Broad source checks | `npm run test:source` | Previous broad fast command plus workflow checks, without a build |
| Presentation integration | `npm run verify:ui` | Build and rendered HTML tests |
| Application integration | `npm run verify:standard` | Lint, typecheck, workflow, build, rendered tests and application tests |
| Sensitive changes | `npm run verify:protected` | Standard coverage plus GPT contracts while the external integration remains |
| Major milestone or release | `npm run verify:milestone` | Full protected verification for the complete tree, including the Site artifact audit |

### Focused examples

```powershell
npm run verify:local -- app/_components/relay-transmission.ts
npm run verify:local -- app/world-engine-orbit-camera.ts tests/world-engine-planet-preview.test.mjs
npm run verify:local -- tests/world-engine-hydrology.test.mjs tests/world-engine-terrain.test.mjs
npm run verify:local -- docs/ROADMAP.md
```

Use existing repository paths after `--`. Include changed source and relevant suites. With no explicit suite the tool looks for a same-name test, converting PascalCase to kebab-case. Explicit suites replace that inference for the whole call. Select all affected suites yourself for cross-module changes. Documentation adds the workflow tests. For deletions, renames, uncertain dependencies or integration use the whole-tree verifier. Visual previews are optional. Use them for material design, interaction or rendering risk.

Local verification takes no implicit Git diff. Empty, missing and unmatched scopes fail. Sensitive paths promote to the protected verifier even alongside a named test. Rendered HTML requires a build and promotes to at least UI. For authentication, API, shared archive, storage, schema, migration, binding, Worker or deployment work always use protected verification, even if a path is new. Never omit sensitive inputs to force a fast result.

Full verification accepts no path filter. It considers the working tree, index, untracked files and changes since `origin/master`. It counts deletions and additions separately and defaults to protected when Git cannot establish the scope. It checks logical bindings and excluded environment files and scans for staging identifiers. Report the effective lane. A successful local run only describes the selected tests.

## Complete a milestone

1. Check the agreed user journey. Update affected documentation, the [roadmap](ROADMAP.md), [known issues](KNOWN_ISSUES.md) and [changelog](../CHANGELOG.md). Archive obsolete guidance with a replacement link. Record observed timings for relevant performance work.
2. Run the milestone check. Inspect concurrent edits before relying on the result. Reuse an existing successful full check only for an identical source tree, including when packaging for release. If validation fails, report the reason and resolve it within scope.
3. Review the staged diff, secrets exclusions and untracked dependencies. Commit only the verified milestone locally. Separate shared hunks and leave unrelated staged work intact. If ownership cannot be separated safely, report the overlap.
4. Present the result to the author. After the author approves the milestone, check outgoing commits, target branch and publication triggers before pushing. If that push would publish, it also needs an explicit release request. Keep working copies and unapproved commits out of the push.
5. Follow [release safeguards](SECURITY.md) only after an explicit publication request. Report separately what was tested, committed, pushed and deployed.
