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

## WPN-004 Rusty Pipe / WPN-005 Broken Pipe (Q302–304)
Weapon kind; approved effect: first landed direct hit adds +2.0 damage, then bonus decreases by 0.1 per landed hit. On exhaustion after 20 landed hits transform same instance into Broken Pipe, permanent +0.1 damage per eligible hit. No negative stage (owner transformation supersedes it). Deterioration persists throughout run, including home and waves; Casual retry restores checkpoint rather than granting repair. Progress bar shows remaining bonus; exact tenths, no binary float. Provisional implementation interpretation: flat bonus after multipliers before mitigation, direct hits only, no reaction/fallback or non-landed hit consumption. Acquisition/loot, price, rarity, flavour approval pending; Plumber Zombie association is concept, not guaranteed drop. Test first/last hit, transform, save/reload, wave/home/retry lifecycle and no extra counter decrement on reaction kills.
