# Known issues and open decisions

| Area | Current limitation | Next useful check |
| --- | --- | --- |
| Parallel work | Full verifiers inspect the entire checkout and write a shared `dist/`. Other changes can promote a check or change its result. | Use explicit local scopes. Coordinate integrated builds. Inspect the tested tree before reuse. |
| Local test selection | Same-name inference does not trace imports or discover every integration dependency. | Pass the complete set of affected suites and use the milestone check before handoff. |
| Storage | Current code still enforces a 64,000-character entry limit and 512 KiB structured lore budget. The worldbuilding document has its own record, relation and byte limits. | Check `app/lore-limits.ts` and `app/worldbuilding-mutations.ts` before designing migration. Never raise a production limit by changing this guide. |
| Legacy contract | Source still contains the external GPT API and legacy timeline mirror. | Inventory dependencies, verify the planned shutdown independently and prove data preservation before retiring the mirror. |
| Atlas acceptance | A component walkthrough and a hands-on walkthrough are distinct. | Record outstanding interface steps from the earlier scenario as observed. |
| Time and canon | No approved clock, initial Lunaris position or major-event thresholds. | Agree these before implementing automatic simulation writes. |

Keep this list actionable. Move resolved items to the [changelog](../CHANGELOG.md). The [roadmap](ROADMAP.md) tracks future features.
