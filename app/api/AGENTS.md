# Server routes

Read [security](../../docs/SECURITY.md), [canon](../../docs/CANON.md) and [storage](../../storage/AGENTS.md). Run protected validation. Enforce server-side session, administrator, active Admin Mode and mutation origin checks where applicable. Keep guest and public output appropriately filtered.

## Current external GPT contract

Phase 2 will disable this integration and retain the source. These safeguards apply while the routes remain available. Treat [the OpenAPI schema](../../openapi/lunar-dragons-gpt.yaml), `app/gpt-api-auth.ts`, `app/gpt-api-adapter.ts`, the routes and their tests as one contract.

- Require Bearer authentication with server-only `GPT_API_KEY` for all GPT data routes. Return 401 for missing or incorrect credentials. Never expose or log a key.
- Preserve `GET lore`, `GET search` and `POST chronicle` under both `/api/gpt/v1/` and `/api/gpt/`. Preserve v1 `GET/POST entries` and `GET/PATCH entries/:id`. Keep v1 compatible through adapters. Any incompatible successor needs deliberate versioning.
- Lore retains `chapter`, `timeline`, `relics` and `sector`. Search requires a nonempty `q` and retains `query`, `count` and `results` with `category`, `title` and `content`. Expose only permitted record fields.
- Search before creation where possible. Accept one validated entry with known fields, nonempty content and enforced limits. Default omitted status to `draft`. Reject invalid statuses, unknown input, empty edits and exact duplicates. Return 201 for creation and 409 for duplicates or optimistic conflicts.
- Patch only supplied fields of the addressed stable ID, preserving creation metadata. Update the structured entry, the necessary timeline mirror and archive metadata only. Legacy Chronicle writes append one entry. Never accept whole-archive replacement.
- Never expose delete, reset, credentials, configuration, other administrative data, character mutations, unrestricted DB access or `resetChapterArchive()` through GPT.
- Check authenticated and unauthenticated paths, stale writes and public visibility. Run `npm run test:gpt-api` after contract or shared archive changes, including via the protected suite. Keep failures blocking. Do not weaken tests.

ChatGPT sign-in and the administrator Lore Cogitator use separate flows. Disabling the external adapter must leave both intact.
