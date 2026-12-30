# Verification and validation plan
ID VVP-001 | Revision 0.1 | Planned | 2026-12-30

Unit, property/invariant, integration, seeded balance simulations, browser/native smoke and manual playtests. Record build SHA, content version, platform, seed, commands, expected/actual, pass/fail and defects. No tests executed; no implementation exists.

| ID | Scenario and acceptance |
|---|---|
| T01 | Home deck editing, duplicates, ownership validation; reject unauthorized combat edits. |
| T02 | Card conservation across piles; spent never auto-recycles; retention and unused preserved. |
| T03 | Ordered combos, multiplier stacking, targets, early kills match approved contract. |
| T04 | Deterministic noncrit attack, reproducible gear crit, hidden rarity. |
| T05 | Six reactions, equal consumption, oldest-first tie, dual self-reaction; nonnegative stacks. |
| T06 | Freeze cannot indefinitely lock player; incoming caps; persistent ordinary stacks. |
| T07 | Gear survival, duplicates and capacity; no defense cards. |
| T08 | Reorder effects, nested triggers terminate, consumption once, expiration/slot shrink. |
| T09 | Empty deck, Burn, recovery, fallback; no premature defeat, duplication or multiplier exploit. |
| T10 | Solo/group/waves, intent, pass, healing loops, boss rules and resistance. |
| T11 | Full heal/restock, eight Antes, skip/no farming, reward once. |
| T12 | Crates/direct buy/sell, upgrades, fixed listings, interest, profitable trades, no infinite stock. |
| T13 | Stable phase resume, interrupted/invalid/old save, Casual retry, Classic terminal death. |
| T14 | Persistent unlocks/achievements, endless, no stat meta-progression. |
| T15 | Extreme values, rounding/serialization, player/boss caps, no NaN/overflow. |
| T16 | Browser/native smoke, input, fast animation parity, offline behavior. |
| T17 | Identical seeds/commands yield state hash; preview/reload preserve RNG; shop isolation. |
| T18 | Reject invalid IDs, references and effect parameters. |

## Gates
Prototype: T01–T06, T09, T17 against approved contract. Vertical slice: T07–T13, T18. Release: all applicable tests, platform matrix, accessibility review, balance tests and owner acceptance. Critical data-loss, hangs and progression blockers prevent release. Exact metrics TBD.
