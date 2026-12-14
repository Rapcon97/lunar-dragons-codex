# Database schema

Follow [migration rules](../drizzle/AGENTS.md) and [storage rules](../storage/AGENTS.md). Trace schema changes through application readers, writers, archive adapters and protected tests. Keep production, staging and test databases separate. Prefer additive changes with safe defaults. A local schema change grants no production access.
