# Persistence

- Follow [security](../docs/SECURITY.md), [canon](../docs/CANON.md) and [API compatibility](../app/api/AGENTS.md). Storage changes require protected verification.
- Check the current revision, write only the intended change and return a conflict on stale state. Preserve stable IDs, creation metadata and unrelated fields. Never replace the Chapter archive to patch one entry.
- Trace `chapter-records.ts`, `chapter_archive` and its lore, character, identity, relic and Sector Intel fields through the adapter before changes. Cover authenticated, unauthorized and conflicting writes.
- For attached worlds verify ownership, sizes, digests and read-back before publishing the reference. Keep the previous usable asset until its replacement is verified. Exercise save and reopen against isolated fixtures.
