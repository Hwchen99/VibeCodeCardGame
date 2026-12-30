# Cards and deck management
ID: CARD-SPEC-001 | Revision 0.4 | 2026-12-30 | Owner-confirmed direction; unresolved values TBD; implementation pending.

All acquired card instances owned for run. Free deck assembly at home; minimum one card, no maximum deck size; duplicates allowed. Sell unwanted cards for dollars. No defense cards or energy. Played cards enter spent pile; no automatic recycling. Unexecuted cards not spent. Retain up to five unplayed cards; other unplayed cards return to bottom of draw pile. Select and order up to five cards before committing. Pass freely. Provisional starting stats: HP 100, hand 8, deck 24, base damage 10–25; no final balance values yet. Automatically refill to maximum hand size each round; no free opening redraw. Cards sort automatically by element then rank (Q257/Q260); ordered attack selection remains manual. Recovery through gear, including Recycling Bin destroyed after use; recovery not mandatory. Exhaustion allows existing effects and weak fallback (1–3 damage); fixed fallback damage without multipliers or crits; allow abandonment in stalemate; once per round only after all cards exhausted; passing permits retention/refill; abandonment returns Casual to encounter checkpoint or ends Classic run, without extra rewards.

## Attributes and combinations
Named attacks, rank, element(s), exact base damage, effect text; rarity hidden, no attack-type classification. Physical neutral. Dual-element cards apply both debuffs and may self-react. Natural ranks 1–9; gear and upgrades can exceed this range, especially after Ante 8. Higher ranks generally have higher base damage; gradual curve in Antes 1–8, aggressive post-game; exact curve provisional. Qualifying sequence multipliers increase with length; exact factors and minimum length TBD. Evaluate whole sequence by default; special gear can recognize partial combinations. Moderate sequence multiplier scaling; matching ranks first in prototype (interpretation), later ascending/descending with consecutive premium; neutral Physical has own matching-category bonus and gear may make it wildcard. No rank wrapping or negative ranks by default. Dual-element cards qualify for both gear bonuses but occupy one elemental position per combination. Independent qualifying bonuses multiply, no compound perfect/slash chain, no sequence leveling. Whole committed sequence benefits. Individual card targeting. Continue queued attacks against available enemies or subsequent waves on early kills. Preserve the committed sequence bonus and spend only executed cards; retarget to leftmost surviving enemy when original target dies. Damage deterministic, no miss; equipment-only criticals, conditional or probability-based. Separate damage and debuff amplification; gear can add logical random effects. No ordinary outgoing multiplier cap; bosses may cap. Readable first eight Antes; astronomical endless numbers supported.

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

## Dedicated deck management page (home playtest feedback)
Owner requests a dedicated page rather than a small popup, using more screen space and containing filters. Proposed layout: Deck and owned-card Inventory views, compact card grid, sticky back/navigation and deck counts. Proposed filters: element (including dual-element membership), rank, upgrade level, deck membership, and name search; exact options TBD. Filters affect visibility only, not ownership or actual deck membership; automatic element-then-rank sorting remains. Show card count, rank and elemental distribution per Q265. Preserve individual tap add/remove (Q264), separate inventory ownership, minimum one card at departure, unlimited collection/deck size, and manual attack order independence. Long press/hover inspection proposed consistent with raid cards; no implicit add/remove during inspection. No standalone unrestricted upgrade action. Implementation on hold.
