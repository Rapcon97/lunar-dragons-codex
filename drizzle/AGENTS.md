# Migrations

Follow [release safety](../docs/SECURITY.md). Prepare migrations and test fresh and existing schemas on disposable local data. Preserve existing ledger history. Before an authorized release check the target schema, migration ledger and the Site's actual application mechanism. Never assume a file executed or replay blindly. Only verified non-destructive migrations belonging to an explicitly approved publication may accompany it. Destructive production operations require separate explicit permission.
