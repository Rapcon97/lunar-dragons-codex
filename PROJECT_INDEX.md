# Lunar Dragons Codex · project index

The Codex holds the confirmed history of the Lunar Dragons. The Universe Generator helps the author develop that setting. The same records should connect a location in the atlas to the people and events in its history.

**Start with the task.** Read [AGENTS.md](AGENTS.md) and the closest module instructions. Use [the roadmap](docs/ROADMAP.md) to check approved scope and [the decision register](docs/DECISIONS.md) to distinguish working rules from future product behavior.

| Task | Read | Start in the repository |
| --- | --- | --- |
| Run a local check, coordinate changes or finish a milestone | [Development](docs/DEVELOPMENT.md) · [Test instructions](tests/AGENTS.md) | `package.json`, `scripts/verify-change.mjs`, `scripts/verification-plan.mjs` |
| Trace components and data flow | [Architecture](docs/ARCHITECTURE.md) · [Application](app/AGENTS.md) | `app/`, `app/_components/`, `app/_hooks/` |
| Edit Chronicles, characters or the Cogitator | [Canon](docs/CANON.md) · [API](app/api/AGENTS.md) | `app/archive-data.ts`, `app/lore-*.ts`, `app/character-*.ts` |
| Work on the atlas, government, trade, simulation or communications | [Universe Engine](docs/UNIVERSE_ENGINE.md) | `app/worldbuilding*.ts`, `app/world-engine-*.ts`, `app/_components/relay-transmission.ts` |
| Change globe, chart, preview or 3D performance | [Rendering](docs/RENDERING.md) · [Components](app/_components/AGENTS.md) | `app/_components/WorldEngine*.tsx`, `app/world-engine-orbit*.ts` |
| Review persistence or migration safety | [Storage](storage/AGENTS.md) · [Schema](db/AGENTS.md) · [Migrations](drizzle/AGENTS.md) | `storage/`, `db/schema.ts`, `drizzle/` |
| Review permissions, hosting or publication | [Security](docs/SECURITY.md) · [Worker](worker/AGENTS.md) | `app/api/`, `worker/`, `.openai/hosting.json` |

## Handoff

- [Known issues](docs/KNOWN_ISSUES.md) lists limits, open decisions and how to verify them.
- [Changelog](CHANGELOG.md) records completed work. [Historical references](docs/archive/README.md) preserve dated evidence.
- [README](README.md) covers setup. [Tooling instructions](scripts/AGENTS.md) cover changes to verification.
- At each milestone update only the affected guides, decisions, risks and status. Retire obsolete instructions with a pointer to the replacement. Keep live counts, credentials and transient test data out of these guides.
