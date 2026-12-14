# Canon and identity

## Behavior to preserve today

The Codex is the authority for confirmed Lunar Dragons lore. Only `canon` Chronicles are public. Keep `draft`, `review` and `retconned` material out of public and guest canon. Require an explicit valid transition. Reject unknown statuses. Keep indexes title-only and subtitles in opened records. Maintain immutable creation data, stable IDs and conflict detection.

Keep the seven original Chronicles and migrated canon intact. Until the single-store migration is verified, maintain the `archive.entries` compatibility mirror for established lore. Remove only the affected mirror presentation on demotion. Never replace the archive to edit one entry. Use [the current API contract](../app/api/AGENTS.md) for all shared changes.

The Lore Cogitator consults canon first. Consultation is advisory and transient. An administrator explicitly loads, reviews and saves a suggestion. The service cannot publish, delete, demote or reset records. Character extraction uses selected canon, returns an editable proposal and requires a unique target for revision. Preserve character IDs and original creation timestamps. New characters need unique IDs. Links must reference existing lore. Deletion requires an authenticated administrator in active Admin Mode confirming the stable ID. Remove only the character and preserve linked lore.

The current workspace, roster, simulation, map pins and Sector Intel do not automatically publish Chronicles. Keep generated drafts separate. Never infer permission to expose existing private records from a product decision.

## Approved design for later work

- Deliberate generator saves will establish or update canon. All confirmed canon will be public in production. Review migration and publication boundaries before applying this to existing records. Preserve previews, unconfirmed suggestions and internal data as separate states.
- Show references before an administrative deletion. The author resolves dependent data. Removal withdraws canon status. Death, destruction, dissolution and renaming preserve history. A retcon records a revision.
- Preserve identity across aliases, promotions, moves and names. Offer comparison and supervised merges with recoverable history. Never merge by name alone. Extend extraction to places, organizations, ships and events as proposals.
- Keep history of important records. Consider snapshots for frequently changing simulation state. Follow [simulation approval and locks](UNIVERSE_ENGINE.md). Distinguish receiving a report from establishing its content.
