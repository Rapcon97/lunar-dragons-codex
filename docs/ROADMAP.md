# Roadmap

The author reopened development on 14 December 2026. Testing the existing atlas can continue during development. The first release's Imperial Tithes boundary describes that release alone. Earlier phase numbers in design studies refer to their own projects.

## Phase 1 · Development workflow

Approved scope covers central and module instructions, documentation, a historical archive, parallel work, focused verification and Git and release policy. Completion requires workflow tests, a full milestone check and a scoped local checkpoint. See the [changelog](../CHANGELOG.md) for what has landed.

## Phase 2 · Technical cleanup

Await a separate phase agreement. First identify callers of the external GPT API and plan a reversible shutdown that preserves its source. Check routes, authorization, sign-in, the Cogitator and data preservation independently. Only then change affected validation requirements.

Inventory obsolete dependencies and duplicate storage. Design the single archive and scaling migration with copy verification, recovery and conflict tests. A design review does not authorize migration or destruction of real data.

## Phase 3 · Product planning

Agree priorities and acceptance criteria before implementation. This is a set of design directions, not a delivery order.

| Area | Intended outcome | Question to resolve |
| --- | --- | --- |
| Public Codex and authoring | Separate workspaces, public confirmed canon, guest preferences, roles and alternative sign-in | How should existing private workspace records be reviewed before publication? |
| Archive and identity | Recoverable history, aliases, controlled merges, dependency-aware removal and wider Cogitator proposals | Which related records and snapshots must be restored together? |
| Dynamic universe | Evolving economies and populations, locks, independent seeds and author review of major events | How does time advance and where do routine changes become consequential? |
| Lunaris and communications | Author-directed travel, computed routes, delays and recipient knowledge | What is the starting location and which relay links actually exist? |
| Imperial-first expansion | Reusable foundations and measured 3D quality profiles | Which workflows, hardware and world sizes should define the performance budget? |

## Continuing author testing

The local `UNIVERSE_ENGINE_ROADMAP.md` retains the first end-to-end scenario. Follow a system and world through a hive, trade agreement, force and draft event. Reopen and follow the links both ways. Record actual observations separately from synthetic tests. Keep outstanding walkthrough checks open until observed. They do not block planning another phase.

See the [decisions](DECISIONS.md) and [known issues](KNOWN_ISSUES.md). Move completed work to the [changelog](../CHANGELOG.md).
