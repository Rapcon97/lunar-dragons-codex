# Lunar Dragons Codex

The Lunar Dragons Codex is a persistent, in-universe archive for the homebrew Warhammer 40,000 Chapter known as the Lunar Dragons. It combines the public Chapter record, companies, characters, relics, chronicles, cartography, the flagship dossier, and the Astropathic Relay with authenticated administrative editing and a protected GPT lore API.

Production: [https://lunardragons.cloud](https://lunardragons.cloud)

Start with the [project index](PROJECT_INDEX.md), [development workflow](docs/DEVELOPMENT.md) and [current roadmap](docs/ROADMAP.md). The Codex is the authority for confirmed Chapter lore. The Universe Generator supports worldbuilding. The [release archive](docs/archive/RELEASES.md) holds dated recovery references. Check the existing Site for actual deployment state.

## Project purpose

The application provides one authoritative place to develop and present Lunar Dragons lore while keeping speculative material separate from established canon.

It supports:

- public, read-only Chapter records
- Sign in with ChatGPT for the Chapter administrator
- view-only guest accounts
- persistent D1-backed Chapter data
- R2-backed images and documents
- structured lore with `draft`, `review`, `canon`, and `retconned` states
- direct Admin Mode lore editing with title, optional subtitle, formatting, and explicit status control
- an advisory on-site Lore Cogitator backed by the OpenAI Responses API
- deterministic Astropathic messages, transmission analysis, corruption, rare delivery events, and exact-origin Sector Intel actions
- a Bearer-authenticated API used by the Lunar Dragons Custom GPT

## Production architecture

The project is a vinext application hosted as an OpenAI Site on Cloudflare infrastructure.

```text
lunardragons.cloud
  -> existing OpenAI Site project
     -> application pages and authentication
     -> /api/gpt/v1/*
     -> DB              (Site-managed Cloudflare D1)
     -> CHAPTER_ASSETS  (Site-managed Cloudflare R2)
```

The Site-managed D1 database is authoritative for both the website and production GPT API. The older Cloudflare Worker is retained only as an isolated staging/fallback environment.

### Logical bindings

`.openai/hosting.json` declares the logical resource names used by the application:

- `DB` - Site-managed D1 database
- `CHAPTER_ASSETS` - Site-managed R2 bucket

Keep these logical names stable. Do not place physical staging D1 or R2 identifiers in the Site build.

## Requirements

- Node.js `>=22.13.0`
- npm

## Local development

Install dependencies and start the development server:

```powershell
npm install
npm run dev
```

Create a local `.dev.vars` file for required development secrets. Never commit that file.

Useful commands:

```powershell
npm run dev          # Start local development
npm run build        # Create the production-compatible build
npm run start        # Serve a built application
npm run lint         # Run ESLint
npm run db:generate  # Generate a Drizzle migration after an approved schema change
```

## Development and verification

Follow the [working agreement](AGENTS.md). Name the files that belong to your task and supply relevant tests when their names differ. Ordinary local checks leave other chats' build output alone.

```powershell
npm run test:fast
npm run verify:local -- app/_components/relay-transmission.ts
npm run verify:local -- tests/lore-publication.test.mjs tests/character-records.test.mjs
npm run verify:milestone
```

See [Development](docs/DEVELOPMENT.md) for whole-tree UI, standard and protected checks, promotion, source-only validation and Git handoff. A completed milestone has a local checkpoint. An author-approved milestone can be synchronized after checking deployment triggers. Publication needs an explicit request.

## Runtime secrets

The application uses these server-side secret names:

- `GUEST_SESSION_SECRET`
- `GPT_API_KEY`
- `OPENAI_API_KEY`

No secret values belong in source control, documentation, screenshots, client-side code, or logs. Local values belong in `.dev.vars`; production values are managed through the existing Site environment.

`GPT_API_KEY` authenticates the protected archive API used by the external Lunar Dragons GPT. `OPENAI_API_KEY` is a separate server-only credential used by the administrator Lore Cogitator to call the OpenAI Responses API. Neither key is exposed to browser code.

## On-site Lore Cogitator

The Chronicle editor includes an optional Lore Cogitator for authenticated ChatGPT administrators who have actively entered Admin Mode. It uses the authoritative Site-managed D1 archive and treats existing `canon` entries as the primary Lunar Dragons source. The currently open record and administrator instructions are development material, not canon authority.

The Cogitator is advisory: a generated record must be explicitly loaded into the editor, reviewed, and saved by the administrator. It cannot publish, demote, delete, reset, or directly write archive records. Consultations are not persisted by the application.

## Chronicle administration

The public Chronicle remains canon-only. Authenticated ChatGPT administrators who have actively entered Admin Mode can inspect all four lore states, directly edit `draft` and `review` records by stable ID, and explicitly move any record among `draft`, `review`, `canon`, and `retconned`.

Entries support a title and optional subtitle. The Chronicle index deliberately displays only the title; the subtitle appears inside the opened record and editor. Writes preserve stable IDs and immutable creation metadata and use optimistic conflict protection to reject stale changes.

The shared lore limits are:

- title: 240 characters
- optional subtitle: 360 characters
- content: 64,000 characters per record
- structured-lore collection: 512 KiB UTF-8 aggregate budget

Moving a record to `canon` is an explicit publication action. Moving it out of `canon` removes its established-canon presentation without exposing draft, review, or retconned material to public or guest views.

## Astropathic Relay and Sector Intel

The transmission system has completed four development stages:

- Phase 1B: deterministic analysis, corruption, and semantic degradation
- Phase 2: explicit metadata for new messages with legacy inference fallback
- Phase 3: safe exact-origin actions resolved against existing Sector Intel records
- Phase 4: deterministic delayed/out-of-order arrivals, relay failures, timestamp anomalies, partial transmissions, recovered fragments, intentional echoes, and bounded cross-day delays

The Command Vox-Missive and dedicated Relay page share the same transcript model and presentation. Generated messages are in-universe simulation content, not structured canon.

The receiving location of the `Lunaris` is unresolved in the existing model. Author-directed travel and relay tracing are [future capabilities](docs/UNIVERSE_ENGINE.md). Keep uncertain reports and prototype Sector Intel distinct from confirmed history.

## GPT API

The current source still serves `/api/gpt/v1/*`. [Phase 2](docs/ROADMAP.md) covers disabling the external adapter while preserving its source. Until implemented, enforce the [route contract](app/api/AGENTS.md) including Bearer authentication.

Primary routes:

- `GET /api/gpt/v1/lore` - read the GPT-facing archive
- `GET /api/gpt/v1/search?q=<query>` - search Chapter lore
- `GET /api/gpt/v1/entries` - list structured lore
- `POST /api/gpt/v1/entries` - create one structured lore entry
- `GET /api/gpt/v1/entries/:id` - retrieve one entry
- `PATCH /api/gpt/v1/entries/:id` - update one entry while preserving its ID

Legacy `/api/gpt/*` compatibility routes remain supported for existing clients.

The API is deliberately least-privilege. It does not expose delete, reset, complete-archive replacement, guest credential, or unrestricted database operations.

## Retired interface archive

Superseded UI components and unreferenced presentation assets are kept outside the runtime in [`archive/retired-site-elements`](archive/retired-site-elements/README.md). The accompanying manifest records why each item was retired and how to recover it without allowing obsolete material to clutter the active `app/` and `public/` trees.

### Lore safety

- Omitted status on a new structured GPT entry defaults to `draft`.
- Explicit valid statuses are accepted; invalid statuses are rejected.
- The public Chronicles page displays canon entries only.
- Draft, review, and retconned entries are not established canon.
- Structured entry IDs and optimistic conflict protection must be preserved during updates.
- Search-before-create should be used to reduce duplicates.

## OpenAPI

The Custom GPT contract is defined in:

[`openapi/lunar-dragons-gpt.yaml`](openapi/lunar-dragons-gpt.yaml)

Its production server is `https://lunardragons.cloud`. Treat the published v1 schema as an external contract and use a new API version for incompatible future changes.

## Deployment safety

Use the [security and release checklist](docs/SECURITY.md) for every authorized publication. Reuse the existing Site and protect logical bindings, access policy, authentication, secrets, D1 data and R2 assets. Inspect the migration ledger and verify how the Site applies migrations. Only safe, non-destructive migrations for that release are covered. Destructive operations require separate approval.

For historical records and recovery evidence see the [archive](docs/archive/README.md).
