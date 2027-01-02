# Economy, eShop, crates and upgrades
ID: ECO-SPEC-001 | Revision 0.2 | 2026-12-30 | Owner-confirmed direction; unresolved values TBD; implementation pending.

Digital dollars only (Q228/Q230); no real payments or commerce integrations. Themed shopping categories explain contents. Direct listings and themed crates; no paid rerolls. Listings refresh after completed raids; predetermined seeded contents proposed to prevent reload rerolls. Permanent upgrades are run-scoped, not account stat progression. See [layout](17-layout-and-ui.md) for presentation and [catalogue](13-content-catalogue.md) for named economy gear.

## Confirmed decisions and implementation notes
- Q157: Seasonal equipment follows ordinary resale rules.
- Q190: Permanent run upgrades can improve all player statistics and special attributes.
- Q191: Upgrade crate selection count varies with crate quality; exact offer and pick counts TBD.
- Q192: Most named upgrades are unique; only explicitly designated few upgrades stack. Stack limits item-specific, TBD.
- Q193: Upgrade crates obtainable from shops, boss rewards and special encounters.
- Q194: Some permanent upgrades have drawbacks.
- Q195: Permanent upgrades cannot be removed.
- Q196: No overall permanent-upgrade capacity limit; per-upgrade uniqueness still applies.
- Q197: Both universal and themed upgrade crates.
- Q200: Standard crate quality tiers with special crate exceptions; exact tier sizes and selection counts TBD.
- Q201: Specialized and mixed crates coexist.
- Q202: Duplicate offerings within a crate allowed only for explicitly designated crate types.
- Q203: Exclude already acquired non-stackable upgrades from future offers.
- Q204: Players may select fewer items or reject all crate contents; no automatic compensation implied.
- Q205: Open crates immediately on purchase; no unopened crate storage.
- Q206: Mystery crates may contain benefits, curses, drawbacks or trigger special events.
- Q207: Shop discounts arise from equipment or permanent upgrades, not random discounts. Time-limited listings are separate from discount eligibility.
- Q208: Refresh shop inventory after every completed raid; no paid reroll, consistent with previous decisions.
- Q209: Listings may expire after a raid or persist across multiple refreshes according to item-specific rules. Owner example: Ugly Necklace (GEAR-005) persists for multiple refreshes as a recurring joke. Combat effect, price, persistence count and flavour text TBD. Shop refresh persistence does not imply inventory duplication.
- Q211: Immediate purchases; no shopping cart.
- Q212: Standard resale percentage with item-specific exceptions; rates TBD.
- Q213: Buyback available before leaving current shop; exact pricing TBD.
- Q215: One purchase per listing. Owner intent: prevent bulk buying seven rings in one shop round. Duplicate gear across distinct acquisition opportunities remains allowed; same-item multiple distinct listings policy TBD.
- Q216: No free shop gifts; previous earned rewards and non-shop rewards unaffected.
- Q217: Gold interest unlocked through equipment or permanent upgrades; rates, cap and timing TBD.
- Q218: Shop special events may be random or triggered by equipment/upgrades.
- Q219: No ordinary gold cap in Endless Mode; use large-number representation as needed.
- Q221: Base raid reward plus individual enemy defeat rewards; payout timing TBD.
- Q222: Round-efficiency bonuses only through selected raids or equipment effects.
- Q223: Overkill/excess-damage rewards only through specific equipment or upgrades.
- Q224: Banking upgrades have item-specific interest rates and caps.
- Q225: No borrowing or debt system.
- Q226: Zero currency has no universal penalty beyond purchasing constraints; specific equipment may benefit from zero balance.
- Q227: GEAR-006 Empty Wallet: x2 outgoing damage while currency balance is exactly zero. Flavour: Nothing left to lose. Eligible damage sources and evaluation phase TBD.
- Q228: Currency represented as surviving digital bank balance (replaces gold-coin presentation); exact currency name/symbol TBD. No real-money transactions.
- Q229: Exceptionally large currency rewards possible through rare events and economy synergies.
- Q230: Currency denominated in dollars ($), represented as surviving digital bank balance; no real-money transactions.
- Q233: GEAR-007 Piggy Bank: earn $1 per completed combat round, payable after successful raid completion.
- Q234: Income-generating equipment has item-specific maximum payout per raid to prevent farming; Piggy Bank cap TBD.
- Q235: GEAR-008 eShop Member Card: 5% discount on shop purchases while equipped. Replaces proposed cashback card (not approved).
- Q236: Discounts stack multiplicatively; integer currency rounding and eligible listing categories TBD.
- Q237: Minimum purchase price $1 after discounts; no free shop gifts.
- Q240: Round final discounted purchase price down to integer dollars, minimum $1.
- Q241: Resale uses original undiscounted price with standard resale percentage and item-specific exceptions. Buyback and finite listings must prevent infinite trading loops.
- Q242: Buyback costs exactly the amount received on sale.
- Q243: GEAR-009 eShop Premium Member Card: 15% shop discount while equipped; distinct item from standard GEAR-008. Multiplicative discount stacking applies.
- Q244: Standard membership card has no spending- or purchase-based evolution.
- Q247: Crate category and selection count disclosed before purchase; exact contents and full pool not shown.
- Q248: Core shop categories always available, with rotating special categories; exact core list TBD.
- Q256: Manual multi-selection and bulk sale permitted; no automatic sale filters.

- Q277: Upgraded cards have increased resale value based on upgrade level; exact formula TBD and must preserve anti-farming constraints.


## Implementation navigation (PR20)
Economy ownership, current code paths, related visual references and verification are indexed in [source ownership](33-source-ownership.md). Current feedback acceptance is tracked in [audit](32-feedback-acceptance-audit.md); existing gameplay rules and content approvals are unchanged.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged 2027-01-02. See [35](35-recording-corrections.md): Q377–380, single-tap Pass into discard (End Round confirms), superseding Q376. The v037 approved design is in [36](36-art-collectibles-laboratory.md); no new mechanics or production engine approval.

## v037 progression boundary
Art treatments and lab fixtures do not authorize new economy, acquisition, rarity, upgrade-level or milestone mechanics. Lab sessions, profiles and diagnostics cannot alter live balance, inventory, purchases, unlocks or rewards. See [36](36-art-collectibles-laboratory.md).
