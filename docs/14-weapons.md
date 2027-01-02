# Weapons item register
ID WPN-REG-001 | Revision 0.2 | 2026-12-30 | Draft content records; no production implementation implied.

One record per named item. Description 1 is the short mechanical description shown in combat; Description 2 is home/collection flavour or lore. Draft descriptions paraphrase known effects; flavour marked proposed is not owner-approved. TBD means unknown, not zero or none. Prices are undiscounted base purchase price and standard resale value in fictional digital dollars; resale follows [economy](19-economy.md). Shared rules: [equipment mechanics](21-equipment-mechanics.md), [combat](20-combat.md). Hidden rarity is internal only. Each variant receives its own stable ID when defined.


## WPN-001 — Christmas Tree Trunk
| Field | Specification |
|---|---|
| ID | WPN-001 |
| Name | Christmas Tree Trunk |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | 25% chance to stun an enemy. |
| Description 2 (flavour/lore) | TBD |
| Effect / parameters | Stun probability 25%. |
| Trigger / eligible sources | Proposed: each executed direct card hit; eligible sources TBD. |
| Combat / system logic | Proposed: seeded independent roll; on success stun target, skipping next enemy action subject to resistance. Exact phase TBD. |
| Stacking / restrictions | Boss/stun resistance applies; fallback eligibility TBD. |
| Duration / reset / evolution | Seasonal acquisition only; usable after season for current run; no expiry approved. |
| Slot / capacity | Primary weapon slot |
| Acquisition / availability | Christmas only; exact calendar window, timezone and source TBD. |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | TBD; shared presentation rules apply |
| Open decisions / tests | Confirm eligible sources, stun duration, ordering, resistance, price; test seeded proc and seasonal boundary. |


## WPN-002 — Frying Pan
| Field | Specification |
|---|---|
| ID | WPN-002 |
| Name | Frying Pan |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | Guaranteed critical hit after a variant-specific hit count. |
| Description 2 (flavour/lore) | TBD |
| Effect / parameters | Default critical ×2; variant hit threshold TBD (Q135, Q142). |
| Trigger / eligible sources | Eligible hit count TBD. |
| Combat / system logic | Track qualifying hits; guarantee critical on specified threshold; exact increment/reset timing TBD. |
| Stacking / restrictions | Critical multipliers multiply; variants may trade off stats. |
| Duration / reset / evolution | Counters persist across waves, reset between raids and on transformation/reversion. Activation reset TBD. |
| Slot / capacity | Primary weapon slot |
| Acquisition / availability | TBD |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | TBD; shared presentation rules apply |
| Open decisions / tests | Define variants, threshold, eligible hits, reset and fallback interaction; test threshold and wave carry. |


## WPN-003 — Katana
| Field | Specification |
|---|---|
| ID | WPN-003 |
| Name | Katana |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | Execute an enemy below a variant-specific remaining HP threshold. |
| Description 2 (flavour/lore) | TBD |
| Effect / parameters | Execution threshold varies by named variant; selected bosses resist. |
| Trigger / eligible sources | After direct damage (Q148). |
| Combat / system logic | Check surviving target remaining HP after direct damage. If qualifying and not resistant, execute; counts as kill, distinct from direct damage (Q152). |
| Stacking / restrictions | Selected boss resistance; exact threshold comparison and eligible sources TBD. |
| Duration / reset / evolution | No special expiry approved. |
| Slot / capacity | Primary weapon slot |
| Acquisition / availability | TBD |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | TBD; shared presentation rules apply |
| Open decisions / tests | Define threshold unit/value, inclusive comparison and boss handling; test direct kill versus execute and kill-triggered gear. |

## WPN-004 Rusty Pipe / WPN-005 Broken Pipe (Q302–305)
Weapon kind; first round +20 whole damage on eligible direct hits, bonus decreases by 2 once per completed round (including pass), unaffected by number of hits. Round 10 +2; after tenth completed round transform same instance into Broken Pipe, permanent +1 direct damage. No negative stage or fractional damage. No deterioration on an incomplete round or mid-round victory. Persists across waves and raids; Casual retry restores raid checkpoint. Progress bar remaining bonus /20. Flat bonus after multipliers before mitigation; direct only; no reaction/fallback bonus. Plumber association concept; acquisition/loot, price, rarity, flavour pending. Test multiple hits at constant bonus, passing, tenth-round transition, reload, home checkpoint and no decay on interrupted round. Full campaign persistence remains pending.

## WPN-006 Meatball Hammer / WPN-007 Slaughter Hammer / WPN-008 Legendary Hammer (Q306,310,312–316)
Primary weapon, separate Meatball and Slaughter instances. Meatball adds floor(eligible kills/10) flat damage, no evolution or cap. Slaughter ×0.8 damage; at its 100th eligible kill transforms same instance into Legendary ×2, retaining kill count. Legendary multiplier = (20 + floor((kills-100)/100))/10, uncapped, additive increments not exponential. Count all credited zombie deaths once while equipped and not disabled, including reaction, Burn, execution and equipment kills; no retroactive credit. Experimental direct-hit-only modifiers: flat after multipliers before mitigation, multiplicative in ordinary gear multiplier stage. Progress applies to subsequent hits, never retroactively to killing hit. Counters exact BigInt, persist across waves, run inventory, pause when unequipped; retry restores checkpoint, new run resets. Sandbox supports home checkpoint, full campaign inventory pending. Price, rarity, acquisition, flavour not approved; Legendary obtainable via evolution in production (loaner fixture allowed). Progress indicator kills and next milestone.


## Implementation navigation (PR20)
Equipment ownership, current code paths, related visual references and verification are indexed in [source ownership](33-source-ownership.md). Current feedback acceptance is tracked in [audit](32-feedback-acceptance-audit.md); existing gameplay rules and content approvals are unchanged.

## WPN-003 Alpha execution verification correction
Current Alpha threshold inclusive <=15% after actual direct damage to surviving target, equipped active Katana. Current Drawer boss fixture immune; implementation uses boss flag, while production design specifies selected boss resistance, so per-archetype resistance remains a tracked future discrepancy, not authorized balance change. Actual execution distinct from direct lethal hit. Fast clean slash, immediate numeral, no ordinary count-up or delayed gear ceremony (Q351); T71 covers real qualifying target and presentation, threshold, disabled weapon, resistance and direct lethal. Owner reports passive feels absent; cause of specific encounter not confirmed.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged on 2027-01-02. [Recording correction register](35-recording-corrections.md) owns v036 evidence: Q377–380 and single-tap Pass into discard (End Round confirms), superseding Q376. Prior notes remain historical; v037 approved design is in [36](36-art-collectibles-laboratory.md). No new mechanics or production engine approval.

## v037 weapon presentation
All weapon illustrations follow the shared recognizable outline asset/inspection rules in [36](36-art-collectibles-laboratory.md), Q382–390; sizes and eligible premium treatments derive from actual item data, not invented rarity. Preview supported weapon art and effects in the Artwork Laboratory; actual triggers, execution and counter behavior remain in this register and 21/20. No new weapons, acquisition rules or mechanics approved.
