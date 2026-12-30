# Content catalogue
Status: early concepts, not final balance.
## Weapons
| ID | Name | Owner direction | Availability | Status |
|---|---|---|---|---|
| WPN-001 | Christmas Tree Trunk | 1/4 (25%) chance to stun enemy | Christmas only | Owner concept; details provisional |
| WPN-002 | Frying Pan | Guaranteed critical after variant-specific hit count | TBD | Owner concept |
| WPN-003 | Katana | Instant kill at variant-specific HP threshold; selected boss resistance | TBD | Owner concept |

Proposed WPN-001 rules: independently roll on each executed direct card hit using seeded combat RNG; stun skips next enemy action subject to approved resistance. Acquisition seasonal, retained equipment usable after season for the run (confirmed Q140); calendar window, timezone, acquisition source, eligible hit sources, rarity and price TBD. Seasonal eligibility should be data-driven; no real-world purchases. Do not silently finalize these proposals. 

Seasonal windows vary by item (Q134 D accepted). Christmas Tree Trunk exact window pending confirmation.

## Gear
| ID | Name | Owner direction |
|---|---|---|
| GEAR-001 | Lid | Fixed incoming damage reduction; amount TBD; percentage reduction is a separate item |
| GEAR-002 | Plastic Bag | Increase storage; existing +1 equipped slot rule retained pending clarification of storage type |
| GEAR-003 | Wedding Rings | x1.5 outgoing damage while equipped; duplicate rings multiply independently; eligible sources TBD |

Frying Pan hit count, crit factor, reset and eligible hit sources TBD. Katana threshold, boss eligibility and trigger timing TBD. No implementation yet.

## Approved equipment rules (Q142–149)
- Q142: Default critical multiplier x2; modifiers may alter it under existing outgoing scaling rules.
- Q143: Flat damage reductions stack additively when applied together.
- Q144 (revised): Minimum 1 damage for otherwise damaging incoming attacks after mitigation. Selected bosses may bypass damage reduction through explicitly defined abilities; bypass scope and interaction with explicit blocking TBD. Explicit blocking remains separate.
- Q145: Named weapon variants may be direct upgrades or offer trade-offs.
- Q146: Fixed numerical attributes per named item, no randomized stat rolls for identical named items.
- Q147: Conditional evolution, special rewards and item-specific upgrade methods; exact recipes TBD.
- Q148: Katana execution threshold checked after direct damage, with selected boss resistance; threshold values and variants TBD.
- Q149: Equipment resolution follows equipped left-to-right order; mixed flat and percentage effects can be order-sensitive. Final incoming damage floor applies after mitigation. Exact rounding and interaction with other combat phases TBD.

## Approved equipment rules (Q150–159)
- Q150: Combat counters persist across waves within a raid and reset between raids.
- Q151: Simultaneous critical multipliers stack multiplicatively.
- Q152: Katana execution qualifies as an ordinary kill for kill-triggered equipment; execution is distinct from direct damage.
- Q153: Item-specific cooldowns measured in rounds or kills; exact counting and reset rules TBD. No universal cooldown implied.
- Q154: Only specific equipment has limited durability or uses.
- Q155: Combat descriptions are mechanical only; home descriptions additionally include humour and lore.
- Q156: Permanent discovery encyclopaedia shows undiscovered items as silhouettes, without revealing hidden rarity or undiscovered effects.
- Q157: Seasonal equipment follows ordinary resale rules.
- Q158: Curse discovery conditions vary by item.
- Q159: Hidden set bonuses exist only for exceptionally rare sets; natural synergies remain the norm. Exact combinations and disclosure TBD.

## Approved equipment rules (Q160–169)
- Q160: Reveal hidden set bonus on activation and permanently record discovery in encyclopaedia.
- Q161: Hidden sets accept compatible equipment families rather than requiring exact named variants; sets remain exceptionally rare.
- Q162: Temporary equipment may arise from equipment effects or special enemy encounters.
- Q163: Enemy theft temporarily disables an equipped item until thief defeated.
- Q164: Selected enemies carry equipment obtainable upon defeat. Owner example: Drawer Zombie boss carries Painter Set; exact loot components, effects and drop rules TBD.
- Q165: Enemies cannot directly permanently destroy player equipment.
- Q166: Disabled equipment retains its occupied slot.
- Q167: Equipment transformation can occur at home or during combat, including enemy abilities. Owner example: funny elite zombie transforms frying pans into pots; duration, reversibility and effects TBD, reconcile with no permanent enemy destruction.
- Q168: Show equipment activation and multiplier with optional simplified display; passive stacks use numbers; activation countdowns use squares for thresholds <=5 and progress bars for thresholds >5. Red while charging, orange when one trigger remains, green on activation. Numeric/text cues accompany colours. Proposed green flash then reset; exact duration and playback TBD.
- Q169: Player-selectable number notation. Default and formatting cutoffs TBD.

## Approved equipment rules (Q170–179)
- Q170: Enemy-induced equipment transformation duration is ability-specific.
- Q171: Equipment counters reset on transformation/reversion, rather than retaining prior charge.
- Q172: Theft target is ability-specific; random if unspecified (owner wording "Left random if not specific" interpreted as leave random).
- Q173: Telegraph theft intent without revealing target item.
- Q174: Only selected elites/bosses can steal or disable primary weapons; avoid excessive player disruption.
- Q175: Item-specific expiry and transformation conditions. GEAR-004 Bag of Fruit heals 10 HP per round for five rounds, then becomes GEAR-002 Plastic Bag. Exact healing phase, duration persistence between raids, full-HP handling and capacity transition TBD.
- Q176: Enemy equipment drop guarantees/probabilities depend on enemy and item.
- Q177: Category-specific activation sounds and unique sounds for selected special equipment.
- Q178: Playback speed settings 0.5x, 1x, 2x and 0 (instant); presentation only, no simulation or RNG impact.
- Q179: Accelerate and aggregate repeated events in extremely long chains without altering actual resolution.

## Approved equipment rules (Q180–189)
- Q180: Healing phase is item-specific; Bag of Fruit heals after enemy attacks.
- Q181: Bag of Fruit consumes a charge even at full HP.
- Q182: Bag of Fruit restores its five-round duration on starting a new raid if still unevolved; reaching five consumed rounds transforms it into Plastic Bag. Other temporary item reset policies remain item-specific. Healing/expiry on terminal rounds and death timing TBD.
- Q183: Equipment may multiply healing.
- Q184: Increases to maximum HP also add the increase to current HP.
- Q185: Maximum HP decreases clamp current HP to the new maximum.
- Q186: Equipped stat bonuses do not persist after removal; permanent run upgrades come via crates, not persistent equipment bonuses.
- Q187: Display permanent crate-granted bonuses in player statistics and passive icons.
- Q188: Evolution disclosure is item-specific; rare outcomes may remain secret.
- Q189: At most one evolution path per named equipment item; avoid branching complexity.

## Approved permanent upgrade rules (Q190–199)
- Q190: Permanent run upgrades can improve all player statistics and special attributes.
- Q191: Upgrade crate selection count varies with crate quality; exact offer and pick counts TBD.
- Q192: Most named upgrades are unique; only explicitly designated few upgrades stack. Stack limits item-specific, TBD.
- Q193: Upgrade crates obtainable from shops, boss rewards and special encounters.
- Q194: Some permanent upgrades have drawbacks.
- Q195: Permanent upgrades cannot be removed.
- Q196: No overall permanent-upgrade capacity limit; per-upgrade uniqueness still applies.
- Q197: Both universal and themed upgrade crates.
- Q198: Endless Mode offers increasingly powerful and exclusive upgrades.
- Q199: Permanent upgrade details, including Q187 statistics breakdown and passive icons, are displayed at home only; combat still displays necessary effective gameplay statistics, not individual upgrade icons or details.
All upgrades are run-scoped, not permanent account stat progression, consistent with prior unlock-only metaprogression. Exact content and balance remain TBD.

## Approved shop and crate rules (Q200–209)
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

## Approved economy and shop rules (Q210–219)
- Q210: Online shopping application interface.
- Q211: Immediate purchases; no shopping cart.
- Q212: Standard resale percentage with item-specific exceptions; rates TBD.
- Q213: Buyback available before leaving current shop; exact pricing TBD.
- Q214: Fictional customer reviews, ratings and humorous shopping metadata; not reliable signals of item strength or hidden rarity.
- Q215: One purchase per listing. Owner intent: prevent bulk buying seven rings in one shop round. Duplicate gear across distinct acquisition opportunities remains allowed; same-item multiple distinct listings policy TBD.
- Q216: No free shop gifts; previous earned rewards and non-shop rewards unaffected.
- Q217: Gold interest unlocked through equipment or permanent upgrades; rates, cap and timing TBD.
- Q218: Shop special events may be random or triggered by equipment/upgrades.
- Q219: No ordinary gold cap in Endless Mode; use large-number representation as needed.
- Revised GEAR-005 Ugly Necklace: persists for two consecutive shop visits only (interpreting owner '2 rounds' in shop-refresh context), then listing removed if unsold. Effect and price TBD.

## Approved economy rules (Q220–229)
- Q220: Starting currency balance depends on selected starter package.
- Q221: Base raid reward plus individual enemy defeat rewards; payout timing TBD.
- Q222: Round-efficiency bonuses only through selected raids or equipment effects.
- Q223: Overkill/excess-damage rewards only through specific equipment or upgrades.
- Q224: Banking upgrades have item-specific interest rates and caps.
- Q225: No borrowing or debt system.
- Q226: Zero currency has no universal penalty beyond purchasing constraints; specific equipment may benefit from zero balance.
- Q227: GEAR-006 Empty Wallet: x2 outgoing damage while currency balance is exactly zero. Flavour: Nothing left to lose. Eligible damage sources and evaluation phase TBD.
- Q228: Currency represented as surviving digital bank balance (replaces gold-coin presentation); exact currency name/symbol TBD. No real-money transactions.
- Q229: Exceptionally large currency rewards possible through rare events and economy synergies.

## Approved economy rules (Q230–239)
- Q230: Currency denominated in dollars ($), represented as surviving digital bank balance; no real-money transactions.
- Q231: Raid-earned rewards credited only after successful raid completion, including individual enemy rewards.
- Q232: Failed or abandoned raids pay no rewards, including Casual retries.
- Q233: GEAR-007 Piggy Bank: earn $1 per completed combat round, payable after successful raid completion.
- Q234: Income-generating equipment has item-specific maximum payout per raid to prevent farming; Piggy Bank cap TBD.
- Q235: GEAR-008 eShop Member Card: 5% discount on shop purchases while equipped. Replaces proposed cashback card (not approved).
- Q236: Discounts stack multiplicatively; integer currency rounding and eligible listing categories TBD.
- Q237: Minimum purchase price $1 after discounts; no free shop gifts.
- Q238: Economy equipment occupies ordinary equipment slots.
- Q239: Raid reward breakdown animated sequentially with musical feedback respecting playback speed; instant mode summarizes. Presentation cannot change reward calculation.

## Approved shop rules (Q240–249)
- Q240: Round final discounted purchase price down to integer dollars, minimum $1.
- Q241: Resale uses original undiscounted price with standard resale percentage and item-specific exceptions. Buyback and finite listings must prevent infinite trading loops.
- Q242: Buyback costs exactly the amount received on sale.
- Q243: GEAR-009 eShop Premium Member Card: 15% shop discount while equipped; distinct item from standard GEAR-008. Multiplicative discount stacking applies.
- Q244: Standard membership card has no spending- or purchase-based evolution.
- Q245: Temporary inventory overflow permitted at home; resolve before raid departure.
- Q246: Explicit Buy button for each purchase; interpreted as inspection then Buy commits without additional confirmation modal. Owner may clarify.
- Q247: Crate category and selection count disclosed before purchase; exact contents and full pool not shown.
- Q248: Core shop categories always available, with rotating special categories; exact core list TBD.
- Q249: Purchased listings remain visible as Sold out until next refresh.

## Approved inventory and safehouse rules (Q250–259)
- Q250: Reserve equipment capacity expandable via upgrades; starting five slots remains provisional.
- Q251: Bags that provide storage increase equipped equipment capacity, not reserve capacity; reserve expansion via upgrades. Plastic Bag grants one equipped slot while occupying one (existing rule).
- Q252: All unequipped equipment effects inactive, including economy effects.
- Q253: Unlimited card collection capacity; combat deck remains separately assembled and finite.
- Q254: Unlimited duplicate card copies.
- Q255: Individual cards may be sold; retain minimum valid deck requirement before departure.
- Q256: Manual multi-selection and bulk sale permitted; no automatic sale filters.
- Q257: Equipment sorting manual only; card sorting automatic. Card sort keys and whether player chooses automatic sort mode TBD. Ordered attack selection remains manual; equipment position affects resolution. This supersedes earlier general free card sorting preference where inconsistent.
- Q258: No loadout presets for initial scope.
- Q259: Menu-based safehouse interface with decorative artwork, not interactive room navigation.
