# Layout, navigation and presentation
ID: UI-SPEC-001 | Revision 0.4 | 2026-12-30 | Owner-confirmed direction; unresolved values TBD; implementation pending.

Mobile-first responsive interface. Show card values and recognized combination names, never live predicted damage. Same deterministic combat result at all playback speeds. Safehouse menu with decorative artwork. Art direction and exact screen layouts TBD. See [audio specification](10-audio-presentation.md) for sound design. Shop UI follows [economy](19-economy.md).

## Confirmed decisions and implementation notes
- Q155: Combat descriptions are mechanical only; home descriptions additionally include humour and lore.
- Q156: Permanent discovery encyclopaedia shows undiscovered items as silhouettes, without revealing hidden rarity or undiscovered effects.
- Q168: Show equipment activation and multiplier with optional simplified display; passive stacks use numbers; activation countdowns use squares for thresholds <=5 and progress bars for thresholds >5. Red while charging, orange when one trigger remains, green on activation. Numeric/text cues accompany colours. Proposed green flash then reset; exact duration and playback TBD.
- Q169: Player-selectable number notation. Default and formatting cutoffs TBD.
- Q173: Telegraph theft intent without revealing target item.
- Q177: Category-specific activation sounds and unique sounds for selected special equipment.
- Q178: Playback speed settings 0.5x, 1x, 2x and 0 (instant); presentation only, no simulation or RNG impact.
- Q179: Accelerate and aggregate repeated events in extremely long chains without altering actual resolution.
- Q187: Display permanent crate-granted bonuses in player statistics and passive icons.
- Q199: Permanent upgrade details, including Q187 statistics breakdown and passive icons, are displayed at home only; combat still displays necessary effective gameplay statistics, not individual upgrade icons or details.
- Q210: Online shopping application interface.
- Q214: Fictional customer reviews, ratings and humorous shopping metadata; not reliable signals of item strength or hidden rarity.
- Q239: Raid reward breakdown animated sequentially with musical feedback respecting playback speed; instant mode summarizes. Presentation cannot change reward calculation.
- Q246: Explicit Buy button for each purchase; interpreted as inspection then Buy commits without additional confirmation modal. Owner may clarify.
- Q249: Purchased listings remain visible as Sold out until next refresh.
- Q257: Equipment sorting manual only; card sorting automatic. Card sort keys settled by Q260 in cards/deck specification. Ordered attack selection remains manual; equipment position affects resolution. This supersedes earlier general free card sorting preference where inconsistent.
- Q258: No loadout presets for initial scope.
- Q259: Menu-based safehouse interface with decorative artwork, not interactive room navigation.

- Q263 UI: Two explicit acquisition buttons: Add to Deck and Add to Inventory. See cards/deck specification for ownership semantics.
- Q264: Individual tap-based add/remove, no bulk deck editing. Quick animations or no animation for deck management; exact durations TBD.
- Q265: At home show total card count, rank distribution and elemental distribution. Dual-element counting/display convention TBD.
- Q266 UI: Upgraded card border and image colour change; exact palette and accessible differentiation TBD. Do not disclose hidden rarity through styling.

- Q272: Predetermined card upgrade colour progression, with special visual effects for exceptional upgrades. Exact palette and high-level representation TBD; hidden rarity remains undisclosed.
- Q273: Show explicit upgrade level alongside border/image colour changes.
- Q279: Discovery encyclopaedia records each named card once, including highest discovered upgrade level and unlocked variants; no separate entry per upgrade level.

## Accepted Combat Alpha playtest corrections (2026-12-30)
- Both safehouse and combat adapt to portrait and landscape; no forced rotation. CSS and original SVG first, decorative background images optional. No essential control or information depends on background imagery. Preserve unobstructed background flashes and minimize opaque panels.
- Combat is a viewport-sized arena, not a scrolling dashboard. Keep hand and primary actions visible without vertical page scrolling in either orientation. Enemy name, intent icon, illustration, HP bar and debuffs in that order; no enclosing enemy card border. Use subtle target highlight.
- Compact icon-only equipment slots; hover or long press opens mechanical description; tap selects and exposes reorder controls if drag/drop unavailable. Show counters immediately beneath the relevant icon only, using Q168 squares/bars and activation colours. No rarity indication. No permanent description blocks.
- Keep retention in the existing hand and action bar; eliminate separate large retention panel, retain up to five remains unchanged. A compact side chevron opens draw/deck, spent/discard and combat history views; viewing never changes simulation or draw order. Draw-order disclosure policy remains TBD; show counts/composition without revealing future draw order by default.
- Home: icon-first equipped slots and separate reserve grid in two or more rows as actual capacity requires. Respect one primary weapon + three base universal slots and provisional reserve capacity five; mockup slot counts are illustrative, not approved capacity changes. Tap item to inspect both Description 1 (mechanical) and Description 2 (flavour/lore), with appropriate equip/remove/reorder actions. Preserve Arrh9 approved flavour verbatim. Hover/long press and accessible keyboard inspection alternatives. Phone/internet icon opens eShop; deck, upgrades and collection separate compact navigation, depart always accessible. In Alpha, unavailable full-shop/progression functions are labelled rather than simulated as complete.
- Victory reward popup celebrates earned money with line-by-line animated breakdown and original music (Q239); final total and resulting balance visible, continue button. Respect 0.5x/1x/2x/instant and independent audio controls. No popup payout duplication on reload, skip or repeated continue. Failed/abandoned raids receive no earnings.
- Fix stale capacity error after successful departure; show actual occupied/available slots, distinguish ordinary capacity from demo safety limit, prevent invalid departure and clear errors when corrected.
- Mockups are visual references, not literal game assets or final content; examples of rarity colours, slots, ranks and effects do not override approved mechanics. No new gameplay balance decision.
