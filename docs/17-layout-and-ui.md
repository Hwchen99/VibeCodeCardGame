# Layout, navigation and presentation
ID: UI-SPEC-001 | Revision 0.3 | 2026-12-30 | Owner-confirmed direction; unresolved values TBD; implementation pending.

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
