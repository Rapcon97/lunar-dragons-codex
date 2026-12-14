# Security and release safeguards

## Boundaries in force

- The existing Site at [lunardragons.cloud](https://lunardragons.cloud) uses Site-managed D1 `DB` and R2 `CHAPTER_ASSETS`. The staging Worker is a fallback. Keep local, staging and production resources, identifiers, secrets and deployment configuration isolated. Use logical bindings in the Site build.
- Use isolated fixtures for local experiments. Protect the author's actual local worlds. Never reset production, copy its data into a test fixture or assume local records match live data. Obtain mutable facts from an authorized current source.
- Keep `GUEST_SESSION_SECRET`, `GPT_API_KEY` and `OPENAI_API_KEY` on the server. Keep `.dev.vars`, `.dev.vars.*`, `.env` and `.env.*` out of Git and artifacts. Never expose values to clients, logs, examples, screenshots, tests or reports.
- Enforce authenticated administrator access, explicit Admin Mode and applicable same-origin mutation checks on the server. Preserve guest read-only access. Keep drafts, guest credentials and internal details private. Do not weaken existing guards to implement a future public view.
- The [external GPT contract](../app/api/AGENTS.md), ChatGPT sign-in and on-site Cogitator are distinct. Their current checks remain in force during phase 1. Central roles, audit history and alternate login are planned.
- Check the licence and attribution of any imported asset or dependency. Record provenance. Paid services and new third-party transfers of project data need separate approval.

## Explicit publication only

1. Verify the approved source tree and current target, deployment revision, hosting configuration and logical bindings. Use the existing Site. Do not patch live artifacts. Historical release records are recovery aids.
2. Inspect [migrations](../drizzle/AGENTS.md) against the actual target schema and ledger. Confirm how the platform applies them, test on isolated copies, and establish recovery. An approved publication covers only its verified non-destructive migrations. Ask separately for destructive operations.
3. Require the complete [milestone checks](DEVELOPMENT.md) on the exact packaged source. Verify absence of environment files, plaintext credentials, staging identifiers and unintended artifacts. Check the packaging result itself before upload.
4. Preserve data, assets, guest accounts, authentication, authorization, domain, DNS, access policy, secrets and bindings. Release permission is scoped to the requested change. Stop and report a blocking mismatch.
5. Verify the intended release and affected behavior on the live Site after an authorized deployment. Record dated release evidence in the [archive](archive/README.md).
