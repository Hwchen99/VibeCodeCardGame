# Shared equipment mechanics
ID EQP-SPEC-001 | Revision 0.1 | 2026-12-30 | Confirmed direction; TBD values remain open.

General weapon and gear rules relocated from documents 14 and 15. Individual item records live in [weapons](14-weapons.md) and [gear](15-gear.md). See [cards](16-cards-and-deck.md) for emergency fallback and [combat](20-combat.md) for damage resolution.

## Primary weapon rules
Primary weapon supplies passive effects and a weak emergency fallback, not ordinary active abilities. One equipped primary slot initially. See [combat](20-combat.md) for fallback and [gear](15-gear.md) for shared equipment resolution. Named items and provisional values live in the weapon register.

## Confirmed decisions and implementation notes
- Q145: Named weapon variants may be direct upgrades or offer trade-offs.
- Q148: Katana execution threshold checked after direct damage, with selected boss resistance; threshold values and variants TBD.
- Q152: Katana execution qualifies as an ordinary kill for kill-triggered equipment; execution is distinct from direct damage.
- Q174: Only selected elites/bosses can steal or disable primary weapons; avoid excessive player disruption.

## Shared gear rules
One primary weapon and three universal slots initially. Duplicate equipment permitted. Five reserve slots proposed; reserve capacity expandable. Gear supplies passives, healing, block, criticals, recovery and rule changes. Resolve left to right; manual reorder before sequence. Item-specific and category synergies, modifiers and drawbacks. Plastic Bag grants one slot while occupying one; Backpack grants two proposed; expansion rewards candidate. Permanent, single-use, temporary/lifetime gear supported. Recycling Bin destroys itself after use; recovery count TBD. Nested triggers have per-item and global limits. Gear rarity hidden. Primary weapon provides passives and emergency fallback attack, not ordinary active abilities. Temporary reserve overflow allowed at home; resolve before departure. Specific gear may transform on conditions or forbid removal until a condition is met. Reserve swaps at home only except explicit gear effects. Capacity loss during raids leaves excess equipped gear active until return home. Gear specifies eligible damage sources; no implicit reaction retriggers. Exact evolution conditions and trigger limits TBD. Example items are not final content definitions.

Primary weapons share these rules where applicable; see [weapons](14-weapons.md). Seasonal acquisition windows vary by item (Q134); acquired equipment remains usable for the run (Q140). Wedding Rings stack multiplicatively (Q139). Named gear and examples are in the gear register.

## Confirmed decisions and implementation notes
- Q142: Default critical multiplier x2; modifiers may alter it under existing outgoing scaling rules.
- Q143: Flat damage reductions stack additively when applied together.
- Q144 (revised): Minimum 1 damage for otherwise damaging incoming attacks after mitigation. Selected bosses may bypass damage reduction through explicitly defined abilities; bypass scope and interaction with explicit blocking TBD. Explicit blocking remains separate.
- Q146: Fixed numerical attributes per named item, no randomized stat rolls for identical named items.
- Q147: Conditional evolution, special rewards and item-specific upgrade methods; exact recipes TBD.
- Q149: Equipment resolution follows equipped left-to-right order; mixed flat and percentage effects can be order-sensitive. Final incoming damage floor applies after mitigation. Exact rounding and interaction with other combat phases TBD.
- Q150: Combat counters persist across waves within a raid and reset between raids.
- Q151: Simultaneous critical multipliers stack multiplicatively.
- Q153: Item-specific cooldowns measured in rounds or kills; exact counting and reset rules TBD. No universal cooldown implied.
- Q154: Only specific equipment has limited durability or uses.
- Q158: Curse discovery conditions vary by item.
- Q159: Hidden set bonuses exist only for exceptionally rare sets; natural synergies remain the norm. Exact combinations and disclosure TBD.
- Q160: Reveal hidden set bonus on activation and permanently record discovery in encyclopaedia.
- Q161: Hidden sets accept compatible equipment families rather than requiring exact named variants; sets remain exceptionally rare.
- Q162: Temporary equipment may arise from equipment effects or special enemy encounters.
- Q166: Disabled equipment retains its occupied slot.
- Q167: Equipment transformation can occur at home or during combat, including enemy abilities. Owner example: funny elite zombie transforms frying pans into pots; duration, reversibility and effects TBD, reconcile with no permanent enemy destruction.
- Q170: Enemy-induced equipment transformation duration is ability-specific.
- Q171: Equipment counters reset on transformation/reversion, rather than retaining prior charge.
- Q175: Item-specific expiry and transformation conditions. GEAR-004 Bag of Fruit heals 10 HP per round for five rounds, then becomes GEAR-002 Plastic Bag. Later Q180–182 settle healing phase, duration reset and full-HP handling; capacity transition TBD.
- Q180: Healing phase is item-specific; Bag of Fruit heals after enemy attacks.
- Q181: Bag of Fruit consumes a charge even at full HP.
- Q182: Bag of Fruit restores its five-round duration on starting a new raid if still unevolved; reaching five consumed rounds transforms it into Plastic Bag. Other temporary item reset policies remain item-specific. Healing/expiry on terminal rounds and death timing TBD.
- Q183: Equipment may multiply healing.
- Q184: Increases to maximum HP also add the increase to current HP.
- Q185: Maximum HP decreases clamp current HP to the new maximum.
- Q186: Equipped stat bonuses do not persist after removal; permanent run upgrades come via crates, not persistent equipment bonuses.
- Q188: Evolution disclosure is item-specific; rare outcomes may remain secret.
- Q189: At most one evolution path per named equipment item; avoid branching complexity.
- Q238: Economy equipment occupies ordinary equipment slots.
- Q245: Temporary inventory overflow permitted at home; resolve before raid departure.
- Q250: Reserve equipment capacity expandable via upgrades; starting five slots remains provisional.
- Q251: Bags that provide storage increase equipped equipment capacity, not reserve capacity; reserve expansion via upgrades. Plastic Bag grants one equipped slot while occupying one (existing rule).
- Q252: All unequipped equipment effects inactive, including economy effects.



## Q301/305 flat modifier stage
Ugly Necklace flat outgoing/incoming adjustments after multipliers before mitigation; exact whole-number BigInt, duplicates additive, experimental direct-only eligibility. Pipe register owns deterioration. Currency unaffected.

## Q317 sorting availability
RAID-UI-20 owns contextual controls. Valid reorder of equipped gear allowed during select and retain only when not resolving; primary weapon fixed. Effects remain ordered left-to-right for subsequent unresolved events. Preserve gear instance identity, counters, theft/disabled status and capacity; no retroactive recalculation, no RNG consumption. Reject out-of-range/terminal commands. Safehouse rules unchanged.


## Implementation navigation (PR20)
Equipment ownership, current code paths, related visual references and verification are indexed in [source ownership](33-source-ownership.md). Current feedback acceptance is tracked in [audit](32-feedback-acceptance-audit.md); existing gameplay rules and content approvals are unchanged.

## v0.3.5 owner playtest corrections
See [correction register](34-playtest-corrections.md) for current requirements FR-089–092/T71–74, subsystem visual references and implementation/verification status. Existing mechanics and approved design remain authoritative.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged 2027-01-02. See [35](35-recording-corrections.md): Q377–380, single-tap Pass into discard (End Round confirms), superseding Q376. The v037 approved design is in [36](36-art-collectibles-laboratory.md); no new mechanics or production engine approval.

## Q382–385 art and laboratory design
Q383 C: upgraded gear uses coloured art silhouette outline and subtle glow; no new upgrade mechanics, tiers or palette approved. Share collectible inspection renderer with weapons, cards, sets and enemy entries; retain category data and actual identity.

Q388: ordinary gear/weapon art remains minimal-fill outline; Legendary collectibles may use enhanced material shading/highlights. Upgrade outline and subtle glow Q383 independent; no inferred rarity tiers or new mechanics.

## v037 shared renderer and lab boundaries
Use actual equipment IDs, supported upgrade/classification data and common adaptive art/inspection; ordinary idle artwork static, actual activation unchanged. Laboratory equipment fixtures and controlled RNG pass through actual eligibility, order and per-instance counters; previews, tuning and exports do not affect live equipment or progression. See [36](36-art-collectibles-laboratory.md).
