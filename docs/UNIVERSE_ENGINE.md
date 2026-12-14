# Universe Engine

The generator supports the author's Codex. The Imperial setting is the current priority. Keep common geography, identity, authority, trade, history and rendering extensible. Place Imperial vocabulary and institutions in profiles. Preserve unknowns and distinguish estimates from observations.

## Work on the current engine

| Area | Entry points | Invariants |
| --- | --- | --- |
| Physical world | `world-engine-project.ts`, `world-engine-hydrology.ts`, `world-engine-terrain.ts` | One geographic dataset serves chart and globe. Preserve reviewed terrain on non-terrain rerolls. |
| Generation | `world-engine-generation.ts`, `world-engine-generation-task.ts`, `world-engine-generation.worker.ts` | Keep inputs versioned and reproducible. Hold a reviewed draft until save. Cancelling must not replace the project. |
| People and authority | `world-engine-imperial.ts`, `worldbuilding-authority*.ts` | Distinguish functions, government, command, ownership, stationing and Chapter rights. Count inhabitants once. |
| Production and trade | `world-engine-imperial-economy.ts`, `world-engine-imperial-tithe.ts`, `SubsectorTrade.tsx` | A route, trade agreement and forecast have different effects. Previews never mutate an agreement. |
| Naming | `world-engine-names.ts`, `world-engine-name-usage.ts` | Preserve authored names and shared celestial reservations. People and ranks may share names. |
| Relay | `app/_components/relay-transmission.ts` and `transmission-origin.ts` | Preserve deterministic cadence, due-only delivery, stable IDs, deduplication, degradation, anomalies and Command/Relay parity. Resolve known origins through actual records. |

Source modules are under `app/` and views under `app/_components/`. Legacy Azgaar and Orogen trials are historical references. For local background consult `CODEX_3D_WORKSPACE.md`, `IMPERIAL_WORLD_FRAMEWORK.md`, `SECTOR_CODEX_PROJECT.md` and `WORLD_ENGINE_BLUEPRINT.md`. [Current scope](ROADMAP.md) supersedes their dated schedules.

## Future simulation constraints

- The universe may evolve. The time model is open. Do not assume a fixed clock, real-time cadence or a requirement to simulate millennia.
- Separate generation and simulation seeds. Make a change of outcome deliberate. Preserve saved geography when changing simulation seeds.
- Support property, object and world locks. Routine changes may become canon automatically. Major events such as societal collapse or settlement destruction require author approval. Establish thresholds before automating promotions.
- The author directs Lunaris travel. Do not invent a current position or route. Future journeys include departure, transit and arrival. Determine the actual relay path and what the recipient can know separately. Preserve uncertainty, delay, propaganda and errors.
- [Canon and identity](CANON.md) governs saved state, history, deletion and public views.
