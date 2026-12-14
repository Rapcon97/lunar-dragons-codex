# Architecture and ownership

## Current application

The project uses React and TypeScript with vinext, the existing Site, Cloudflare D1 and R2. The public Codex and administrator tools share the application. Treat the two persistence paths separately.

| Surface | UI and application | Storage and integration boundary |
| --- | --- | --- |
| Chapter and Chronicles | `app/_hooks/useChapterArchive.ts`, `app/archive-data.ts`, `app/lore-*.ts` | `app/api/archive/`, `storage/chapter-records.ts`, `db/schema.ts`. Check GPT adapter consumers before editing. |
| Characters and Cogitator | `app/character-*.ts`, `app/_components/LoreCogitatorPanel.tsx` | `app/api/admin/` for authorized proposals and edits. The external adapter is a separate surface. |
| Worldbuilding | `app/_hooks/useWorldbuilding.ts`, `app/worldbuilding.ts`, `app/worldbuilding-mutations.ts` | `app/api/admin/worldbuilding/`, `storage/worldbuilding-store.ts` and `storage/worldbuilding-records.ts` handle a revision-checked workspace. |
| Maps and generated projects | `app/world-engine-project.ts`, `app/world-engine-generation.ts` and `WorldEngineEditor.tsx` | `storage/worldbuilding-assets.ts` holds asset operations. Verify the record reference, integrity and revision with the project. |
| Relay | `app/_components/relay-transmission.ts`, Command and Relay views | Preserve common transcript rules, stable origin IDs and the distinction between reports and confirmed events. |
| Site and staging | `build/sites-vite-plugin.ts`, `.openai/hosting.json`, `worker/index.ts` | Use the Site's logical bindings. Keep staging deployment configuration isolated. |

An edit can cross boundaries. Trace the UI action to its validator, route, persistence layer and response adapter. Exercise a fresh read and a conflicting save for persistence changes. See [security](SECURITY.md) and [canon](CANON.md).

## Planned direction

Separate public exploration from administration while sharing stable record identities. Design scalable storage, explicit history and controlled migration to one authoritative lore store. Review dependency and migration risks before moving any data. [Roadmap](ROADMAP.md) tracks the delivery phases.
