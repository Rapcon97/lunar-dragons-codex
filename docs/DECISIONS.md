# Development review · 14 December 2026

This register records the author's forty decisions in review order. **Rule** applies to development now. **Target** requires a separate implementation phase. **Transition** identifies behavior that must remain safe while we move to the target. An accepted design never grants access to production.

| # | Choice | Status | Decision |
| --- | --- | --- | --- |
| 1 | Author | Rule | The Codex is the primary product and authority for confirmed lore. The Universe Generator supports it. |
| 2 | B | Transition | Disable the external Custom GPT connection in phase 2 and preserve its source. Retire compatibility duties for disabled routes once the shutdown is verified. |
| 3 | C | Target | Retain the on-site Lore Cogitator and extend its advisory role across the Codex. |
| 4 | B | Rule | Allow isolated local experiments. Protect production and valuable local material. |
| 5 | B | Rule | File dated release evidence in the archive and check current state when needed. |
| 6 | B | Rule | Focus development checks on the task. Run full checks at major milestones and releases, and protected checks for sensitive paths. |
| 7 | B | Rule | Support parallel work. Isolate overlapping work when useful and protect other chats' changes. |
| 8 | B | Rule | Refactor and replace implementations within scope. Discuss broader changes separately. |
| 9 | C | Rule | Experimental local generator formats may break compatibility. Preserve production and confirmed lore. No implicit permission to delete. |
| 10 | B | Rule | Choose visual verification according to interaction and rendering risk. |
| 11 | Author | Rule | Reopen the roadmap. Author testing and development may proceed together. |
| 12 | B | Rule | Agree each phase with the author. Work autonomously to its milestone, then review. |
| 13 | B | Rule | Make a scoped local Git commit at each completed, verified milestone. |
| 14 | B | Rule | Push after the author's approval of that milestone, provided the push cannot cause an unauthorized release. |
| 15 | A | Rule | Publish only on explicit instruction. |
| 16 | C | Rule | Approved publication may include verified, non-destructive migrations for that release. Destructive production changes require separate authorization. |
| 17 | C | Target | Deliberate generator saves establish or update canon. Administrative removal withdraws it. Previews and proposals stay separate. |
| 18 | B | Target | Show dependencies and let the author resolve them before removal. Preserve historical destruction, death, dissolution, retcons and renames. |
| 19 | A | Target | All confirmed canon is public in production. Exclude private and technical data. |
| 20 | C | Target | Retain read-only guest accounts for future personal preferences, bookmarks and saved views. |
| 21 | C | Target | Separate the authoring workspace from the public experience over shared records. |
| 22 | A | Rule | English project material and interface. Dutch discussion with the author. |
| 23 | B | Rule | Prioritize Imperial generation and keep general systems reusable across factions. |
| 24 | D | Target | A dynamic universe may evolve autonomously. Time model open. No millennia-scale simulation requirement. |
| 25 | B | Target | Routine simulation changes may become canon automatically. Major events need author approval. |
| 26 | C | Target | Authored data can evolve. Support locks on individual properties, objects and entire worlds. |
| 27 | C | Target | Connect the Relay to actual events, rumours, misinformation, incomplete reports, delay and loss. |
| 28 | C | Target | Give the Lunaris an actual position and author-directed journeys with departure, travel time and arrival. |
| 29 | D | Target | Calculate relay paths and disruption. Distinguish the route from the portion the recipient can establish. |
| 30 | C | Target | Separate versioned generation and simulation seeds. Make rerolls explicit and preserve saved geography. |
| 31 | D | Target | Extract people, places, ships, factions and events from confirmed lore. Propose links and missing records for review. |
| 32 | D | Target | Add recoverable history to important records and consider periodic simulation snapshots. |
| 33 | C | Transition | Migrate to a single authoritative lore store. Verify preservation before retiring the legacy mirror. |
| 34 | D | Target | Plan scalable per-record storage and on-demand loading throughout, keeping technical safety bounds. |
| 35 | D | Target | Central roles, audit history and alternative authentication alongside current safeguards. |
| 36 | D | Target | Stable identity, aliases, duplicate review, comparison and controlled merging with history and conflict protection. |
| 37 | D | Target | Quality profiles, adaptive detail, caching, background computation and measured performance at relevant milestones. |
| 38 | D | Rule | Research, adopt, extend or replace suitable libraries in scope. Respect licences. Ask before paid services or sending data to new external services. |
| 39 | D | Rule | Maintain the [index](../PROJECT_INDEX.md), technical guides, roadmap, known issues and archived documentation at milestones. |
| 40 | D | Rule | Keep a short central agreement and directory-specific instructions for major modules. |
