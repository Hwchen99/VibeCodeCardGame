---
name: content-intake
description: Capture new Zombie Heist weapons, gear, cards, enemies, sets, crates or upgrades; interview the owner and document approved content in the correct files.
---
# Content intake and design grilling
Read root AGENTS.md, docs/07-decisions.md, docs/13-content-catalogue.md and relevant subsystem specs before asking questions. Inspect the active branch and existing PR. Do not assume an idea is an implementation request.

## Workflow
1. Identify each new concept, check for existing names/IDs, and preserve the owner's exact effect and intended flavour. Allocate the next unused stable catalogue ID. Mark concept, confirmed effect, proposed values and open questions distinctly.
2. Record the initial idea promptly in the appropriate item register (weapons 14, gear 15) and add its ID/name/link to the master catalogue 13; enemies 25 Normal, 26 Elite, 27 Boss; unclassified enemy concepts 24; for other content use catalogue 13 until a dedicated register exists, even if details are incomplete. Do not invent final stats or silently change existing rules.
3. Grill the owner only on consequential unresolved details. Use numbered questions continuing the existing sequence (check the decision register and pending questions first); prefer short A/B/C choices plus a recommendation and rationale. Ask in manageable batches, accept free-form answers and corrections. Do not re-ask settled choices or force every field to be answered before recording a concept. Keep balancing values TBD if the owner delegates or defers them.
4. Select questions from the relevant checklist below, not all checklists by default. Check edge cases, interactions and possible exploits. If a concept conflicts with an approved rule, present the conflict explicitly before changing that rule.
5. On owner answers, update the named item record for item-specific behaviour; put shared equipment rules in docs/21-equipment-mechanics.md or other general rules in the owning subsystem document; index approved Q decisions in docs/07-decisions.md. Preserve superseded decisions and rationale; cross-link instead of duplicating authoritative rules.
6. Assess requirement, test, save, platform and balance impacts. For implementation-ready changes, allocate/update stable requirement and test IDs before coding. Draft concepts may defer traceability with an explicit note. Do not implement content unless the owner requests implementation and milestone scope permits.
7. Commit on the active appropriate feature branch and use its PR if related; otherwise create a small dedicated PR. Report decisions, open questions, exact files, PR and actual test status. Never claim merge or implementation without evidence.

## Targeted interview checklists
### Weapon (docs/14-weapons.md, docs/21-equipment-mechanics.md, docs/20-combat.md)
Passive effect; trigger and eligible damage sources; target; chance/counter/threshold; critical or execution semantics; reset boundary; stacking and equipment order; boss resistance; fallback interaction; theft/transformation; availability/season; variants and fixed stats; visual counter and sound; acquisition and balance. Primary weapons are passive plus fallback, not ordinary activated attacks.

### Gear (docs/15-gear.md, docs/21-equipment-mechanics.md)
Effect, slot/capacity impact, equipped-only scope, duplicates, left-to-right order, cooldown in rounds/kills, charge/reset/expiry, evolution (one path), curse, theft, hidden rare set, damage/heal/mitigation eligibility, payout caps for income, shop availability, counter and sound. Check capacity overflow and finite trigger budgets.

### Card (docs/16-cards-and-deck.md, docs/20-combat.md)
Rank, element(s), base damage, effect, combo eligibility, targeting, spend/retention, upgrade and duplicate rules. No defense cards, energy or automatic recycling. Verify dual elements and reaction-first resolution where relevant.

### Enemy or encounter (docs/24-enemy-mechanics.md, docs/25-normal-zombies.md, docs/26-elite-zombies.md, docs/27-boss-zombies.md, docs/18-game-flow.md, docs/20-combat.md)
Stable archetype ID, tier/location, HP, intent category, actions, resistances, wave behaviour, boss overrides, theft/transformation targeting and duration, reward/loot, counterplay and annoyance, ordinary and special action motion, sound and fallback. Follow the enemy record standard in 24; do not invent tier/stats. No permanent enemy equipment destruction.

### Crate, upgrade, economy item (docs/19-economy.md)
Category, quality/picks, eligibility, uniqueness, stacking, drawbacks, run scope, price, discount/resale, reward timing, refresh, duplicate listings and farming safeguards. No debt, real transactions, free shop gifts or paid rerolls.

### UI and audio (docs/17-layout-and-ui.md, docs/10-audio-presentation.md)
Only ask if behaviour requires new feedback. Follow approved stack/counter colours, speed options, notation, original sounds, accessible cues and deterministic presentation-independent resolution.

## Output example
Owner: "New weapon: Umbrella, blocks every fifth hit."
Record concept first; clarify whether it blocks incoming hits or triggers from outgoing hits, reset and boss interaction, and whether a primary weapon is intended. Do not infer exact chance, price or other stats. After approval, update the item register, catalogue index and only the relevant system rules/decision index. This example is not approved game content.

## Mandatory weapon and gear record fields
Use one heading per stable ID and name with a field/value table: ID; Name; Status; Description 1 (mechanical, combat); Description 2 (flavour/lore, home); Effect / parameters; Trigger / eligible sources; Combat / system logic; Stacking / restrictions; Duration / reset / evolution; Slot / capacity; Acquisition / availability; Internal rarity (hidden); Base purchase price ($, undiscounted); Resale value ($); Visual / audio feedback; Open decisions / tests. Unknown values are TBD, not zero. Mark draft flavour as proposed; no invented approved prices. Each defined variant gets its own ID. General rules belong in 21, not repeated as new item-specific decisions. Catalogue 13 contains only ID, name and register link for these items.

## Language review
Apply docs/22-localization.md to every new or revised content entry. Mechanical text states actual trigger, source/target, effect, conditions and relevant duration/reset; flavour is separate. Preserve owner-approved flavour verbatim. Use glossary terms and parameters from authoritative content; do not invent balance or omit restrictions to fit. Mark provisional wording and test description against mechanics before shipping.

## Status-related content
Use docs 28–31 for category and eligibility; specify exactly which status categories or named conditions an effect targets. Do not assume a debuff cleanser removes reaction or special statuses. Instant reactions are events.

## Modular ownership navigation
Use docs/33-source-ownership.md for current code and subsystem gallery paths. Update relevant visual references, requirements, tests and ownership with any changed approved design.

## Shared artwork and complete documentation impact
For v037, route cross-category artwork/inspection/laboratory rules to docs/36-art-collectibles-laboratory.md. Use actual IDs, discovery and supported classification; do not invent rarity or milestones from art. For each increment or requested full reconciliation, follow the repository-wide Markdown inventory/impact gate in AGENTS.md; update affected content, catalogue, shared rules, requirements/tests, gallery and evidence before delivery.
