# Software requirements specification
ID SRS-001 | Revision 0.1 | Draft | 2026-12-30
C = owner-confirmed direction; P = proposed engineering constraint. All unimplemented. Verification IDs reference test plan. TBD details are not final requirements.

| ID | Status | Requirement | Test |
|---|---|---|---|
| FR-001 | C | Allow free home assembly of finite deck from owned instances, including duplicates. | T01 |
| FR-002 | C | Executed cards become spent; no automatic recycling; preserve unexecuted cards. | T02 |
| FR-003 | C | Retain up to five unplayed cards; return remainder to draw pile bottom. | T02 |
| FR-004 | C | Arrange up to five ordered cards and individual targets before execution. | T03 |
| FR-005 | C | Multiply independent qualifying bonuses across whole sequence. | T03 |
| FR-006 | C | Exact base damage; no misses; equipment-dependent conditional/random criticals. | T04 |
| FR-007 | C | Show rank, element and damage/effects; hide rarity; physical neutral. | T04 |
| FR-008 | C | Four debuffs, dual elements, automatic equal-stack oldest-first reactions. | T05 |
| FR-009 | C | No natural stack decay; player anti-freeze lock and incoming multiplier safeguards. | T06 |
| FR-010 | C | Healing/block from gear, not defense cards. | T07 |
| FR-011 | C | Start 1 primary + 3 universal slots; duplicates and expansion supported. | T07 |
| FR-012 | C | Left-right gear resolution, pre-commit reorder, temporary gear, bounded nested triggers. | T08 |
| FR-013 | C | Exhaustion permits existing effects, weak fallback and optional recovery. | T09 |
| FR-014 | C | Solo/group/wave encounters, category-only intent, pass, selected resistance, boss overrides. | T10 |
| FR-015 | C | Unlimited ordinary rounds; bosses may limit/escalate/counter healing. | T10 |
| FR-016 | C | Restore HP and restock at home after raid victory. | T11 |
| FR-017 | C | Eight Antes, linear raids, optional skips, no farming. | T11 |
| FR-018 | C | Gold, thematic crates and direct listings, no paid rerolls, resale profits allowed. | T12 |
| FR-019 | C | Interest on savings; rate/cap TBD. | T12 |
| FR-020 | C | Selectable card upgrade paths and randomized upgrade rewards. | T12 |
| FR-021 | C | Casual unlimited current-level retry; Classic resume, terminal death. | T13 |
| FR-022 | C | Achievements/content unlocks, endless continuation and dedicated mode. | T14 |
| FR-023 | C | No ordinary outgoing multiplier cap; boss overrides allowed. | T15 |
| NFR-001 | C | Browser and native cross-platform delivery; version matrix TBD. | T16 |
| NFR-002 | P | Simulation independent of animation, frame rate and device. | T16 |
| NFR-003 | P | Identical seed/content/commands reproduce state; previews preserve RNG. | T17 |
| NFR-004 | P | Versioned validated saves, recovery from interrupted writes, complete resume. | T13 |
| NFR-005 | P | Support approved large-number range without overflow/NaN. | T15 |
| NFR-006 | P | Stable IDs and validated reusable effect definitions. | T18 |
| NFR-007 | C | Fast animations; measurable performance target TBD. | T16 |
| NFR-008 | P | No required account, payment or remote commerce. | T16 |

No verification claim until evidence exists. Product changes require owner approval and updates to GDD, requirements and tests. See decision register for blockers.
