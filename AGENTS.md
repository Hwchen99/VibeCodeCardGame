# Agent instructions
Revision 0.3 | 2026-12-30 | Owner: repository maintainer

## Start every session
1. Read README.md, docs/07-decisions.md, docs/03-requirements.md and docs/06-roadmap.md.
2. Read relevant GDD and architecture sections; inspect current repository state. Never assume it is empty.
3. Identify the next approved task. Ask the owner about blocking design choices; do not silently finalize gameplay.
4. Make small, testable changes linked to requirement IDs. Update decisions, requirements, tests and documentation together.
5. Report changed files, actual test results, unrun tests, residual risks and next action.

## Product constraints
Finite deck; no automatic recycling of spent cards; free deck building at home; no defensive cards; equipment provides survival and passives; ordered sequences up to five cards; four elemental debuffs plus neutral physical; automatic reactions; no normal natural decay; eight Antes and optional endless. No ordinary outgoing multiplier cap, but incoming player safeguards and boss restrictions remain. Natural ranks 1–9, extendable by gear/upgrades; higher ranks generally stronger; refill hand to capacity, no opening redraw; carry resources and queued attacks across waves; hidden gear rarity. See GDD for full rules. Do not substitute earlier rejected energy/replenishing-deck designs.

## Engineering rules
Do not choose an engine without owner approval. Separate simulation, content, UI and persistence. Use deterministic seeded RNG with independent streams; previews must not consume RNG or mutate live state. Use reusable data-driven effects, stable IDs and bounded trigger resolution. Establish large-number arithmetic before combat implementation. Keep the public repository free of secrets, private account data, unlicensed assets and unnecessary dependencies. No real-money shopping. Never force-push or overwrite unrelated changes. Never claim tests passed without executing them.

## Workflow
Use feature branches and PRs after initial documentation baseline; prefer conventional commits. Record product changes in the decision register and architectural changes in ADRs. Definition of done: requirement trace, tests and evidence, current docs, review of save compatibility and platform impact. No engine or license approved yet.

## Next task
Q99–120 accepted; see D24–D30. Resolve remaining combat edge cases and perform the approved Rust/WASM + TypeScript + HTML/CSS feasibility test only. Do not commit to the stack or start full production until owner approves results. No live calculated sequence damage counter (interpretation pending confirmation). Do not assume access to prior chats; this repository is the durable project record.
