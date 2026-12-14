# Dated release references

These are historical records. For any operational comparison, verify the deployed version, source, environment revision and bindings against the existing Site before relying on them. Never use development or staging resources as evidence of live state.

| Reference | Environment | Source | Site provenance | Evidence from the record |
| --- | --- | --- | --- | --- |
| 172 · 14 August 2026 | 6 | `078a8238e09fe20fc6ddefd935ee8adc5c1ac95c` | `fa1103f8b7f6de234a962be36d0ce3e1ec1b7eeb` | 94 application, 25 rendered and 53 GPT checks passed |
| 159 · 10 August 2026 | 5 | `113796967d3db80c93655abbd0ee87f5005ea434` | `1ee2ca5453a25bb74ec09640ec3ae1564a37f664` | 81 application, 20 rendered and 53 GPT checks passed |
| 101 · GPT cutover | 5 | `d8f7b1c7abfac5cf35807931dcc64321d64ad1c7` | Tag `release-101-gpt-integration` | 41 GPT checks passed |

Keep mutable lore counts out of release references. Add a row only after verifying an authorized deployment.
