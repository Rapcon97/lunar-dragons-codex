# Lunar Dragons Codex · working agreement

The Lunar Dragons Codex is the authority for confirmed Chapter lore. The Universe Generator supports worldbuilding. Keep the setting in Warhammer 40,000. Write project content, interface text, documentation and identifiers in English. Speak Dutch with the author when they use Dutch.

Start at [the project index](PROJECT_INDEX.md). Read the applicable module instructions and only the guides relevant to the task. [Decisions 1–40](docs/DECISIONS.md) distinguish current working rules from planned capabilities. The [roadmap](docs/ROADMAP.md) is open. Earlier scope freezes and historical handoffs have been superseded.

## Work within the agreed milestone

- Agree on the goal with the author, then implement, troubleshoot, refactor and verify independently. Discuss major creative choices, real conflicts and work beyond the phase. A roadmap entry alone does not start a phase.
- Inspect Git state before editing. Parallel chats share this checkout. Preserve other edits, including untracked work. Prefer separate worktrees when overlapping edits or builds warrant isolation. Never reset, stash or sweep someone else's work into a commit.
- Improve architecture within scope. Experimental local generator formats can change. Protect valuable local material, authored identities and all production data. Permission to break compatibility never grants permission to delete records.
- Respect licences, attribution and provenance. Ask before adding paid services or sending project data to a new external service.

## Verify and hand off

- Use [focused checks](docs/DEVELOPMENT.md) during development. Run `npm run verify:local -- <files>` with the task's changed files and relevant tests. Use visual checks when useful. Sensitive paths require `npm run verify:protected`. Never bypass automatic promotion.
- Run `npm run verify:milestone` for major milestones and releases. Reuse a passing result only for exactly the same tree. Report what actually ran, failures, remaining risks and concurrent changes.
- Update the relevant guides, roadmap and [changelog](CHANGELOG.md). Archive superseded instructions. At a completed, verified milestone make a local commit of this task's changes only. Push only after the author approves that milestone and after checking whether the push could deploy. Deploy only on an explicit publication request.

## Protect the current application

- [Security](docs/SECURITY.md) applies everywhere. Keep development, staging and production separate. Keep credentials server-side and out of source, output and logs. Preserve authorization and optimistic writes.
- [Canon rules](docs/CANON.md) apply to shared records. Preserve current public filtering, draft review, the original Chronicles and the compatibility mirror until approved migrations are implemented and verified.
- Phase 2 owns external GPT deactivation. Until then preserve authenticated v1 and legacy routes, API tests and the [current contract](app/api/AGENTS.md). Keep sign-in and the on-site Cogitator independent. Never turn product plans into permission to publish private data.

## Module guidance

Read [application](app/AGENTS.md), [components](app/_components/AGENTS.md), [API](app/api/AGENTS.md), [storage](storage/AGENTS.md), [schema](db/AGENTS.md), [migrations](drizzle/AGENTS.md), [Worker](worker/AGENTS.md), [scripts](scripts/AGENTS.md) and [tests](tests/AGENTS.md) where applicable. These are scoped instructions for their directories. When working across boundaries, check both sides.
