# Gear and equipment
ID: GEAR-SPEC-001 | Revision 0.1 | 2026-12-30 | Owner-confirmed direction; unresolved values TBD; implementation pending.

One primary weapon and three universal slots initially. Duplicate equipment permitted. Five reserve slots proposed; reserve capacity expandable. Gear supplies passives, healing, block, criticals, recovery and rule changes. Resolve left to right; manual reorder before sequence. Item-specific and category synergies, modifiers and drawbacks. Plastic Bag grants one slot while occupying one; Backpack grants two proposed; expansion rewards candidate. Permanent, single-use, temporary/lifetime gear supported. Recycling Bin destroys itself after use; recovery count TBD. Nested triggers have per-item and global limits. Gear rarity hidden. Primary weapon provides passives and emergency fallback attack, not ordinary active abilities. Temporary reserve overflow allowed at home; resolve before departure. Specific gear may transform on conditions or forbid removal until a condition is met. Reserve swaps at home only except explicit gear effects. Capacity loss during raids leaves excess equipped gear active until return home. Gear specifies eligible damage sources; no implicit reaction retriggers. Exact evolution conditions and trigger limits TBD. Example items are not final content definitions.

Primary weapons share these rules where applicable; see [weapons](14-weapons.md). Seasonal acquisition windows vary by item (Q134); acquired equipment remains usable for the run (Q140). Wedding Rings stack multiplicatively (Q139). Named gear and examples are in the [catalogue](13-content-catalogue.md).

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
- Q175: Item-specific expiry and transformation conditions. GEAR-004 Bag of Fruit heals 10 HP per round for five rounds, then becomes GEAR-002 Plastic Bag. Exact healing phase, duration persistence between raids, full-HP handling and capacity transition TBD.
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
