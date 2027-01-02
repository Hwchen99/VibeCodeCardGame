# Gear item register
ID GEAR-REG-001 | Revision 0.2 | 2026-12-30 | Draft content records; no production implementation implied.

One record per named item. Description 1 is the short mechanical description shown in combat; Description 2 is home/collection flavour or lore. Draft descriptions paraphrase known effects; flavour marked proposed is not owner-approved. TBD means unknown, not zero or none. Prices are undiscounted base purchase price and standard resale value in fictional digital dollars; resale follows [economy](19-economy.md). Shared rules: [equipment mechanics](21-equipment-mechanics.md), [combat](20-combat.md). Hidden rarity is internal only. Each variant receives its own stable ID when defined.


## GEAR-001 — Lid
| Field | Specification |
|---|---|
| ID | GEAR-001 |
| Name | Lid |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | Reduces incoming damage by a fixed amount. |
| Description 2 (flavour/lore) | TBD |
| Effect / parameters | Flat reduction amount TBD. |
| Trigger / eligible sources | Incoming damaging attack; exact eligible sources TBD. |
| Combat / system logic | Apply fixed reduction in equipped order; ordinary damage floor 1 after mitigation; explicit block separate. |
| Stacking / restrictions | Flat reductions additive when applied together; selected boss bypass possible. |
| Duration / reset / evolution | While equipped. |
| Slot / capacity | 1 universal equipped slot |
| Acquisition / availability | TBD |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | TBD; shared presentation rules apply |
| Open decisions / tests | Define amount and bypass/sources; test mixed mitigation order. |


## GEAR-002 — Plastic Bag
| Field | Specification |
|---|---|
| ID | GEAR-002 |
| Name | Plastic Bag |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | Adds one equipped gear slot. |
| Description 2 (flavour/lore) | TBD |
| Effect / parameters | +1 equipped slot; occupies one slot. |
| Trigger / eligible sources | Equip / capacity recalculation. |
| Combat / system logic | Increase equipped capacity by one while active; does not increase reserve capacity. On in-raid capacity loss retain overflow until home. |
| Stacking / restrictions | Duplicates allowed; each copy occupies one slot. |
| Duration / reset / evolution | While equipped; Bag of Fruit evolves into this item. |
| Slot / capacity | 1 universal slot; grants +1 equipped slot (net 0) |
| Acquisition / availability | TBD; also Bag of Fruit evolution. |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | TBD; shared presentation rules apply |
| Open decisions / tests | Test equip/remove, overflow, transformation. |


## GEAR-003 — Wedding Rings
| Field | Specification |
|---|---|
| ID | GEAR-003 |
| Name | Wedding Rings |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | ×1.5 outgoing damage. |
| Description 2 (flavour/lore) | TBD |
| Effect / parameters | Multiplier 1.5 per equipped copy. |
| Trigger / eligible sources | Eligible outgoing damage sources TBD. |
| Combat / system logic | Multiply qualifying outgoing damage by 1.5 per active copy; exact rounding TBD. |
| Stacking / restrictions | Independent multiplicative stacking (Q139). |
| Duration / reset / evolution | While equipped. |
| Slot / capacity | 1 universal equipped slot |
| Acquisition / availability | TBD |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | TBD; shared presentation rules apply |
| Open decisions / tests | Confirm sources and rounding; test duplicates. |


## GEAR-004 — Bag of Fruit
| Field | Specification |
|---|---|
| ID | GEAR-004 |
| Name | Bag of Fruit |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | Heal 10 HP after enemy attacks for five rounds, then becomes Plastic Bag. |
| Description 2 (flavour/lore) | TBD |
| Effect / parameters | 10 HP per charge; five charges. |
| Trigger / eligible sources | After enemy attacks each round (Q180). |
| Combat / system logic | Heal using applicable healing modifiers, consume one charge even at full HP; fifth consumed charge transforms to GEAR-002. Terminal-round/death timing TBD. |
| Stacking / restrictions | Healing multipliers allowed; duplicate interaction follows shared rules; exact phase TBD. |
| Duration / reset / evolution | Reset to five charges next raid if unevolved; evolution permanent for run. Counter resets on transformation. |
| Slot / capacity | 1 universal equipped slot |
| Acquisition / availability | TBD |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | Five-square activation counter per approved UI rules; specific sound TBD. |
| Open decisions / tests | Confirm terminal/death ordering and capacity transition; test full HP, short raid reset, fifth use. |


## GEAR-005 — Ugly Necklace
| Field | Specification |
|---|---|
| ID | GEAR-005 |
| Name | Ugly Necklace |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | Combat effect TBD. |
| Description 2 (flavour/lore) | TBD; recurring shop joke approved. |
| Effect / parameters | Combat effect TBD; shop listing lasts two consecutive visits. |
| Trigger / eligible sources | Shop inventory refresh; combat trigger TBD. |
| Combat / system logic | If unsold, retain for next shop visit only, remove at third visit. No other effect approved. |
| Stacking / restrictions | One purchase per listing. |
| Duration / reset / evolution | Listing persistence two visits; equipped duration TBD. |
| Slot / capacity | 1 universal equipped slot |
| Acquisition / availability | eShop listing; category TBD. |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | TBD; shared presentation rules apply |
| Open decisions / tests | Define actual combat effect, price, flavour and rarity; test listing persistence. |


## GEAR-006 — Empty Wallet
| Field | Specification |
|---|---|
| ID | GEAR-006 |
| Name | Empty Wallet |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | ×2 damage while account balance is zero. |
| Description 2 (flavour/lore) | Nothing left to lose. (Previously proposed flavour.) |
| Effect / parameters | Outgoing multiplier ×2 when digital balance is exactly $0. |
| Trigger / eligible sources | Eligible outgoing damage events; exact sources/evaluation phase TBD. |
| Combat / system logic | Check current digital balance; multiply qualifying damage by two if zero. Raid-earned rewards credited only on victory. |
| Stacking / restrictions | Duplicates follow shared gear rules; exact interaction with other multipliers TBD. |
| Duration / reset / evolution | While equipped and balance zero. |
| Slot / capacity | 1 universal equipped slot |
| Acquisition / availability | TBD |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | TBD; shared presentation rules apply |
| Open decisions / tests | Confirm sources, evaluation phase and rounding; test zero/nonzero and victory reward boundary. |


## GEAR-007 — Piggy Bank
| Field | Specification |
|---|---|
| ID | GEAR-007 |
| Name | Piggy Bank |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | Earn $1 per completed combat round, paid after victory. |
| Description 2 (flavour/lore) | TBD |
| Effect / parameters | $1 per completed round; per-raid maximum TBD. |
| Trigger / eligible sources | Completed combat round. |
| Combat / system logic | Accumulate pending income subject to item cap; credit only after successful raid. Failure/abandon pays nothing. |
| Stacking / restrictions | Income cap per item; duplicate cap aggregation TBD. |
| Duration / reset / evolution | Per-raid accrual resets; while equipped. |
| Slot / capacity | 1 universal equipped slot |
| Acquisition / availability | TBD |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | TBD; shared presentation rules apply |
| Open decisions / tests | Define cap, terminal round and duplicate policy; test payout and failed raid. |


## GEAR-008 — eShop Member Card
| Field | Specification |
|---|---|
| ID | GEAR-008 |
| Name | eShop Member Card |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | 5% discount on shop purchases. |
| Description 2 (flavour/lore) | TBD |
| Effect / parameters | 5% discount. |
| Trigger / eligible sources | Eligible shop purchase while equipped. |
| Combat / system logic | Multiply price by 0.95; combine discounts multiplicatively; floor final price to integer dollars, minimum $1. |
| Stacking / restrictions | No cashback; eligible listings TBD. |
| Duration / reset / evolution | While equipped; no purchase/spend evolution. |
| Slot / capacity | 1 universal equipped slot |
| Acquisition / availability | TBD |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | TBD; shared presentation rules apply |
| Open decisions / tests | Confirm eligibility and price; test discount order, min price and resale loop. |


## GEAR-009 — eShop Premium Member Card
| Field | Specification |
|---|---|
| ID | GEAR-009 |
| Name | eShop Premium Member Card |
| Status | Owner concept; implementation pending |
| Description 1 (mechanical) | 15% discount on shop purchases. |
| Description 2 (flavour/lore) | TBD |
| Effect / parameters | 15% discount. |
| Trigger / eligible sources | Eligible shop purchase while equipped. |
| Combat / system logic | Multiply price by 0.85; combine discounts multiplicatively; floor final price to integer dollars, minimum $1. |
| Stacking / restrictions | Distinct named item, not loyalty upgrade; eligible listings TBD. |
| Duration / reset / evolution | While equipped; no evolution approved. |
| Slot / capacity | 1 universal equipped slot |
| Acquisition / availability | TBD |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD; standard rule unless exception approved |
| Visual / audio feedback | TBD; shared presentation rules apply |
| Open decisions / tests | Confirm eligibility and price; test stacking with standard card. |


## GEAR-010 — Arrh9
| Field | Specification |
|---|---|
| ID | GEAR-010 |
| Name | Arrh9 |
| Status | Owner concept; demo balance provisional |
| Description 1 (mechanical) | Multiplies electrical damage. |
| Description 2 (flavour/lore) | *A demo that never get to released, somehow survived the apocalypse. Excellent source of electrical power, apparently.* |
| Effect / parameters | Electrical damage multiplier; x1.5 provisional demo balance under Q281, not final. |
| Trigger / eligible sources | All explicitly electrical damage while equipped, including qualifying dual-element card damage and electrical reactions (Q285 C). |
| Combat / system logic | Apply multiplier to explicitly eligible electrical damage events, without implicitly increasing Shock stacks or unrelated damage. Damage eligibility follows explicit electrical source tags; do not amplify unrelated damage solely because target is Shocked. Exact reaction tagging and dual-element damage representation require implementation fixtures. |
| Stacking / restrictions | Duplicate gear permitted; multiplicative stacking proposed for this effect. |
| Duration / reset / evolution | While equipped; no special expiry or evolution approved. |
| Slot / capacity | 1 universal equipped slot |
| Acquisition / availability | Album; electronics category proposed; source TBD. |
| Internal rarity | TBD (hidden from player) |
| Base purchase price ($) | TBD |
| Resale value ($) | TBD |
| Visual / audio feedback | Original fictional album artwork, CSS/SVG where practical; electrical activation cue. Owner tribute to Rihanna's anticipated R9 album; no copied artwork or music. |
| Open decisions / tests | Q285 C source eligibility approved; provisional x1.5 multiplier delegated for demo; test non-electric exclusions, dual-element/reaction eligibility, duplicates and disabled gear. |

## Unassigned concepts (not finalized)
Backpack (+2 equipped slots proposed); Recycling Bin (destroyed after card recovery; quantity TBD); Squishy Rubber Slippers (effect TBD); separate percentage damage reduction item (name and amount TBD). These remain concept entries pending detailed intake and stable IDs. Cashback Card was replaced by GEAR-008 and is not approved.

## GEAR-005 Ugly Necklace effect update (Q300–301)
Approved flat outgoing damage bonus greater than flat incoming penalty; provisional +10 and +3 whole-number damage respectively. Apply after multipliers and before mitigation, not multiplied by combo/gear/Shock. Intended useful early and comically weak later. Existing two consecutive shop visits persistence remains. Proposed flavour not approved. Duplicate eligible copies additive; experimental direct-only eligibility pending explicit broader source approval; do not apply to fallback, periodic damage or immunity. Price, rarity pending.

## GEAR-011 Walkie Talkie (Q307–309,311)
Universal gear slot; provisional 11 actually played cards per activation, 15 base Physical damage to each living zombie in current wave. Card counter increments once after each executed card resolves (including reaction-only kill), not selected/retained/fallback/unexecuted cards. Independent active copies; excess carried, disabled pauses; raid/wave carry within raid, experimental reset next raid. Each activation resolves area damage on snapshot of surviving targets, then executes survivors strictly below 2% (hp*100 < max*2); selected resistant bosses receive ordinary damage only (alpha boss flag). Normal Physical gear damage follows eligible outgoing multipliers/target amplification, excludes direct-only effects, no elemental stacks or recursive card trigger. Resolve activation before wave advance, do not strike next wave with old activation. Audio radio static and simultaneous visual impact requested; prototype sequential feedback may remain pending. Acquisition, rarity, price, flavour TBD.

## GEAR-012 Drawer Pen (Q329–339)
Universal gear (one slot), hidden Painter Set component; guaranteed Drawer Zombie loot credited on successful raid. Cleanses all stacks of highest-count eligible elemental debuff only (Burn/Shock/Chill/Drench); random among ties using seeded RNG; no eligible debuff wastes activation. Duplicate copies independent, resolve equipped order. Trigger 11 played cards proposed, not finally confirmed; alternate 10% full cleanse previously proposed, not approved. No implementation until clarified. Excludes reaction/special statuses. Counter/reset details, flavour, rarity, price, set composition and bonus TBD; red ink strike-through proposed. See 28–31 and 27.


## Implementation navigation (PR20)
Equipment ownership, current code paths, related visual references and verification are indexed in [source ownership](33-source-ownership.md). Current feedback acceptance is tracked in [audit](32-feedback-acceptance-audit.md); existing gameplay rules and content approvals are unchanged.

## v0.3.5 owner playtest corrections
See [correction register](34-playtest-corrections.md) for current requirements FR-089–092/T71–74, subsystem visual references and implementation/verification status. Existing mechanics and approved design remain authoritative.


## Current baseline: v0.3.6 / merged PR22
See [recording correction register](35-recording-corrections.md) for Q377–380 Physical +50% base damage, original-element combos, single-tap Pass into editable discard selection (End Round confirms), final PR22 checks and outstanding device acceptance. Q381 deferred; no new conversion gear or upgrade engine authorized.

## v037 shared artwork and laboratory boundary
Q382–401 in [art and laboratory design](36-art-collectibles-laboratory.md) apply to gear art, inspection and preview using actual content IDs, discovery and supported treatments. Do not invent rarity, upgrade thresholds, gear effects or new acquisition logic from appearance. The Artwork Laboratory previews shared assets and supported inspection paths; actual Combat Laboratory fixtures reuse the combat engine and remain isolated from live rewards, discovery and progression. See [shared equipment mechanics](21-equipment-mechanics.md), [requirements](03-requirements.md) and [test plan](05-test-plan.md). Design only; implementation requires explicit owner authorization.
