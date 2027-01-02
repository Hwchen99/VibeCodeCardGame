# Cards and deck management
ID: CARD-SPEC-001 | Revision 0.6 | 2026-12-30 | Owner-confirmed direction; unresolved values TBD; implementation pending.

All acquired card instances owned for run. Free deck assembly at home; minimum one card, no maximum deck size; duplicates allowed. Sell unwanted cards for dollars. No defense cards or energy. Played cards enter spent pile; no automatic recycling. Unexecuted cards not spent. Retain up to five unplayed cards; other unplayed cards return to bottom of draw pile. Select and order up to five cards before committing. Pass freely. Provisional starting stats: HP 100, hand 8, deck 24, base damage 10–25; no final balance values yet. Automatically refill to maximum hand size each round; no free opening redraw. Cards sort automatically by element then rank (Q257/Q260); ordered attack selection remains manual. Recovery through gear, including Recycling Bin destroyed after use; recovery not mandatory. Exhaustion allows existing effects and weak fallback (1–3 damage); fixed fallback damage without multipliers or crits; allow abandonment in stalemate; once per round only after all cards exhausted; passing permits retention/refill; abandonment returns Casual to encounter checkpoint or ends Classic run, without extra rewards.

## Attributes and combinations
Named attacks, rank, element(s), exact base damage, effect text; rarity hidden, no attack-type classification. Physical neutral. Dual-element cards apply both debuffs and may self-react. Natural ranks 1–9; gear and upgrades can exceed this range, especially after Chapter 8. Higher ranks generally have higher base damage; gradual curve in Chapters 1–8, aggressive post-game; exact curve provisional. Qualifying sequence multipliers increase with length; exact factors and minimum length TBD. Evaluate whole sequence by default; special gear can recognize partial combinations. Moderate sequence multiplier scaling; matching ranks first in prototype (interpretation), later ascending/descending with consecutive premium; neutral Physical has own matching-category bonus and gear may make it wildcard. No rank wrapping or negative ranks by default. Dual-element cards qualify for both gear bonuses but occupy one elemental position per combination. Independent qualifying bonuses multiply, no compound perfect/slash chain, no sequence leveling. Whole committed sequence benefits. Individual card targeting. Continue queued attacks against available enemies or subsequent waves on early kills. Preserve the committed sequence bonus and spend only executed cards; retarget to leftmost surviving enemy when original target dies. Damage deterministic, no miss; equipment-only criticals, conditional or probability-based. Separate damage and debuff amplification; gear can add logical random effects. No ordinary outgoing multiplier cap; bosses may cap. Readable first eight Chapters; astronomical endless numbers supported.

## Confirmed decisions and implementation notes
- Q253: Unlimited card collection capacity; combat deck remains separately assembled and finite.
- Q254: Unlimited duplicate card copies.
- Q255: Individual cards may be sold; retain minimum valid deck requirement before departure.

- Q260: Automatic card sorting by element, then rank. Element ordering, rank direction, dual-element grouping and tie-break TBD; manual attack order remains independent.
- Q261: Minimum combat deck size one card before departure.
- Q262: No maximum combat deck size; each raid uses a finite deck of owned instances.
- Q263: On acquiring a card, choose Add to Deck or Add to Inventory; both retain ownership, only the former equips it in the deck. See UI specification for controls.
- Q266: Upgrade replaces original card, not an extra copy. Border and image colour change (UI detail); exact upgrade mapping TBD.
- Q267: Natural ranks 1–9; owner selected B allowing higher ranks through upgrades/special effects, consistent with earlier decisions. Owner appended '1-9'; interpreted as natural range, not absolute cap. Confirm if needed before implementing higher ranks.
- Q268: No voluntary downgrade.
- Q269: No conditional card evolution; card upgrades via crates and rewards only.

- Q270: Unlimited card upgrade levels, with increasingly powerful upgrades in Endless Mode; exact scaling TBD.
- Q271: Upgrade-specific changes may affect base damage, debuff strength, rank or special effects.
- Q274: Player chooses any owned card as upgrade target, subject to applicability of the upgrade; eligibility edge cases TBD.
- Q275: Upgrade individual card instances independently, not every identical named copy.
- Q276: Retain original card name; show level separately.
- Q278: Some upgrades involve trade-offs rather than unconditional improvements.

## Dedicated deck management page (owner accepted 2026-12-30)
Replace the small popup and earlier separate-tab proposal with a dedicated full-screen editor showing both Combat Deck and Card Inventory in the same page. Portrait stacks sections vertically; landscape places them side by side with independently scrollable grids. Sticky back/navigation and deck count. Each card instance belongs to exactly one displayed section: in deck or owned but outside deck. Ownership remains unchanged by transfer.

![Portrait deck editor](ui-concepts/combat/cards/deck.svg)

![Landscape deck editor](ui-concepts/combat/cards/deck-landscape.svg)

| Gesture | Result |
|---|---|
| Tap inventory card (+) | Immediately add that individual instance to deck. |
| Tap deck card (−) | Immediately return that instance to inventory; not sale or deletion. |
| Hover / long press | Inspect card details without changing membership. |
| Change filter | Filter visible cards in both sections; never change membership. |
| Back | Return to safehouse with edits retained; no confirmation or mandatory Save button. |

Automatically sort both sections by element then rank after transfer; preserve stable instance identity for duplicates/upgrades. Quick or no movement animations (Q264); no bulk deck editing. Show total card count and rank/element distributions (Q265). Minimum deck size one is enforced at departure, not by preventing temporary empty editing. No maximum deck size; no inventory ownership cap. Proposed filters: element (dual-element membership), rank, upgrade level and name search; exact filter control design TBD. No standalone unrestricted upgrade action. Illustrative card values and slot counts in wireframes do not establish balance. Experimental editor merged in PR #14; complete production behavior and acceptance remain pending.

Raid hand scroll continuity is a presentation requirement in RAID-UI-13; preserve stable instance identity and ordered selection while localizing card descriptions per LOC-SPEC-001.

## Q327 A discard selection
Before ending round, select unplayed cards to discard rather than retain. Unselected cards are retained, maximum five (existing limit). Selected cards return to bottom of draw pile in existing order, not spent pile. No minimum discard; reject confirmation if more than five would be retained. Preserve existing enemy-action/refill order, finite deck, frozen-card rules and fallback eligibility. RAID-UI-25 owns interaction.


## Implementation navigation (PR20)
Cards ownership, current code paths, related visual references and verification are indexed in [source ownership](33-source-ownership.md). Current feedback acceptance is tracked in [audit](32-feedback-acceptance-audit.md); existing gameplay rules and content approvals are unchanged.

## Historical Q375–376 Pass transfer refinement (extra confirmation superseded by v036)
Attack picks become the initial discard picks on confirmed Pass; retain identity and raised position, change numeric badges to red ×. User can adjust before End Round. Two deliberate taps (proposed 2-second confirmation window) prevent accidental conversion. Neither tap spends, discards or advances the round. Existing five-card retain limit, bottom-of-draw discard order and finite deck rules unchanged. RAID-UI-26/FR-092/T74. This supersedes clearing attack selections on Pass.

## v0.3.6 recording correction
Q377–380: Physical remains a high-base-damage card category, +50% versus equivalent elemental base at equal rank. Original committed elements determine combo. Future gear/upgrade effect-specific conversion/additional damage/debuffs; Q381 pending. Pass directly enters discard selection with selected IDs; End Round is the confirmation. Supersedes Q376 extra tap.

## Q382–385 art and laboratory design
Q384 C: upgraded cards only receive upgrade-coloured art outline. Preserve original element cues and raised-only selection. Q324 high/top-upgrade Ice snowfall reaffirmed; no finite maximum or exact milestone approved. Shared collectible effects and actual instance identity.

Q388: top-upgraded cards receive enhanced material shading/highlights in addition to approved upgrade outline and Ice snowfall where applicable. Ordinary cards retain minimal-fill outlines; Legendary exception applies only if content actually qualifies. No top milestone or maximum level defined.

## v037 card art and laboratory boundary (Q387–401)
Ordinary card artwork is static minimal-fill outline art; render the same asset at appropriate sizes in hand, deck, inventory and inspection. Preserve element identity, rank, actual level and instance identity; top-upgrade depth/glow and previously approved Ice snowfall follow [36](36-art-collectibles-laboratory.md), not a new cap or inferred milestone. Keep actual inspection/activation motion. Laboratory card fixtures and previews do not acquire cards, edit the live deck or introduce conversion/upgrade mechanics. Current Pass remains a single tap into editable discard selection followed by End Round.
