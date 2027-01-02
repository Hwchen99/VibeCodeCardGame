# Layout, navigation and presentation
ID: UI-SPEC-001 | Revision 0.11 | 2026-12-30 | Owner-confirmed direction; unresolved values TBD; implementation pending.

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
- Combat is a viewport-sized arena, not a scrolling dashboard. Keep hand and primary actions visible without vertical page scrolling in either orientation. Enemy name, intent icon, illustration, HP bar and debuffs in that order; no enclosing enemy card border. Use unmistakable target highlight (RAID-UI-06 supersedes earlier subtle highlight).
- Compact icon-only equipment slots; hover or long press opens mechanical description; tap selects and exposes reorder controls if drag/drop unavailable. Show counters immediately beneath the relevant icon only, using Q168 squares/bars and activation colours. No rarity indication. No permanent description blocks.
- Keep retention in the existing hand and action bar; eliminate separate large retention panel, retain up to five remains unchanged. A compact side chevron opens draw/deck, spent/discard and combat history views; viewing never changes simulation or draw order. Draw-order disclosure policy remains TBD; show counts/composition without revealing future draw order by default.
- Home: icon-first equipped slots and separate reserve grid in two or more rows as actual capacity requires. Respect one primary weapon + three base universal slots and provisional reserve capacity five; mockup slot counts are illustrative, not approved capacity changes. Earlier tap inspection superseded by HOME-UI-07: hover/hold inspects both descriptions, tap exposes contextual management. Preserve Arrh9 approved flavour verbatim. Hover/long press and accessible keyboard inspection alternatives. Phone/internet icon opens eShop; Deck and Encyclopaedia separate compact navigation; standalone Upgrades removed per HOME-UI-04, depart always accessible. In Alpha, unavailable full-shop/progression functions are labelled rather than simulated as complete.
- Victory reward popup celebrates earned money with line-by-line animated breakdown and original music (Q239); final total and resulting balance visible, continue button. Respect 0.5x/1x/2x/instant and independent audio controls. No popup payout duplication on reload, skip or repeated continue. Failed/abandoned raids receive no earnings.
- Fix stale capacity error after successful departure; show actual occupied/available slots, distinguish ordinary capacity from demo safety limit, prevent invalid departure and clear errors when corrected.
- Mockups are visual references, not literal game assets or final content; examples of rarity colours, slots, ranks and effects do not override approved mechanics. No new gameplay balance decision.

## Raid screen polish v0.3 (owner feedback, 2026-12-30)
Historical v0.3 direction implemented experimentally in PR #14; remaining verification gaps tracked separately. Scope of that raid increment was raid presentation only. Preserve safehouse, economy, combat mechanics and the approved v0.2 reward popup. The landscape and portrait concept renderings are composition targets, not final assets.

| ID | Owner requirement / acceptance direction |
|---|---|
| RAID-UI-01 | Match the concept rendering more closely; prioritize a coherent game-like composition rather than a prototype dashboard. Prevent enemy HP bars, hand and controls from overlapping, especially in short landscape viewports. |
| RAID-UI-02 | Use original outline-style SVG illustrations for enemies, cards and equipment instead of filled geometric placeholder art. Retain legibility and elemental differentiation; no rarity signalling. |
| RAID-UI-03 | Remove the green raid background. Use black as the baseline; retain event-driven visual effects. No required background image. |
| RAID-UI-04 | Provide an orientation/layout option in Settings, including landscape. Proposed choices Auto / Portrait / Landscape; browser orientation lock may require fullscreen and may be unavailable, so supply a responsive layout fallback and do not promise forced device rotation. Preserve active raid on orientation changes. |
| RAID-UI-05 | Make hits visibly impactful with exact resolved damage numbers and sequential counting during attack playback; see AV-001 raid feedback specification. No predicted damage or presentation-dependent calculation. |
| RAID-UI-06 | Selected enemy must be immediately distinguishable, not merely a changed name colour. Proposed bright target ring/reticle, glow and non-colour indicator; no permanent enclosing enemy panel. Keep selection visible throughout the applicable phase and after retargeting. |
| RAID-UI-07 | Remove the separate Info button. Hover or long press equipment for mechanical details. Single tap selects and reveals only relevant sorting controls if drag/drop is unavailable; retain accessible keyboard inspection and move alternatives. Long press must not also reorder or trigger tap. Counters remain under applicable equipment. |
| RAID-UI-08 | Anchor the drawer tab and drawer to the left screen edge, rather than the middle of the arena. Display actual card thumbnails in draw and spent views, not text lists. Preserve composition-only draw inspection (do not reveal upcoming order). Animate opening/closing at nonzero playback speeds; instant mode has no transition. Log may remain a separate drawer tab. |
| RAID-UI-09 | Selected hand cards visibly lift above unselected cards, with clear ordered selection numbers. Hover/long press shows card details without selecting or changing sequence. Keep selected cards unclipped, hand accessible, and provide non-motion selection distinction in instant/reduced-motion mode. |
| RAID-UI-10 | Place Attack and Pass/Keep controls closer to the approved rendering, with Attack as prominent primary action. Keep the v0.3 bottom action row Pass / Keep, Attack, Clear and hand spanning bottom in both orientations for this refinement; earlier landscape side group proposal is superseded by latest composition. Exact placement subject to visual review; do not change pass or retention semantics. |
| RAID-UI-11 | Retain the simple v0.2 victory earnings popup, which owner liked. No redesign of reward popup or payout logic in this increment. |

Portrait and landscape must both allow play without vertical page scrolling. Provide horizontally scrollable hand/gear strips only where needed; overlays may scroll independently. Maintain prior Q155 description visibility, Q168 counters, Q178 playback speed and Q239 reward behavior. Exact visual sizes, transition durations, target marker design and layout-mode fallback are implementation proposals, not new approved gameplay parameters.

## Safehouse and collection navigation polish (owner feedback, 2026-12-30)
Historical home direction implemented experimentally in PR #14; full discovery/progression coverage remains incomplete. Separate from raid acceptance. Earlier home tap-to-inspect and standalone Upgrades navigation direction is superseded by the following owner corrections.

| ID | Requirement |
|---|---|
| HOME-UI-01 | Home uses original outline-style SVG and black baseline instead of green atmosphere, consistent with raid visual language. |
| HOME-UI-02 | Settings supports landscape as well as portrait/automatic responsive behavior; use same orientation preference and browser fallback as RAID-UI-04. Preserve loadout and page state on rotation. |
| HOME-UI-03 | Equipment and reserve slots use standardized flat styling, no bevel/raised 3D treatment; retain recognizable icons, capacity labels and accessible selection. |
| HOME-UI-04 | Reduce excessive home navigation. Remove standalone Upgrades button; upgrades remain crate/reward-driven under existing rules. Primary navigation: Deck, Encyclopaedia, eShop, Settings and Depart in the same safehouse navigation area (Q290). No standalone safehouse title/settings header. Proposed move Loaners and Raid Setup into clearly labelled Alpha developer/testing settings rather than player navigation; keep testing access. Collection ownership management belongs in Deck; discovery belongs in Encyclopaedia. |
| HOME-UI-05 | Explicit Encyclopaedia button and dedicated pages. Preserve Q156/Q160/Q279 discovery rules, hidden rarity, silhouettes for undiscovered entries, highest discovered card upgrade and unlocked variants. Proposed categories weapons, gear, cards, enemies, sets and upgrades; exact tabs/discovery triggers TBD. Do not treat loaner availability as permanent discovery. |
| HOME-UI-06 | Replace small deck modal with dedicated full-screen two-section editor: deck and inventory stacked in portrait, side by side in landscape, individual tap transfers, shared filters and Back retaining changes; see cards specification. Preserve existing deck ownership and sorting rules. |
| HOME-UI-07 | Single tap equipment selects and reveals contextual sorting/management controls; hover or long press displays both mechanical and flavour descriptions (Q155). No accidental selection/reordering on long press. Drag/drop where supported; arrows as fallback. Preserve equip/unequip/swap access and capacity rules. |
Owner message had an empty point 8; no requirement inferred. Layout examples, exact filter options and category tabs are proposals, not new gameplay approvals. No implementation authorization. Home polish is a separate increment; raid scope remains independently testable.

## Visual references (documentation only)
The SVG wireframes are editable concept references, not shipped assets. See [UI concept index](ui-concepts/README.md). The new deck editor replaces the prior separate-tab concept.

## Raid header correction (owner, 2026-12-30)
During raid show the named raid area, not the game title. Display Chapter, wave current/total and segmented progress (completed/current/upcoming), round, survivor HP and balance. Alpha labels are provisional until location catalogue approved. Chapter supersedes Ante. Use centralized resource keys and text budgets; see localization specification.

## Raid refinement after v0.3 device playtest (2026-12-30)
Owner approves the overall visual improvement on actual mobile portrait and landscape screenshots, but requests the following corrections. Documentation-only increment; implementation requires separate authorization. Preserve black/outline style, Chapter and raid-area header, existing actions, contextual equipment behavior, reward popup and combat rules.

| ID | Owner requirement |
|---|---|
| RAID-UI-12 | Move survivor HP into the upper-right gameplay header in both orientations to reclaim arena height. Combine Chapter, Round and named raid area on one compact upper-left line (e.g. Chapter 1 · Round 1 · Raid zone). Immediately underneath place wave segments with current/total accessible text or compact label. Player HP and balance at upper right; no Settings button in header (Q290); debuffs directly beneath HP. No duplicate arena header row. Allow minimal wrapping on narrow/expanded localized labels instead of clipping. In landscape place equipment at upper right; in portrait retain bottom-middle equipment above the hand for reachability. |
| RAID-UI-13 | Preserve horizontal hand position when selecting cards from the far end; selection/deselection must not jump back to the first card. Preserve visible card identity, lifted state and ordered badges. Also preserve position during non-hand-changing target/sort/inspection rerenders where practical. When hand contents change, clamp/anchor to a surviving card rather than restoring an invalid offset. |
| RAID-UI-14 | Damage numbers should grow progressively during impact feedback and remain outside enemy illustration bounds. Keep damage number, HP labels, other enemies and controls legible. See AV-001 impact refinement. |
| RAID-UI-15 | Enemy HP bars display numeric remaining/max HP within the bar and smoothly animate the fill decrease in resolved hit order. See AV-001 for playback contract. |

### Revised composition
![Raid portrait revision](ui-concepts/presentation/raid/raid-portrait.svg)

![Raid landscape revision](ui-concepts/presentation/raid/raid-landscape.svg)

Examples use illustrative HP/damage and dimensions. Exact sizes, number anchoring and animation timing are proposed, to be tuned by playtest. No gameplay change or new balance parameter. Owner feedback explicitly requests docs and UI design MD updates first.

### Incoming feedback and language

**RAID-UI-16:** Incoming normal hits, debuff application, heavy/critical hits and low HP warnings follow Q286–289 in AV-001; status icons and stack counts below survivor HP; inspect exact localized status name on long press (see RAID-UI-18). Orange-red Burn sides and red breathing danger edges remain distinct, including coexistence.

Localization is in scope for next implementation, not merely future planning. Follow LOC-SPEC-001: resource-backed raid header/actions/status/feedback and mechanically accurate touched descriptions; audit remaining Alpha text and record migration gaps. Keep home mechanics and layout unchanged except Q290's header removal and Settings relocation. No new language list or final location catalogue approved.

### Settings navigation (Q290, accepted)
**RAID-UI-17:** Remove the standalone raid Settings button. Add Settings to the existing left-edge drawer (‹), retaining Draw pile, Spent pile and Combat log. Existing raid-specific options/actions remain accessible with their existing semantics, including abandonment if currently available. Do not introduce new commands. Drawer is a single-step panel: Draw pile, Spent pile, Combat log and Settings tabs at the top, selected tab's cards/log/options directly below, independently scrollable if necessary. No nested menu, separate Settings modal or extra Back step. Close returns to combat without resetting active raid, selected sequence, hand scroll or target. Shared settings include playback speed, audio, orientation and number notation; language selection becomes available when supported locales exist. Developer/testing controls retain their current availability restrictions. No new pausing mechanic.

**HOME-UI-08:** Remove the standalone safehouse title header. Place Settings in the existing navigation button area alongside Encyclopaedia, Deck and eShop; preserve prominent Depart. Keep balance and actual equipment/inventory capacities visible within existing content. Both orientations, same saved settings as raid, no new left-edge drawer for safehouse. Do not remove the Back/header navigation of dedicated Deck or Encyclopaedia pages. No other safehouse redesign. Visual arrangement/spacing illustrative; apply LOC-SPEC-001 to navigation labels and expanded translations.

### Icon-led controls and status inspection (Q291 and owner corrections)
**HOME-UI-09 (Q291 C):** All safehouse navigation buttons (Deck, Encyclopaedia, eShop, Settings, Depart) include a recognizable original outline icon and visible localized label. Portrait icon above label; landscape icon left of label. Depart remains primary. Preserve adequate touch targets, wrapping and accessible names; icons are not a substitute for translation.

**RAID-UI-18:** Show active debuffs as distinct icons with actual stack counts where applicable, below player HP and enemy HP. Long press reveals the exact localized debuff name; hover/focus/keyboard inspection equivalent. Proposed mapping: Burn flame, Shock lightning, Chill snowflake, Drench droplet, Frozen distinct ice/lock glyph; distinguish status from element and Frozen from Chill. Do not rely on colour alone. Reaction-derived status indicators follow same pattern when applicable. A newly applied debuff has minimal feedback under player HP, using icon and stack delta; exact name accessible on inspection. Long press must not change target, selection, stack count or simulation. No permanent verbose status text crowding arena. Icon design and tooltip placement illustrative, exact mechanics unchanged.

## RAID-UI-19 (Q292)
Restore portrait equipment centered immediately above hand, landscape upper right. Portrait actions bottom, landscape vertical action stack beside hand. Preserve rectangular cards (target width:height 2:3), horizontal scrolling, identity/selection, no overflow, exact labels and enemy HP. Constrain enemy title/art/HP/status inside arena below header; target marker around artwork only. Animate selection lift/lower and card departure/discard before visual removal; do not change resolved simulation or hand order. Instant/reduced motion bypass movement; preserve existing reward/settings and scroll anchor.

## RAID-UI-20: contextual equipment sorting (Q317 A)
Allow equipped gear reorder in select and retain while not resolving. Primary weapon cannot be reordered into gear slots. Show contextual left/right arrows for selected eligible gear; hide irrelevant directions at boundaries, hide sorting controls during resolution and terminal phases. Tapping/holding for inspection retains existing semantics. Preserve selected cards/order, target, scroll anchor, equipped instance IDs, counters, disabled state, slots and RNG. Reorder affects subsequent unresolved effects only; no replay or retroactive change to completed hits. Persist valid order and reject illegal commands in simulation as well as UI.

## RAID-UI-21: phase-sensitive controls (Q318)
Hide irrelevant controls, rather than leaving unusable buttons visible. Implementation interpretation:
| Phase | Action visibility |
|---|---|
| Select, idle | Pass/Keep; Attack when a valid sequence is selected; Clear only if selection exists; fallback only when existing eligibility holds |
| Retain, idle | End round; Clear only if cards selected |
| Resolving/enemy action | No combat action or sorting buttons; no new inputs accepted |
| Victory | Existing Earnings and Continue/return flow, no duplicate payout |
| Defeat/abandoned | Retry only when existing Casual rules permit; Return home as existing |
Reserve stable layout area to avoid hand/arena jumps; keep portrait bottom actions and landscape side stack. Do not remove drawer/inspection/settings access unnecessarily or change their existing restrictions. Preserve touch targets, focus/accessibility and translations; hidden buttons must not be keyboard actionable. No new commands, phase rules or pause mechanism.

## RAID-UI-22: device visual defects
Owner screenshot after PR17 shows mismatched enemy HP-bar vertical positions (selected target marker changes height) and duplicated target outline. Use a common aligned HP baseline independent of target, status count or title wrapping; reserve equivalent art/impact/marker space. Exactly one visible targeting outline around art, label legible without affecting layout; no overlap of name, intent, HP, status or damage. Verify both orientations, single/multiple enemies, changing target and compact browser height. Preserve centered portrait equipment and existing card aspect ratio. Source: owner Android portrait playtest; no pixel-perfect acceptance claimed.

## RAID-UI-23: card attack and delayed hand reflow
Follow AV-005/Q322 E. Preserve source card visual and reserved slot until full attack playback completes; animate each executed card towards actual resolved target, no early hand compaction. Unplayed/unexecuted cards stay stationary through playback; after all animations finish, smoothly close gaps, clamp/anchor surviving hand. No change to selection, target, card conservation or simulation. Instant/reduced motion bypass movement.
## RAID-UI-24: enemy status correction
Owner reports Frozen and Burn icons not updating. Restore RAID-UI-18 for all enemy statuses using actual event-ordered snapshots, application/consumption/expiration, including freeze action skip and reaction consumption. Frozen distinct icon and frozen avatar treatment (not Chill); remove when resolved freeze clears. Burn flame and actual stack count, local orange-red glow and periodic damage feedback. Other statuses remain distinct, actual counts and accessible exact localized labels. No false status, duplicate icons, stale status across waves, layout jump or new debuff mechanics. Exact icon styling tunable.
## HOME-UI-10: collectible card inspection physics (Q324 D)
Individual Encyclopaedia card inspection supports pointer/touch-driven 3D tilt, reflective lighting, artwork parallax and elastic spring return; grid remains static for scrolling. Upgrade-specific animated cosmetic effects; very high-level Ice card snowfall owner example. Unlimited upgrades mean milestone-based tiers, no assumed maximum. Exact milestone values and other elemental effects (Fire embers, Electric arcs, Water droplets, Physical metallic/impact glints) proposals only. Respect discovery/hidden variants, highest known level and existing upgrade colours, text readability, keyboard accessibility, reduced motion and mobile performance. No gameplay changes.

## RAID-UI-25 discard interaction (Q327 A)
Retain phase shows Select cards to discard; selected cards visibly marked for discard with accessible state, unselected kept. Show keep/discard counts; End round only actionable when at most five remain unselected; hide irrelevant Attack, Clear only with selection. No mandatory discard. On confirmation, animate discarded cards out together before closing gaps and refilling at existing resolved round boundary. Preserve hand anchor, card identities, gear sorting Q317, motion preferences and actual card conservation. See 16.

## Status terminology reconciliation (Q338–339)
Mixed player/enemy status rows and inspection use Status as umbrella. Elemental debuff is reserved for Burn/Shock/Chill/Drench; Frozen/Steam/Electrocution are reaction statuses. RAID-UI-18/24 apply to all active statuses, with actual category-specific counts/durations, exact names and no stale indicators. No new mechanics.

## Visual reference maintenance (2027-01-02)
See [v0.3.3 visual gallery](ui-concepts/README.md) for updated portrait/landscape, discard, status, card/gear and inspection concepts. Update affected references when UI decisions change; static frames are not runtime acceptance evidence.

## Post-v0.3.3 device feedback (Q340–342)
Owner landscape screenshots show unequal Pass/Attack/Clear dimensions and a lone End round stretching excessively. Q340 correction: same width and height across visible actions in a given orientation, no lone-button stretching; preserve fixed action region and hide irrelevant controls. Q341 owner preference: landscape equipment immediately left of player HP in header, freeing arena space; portrait unchanged. Header equipment must retain sorting, instance identity, inspection and overflow access; compact layout treatment proposed, verify short landscape and many slots. Q342 owner requests raid drawer card details share Encyclopaedia inspection code. Use one reusable card detail renderer with actual inspected card identity, same tilt/shine/parallax/return and mechanics; raid access does not unlock hidden entries or alter combat, drawer state/scroll restored on close. Screenshot shows current plain icon popup. No runtime authorization inferred. See visual gallery post-v0.3.3 proposal.

## Q341 revised landscape header proposal
Owner reconsidered equipment left of HP because central placement may be difficult to arrange. Prefer equipment on right of player HP, near right edge; exact overflow and sorting placement pending Q344. Portrait unchanged. Preserve HP/status/balance readability, stable slots, accessible sorting and short landscape. Earlier left-of-HP concept superseded as current proposal, not runtime acceptance.

## Q344 A and Q345 compact header
Landscape: equipment right of player HP; horizontally scrollable slots, contextual arrows underneath, fixed primary and no gear reorder during resolution. No expanded panel or drag/drop required. Owner requests removing segmented wave bar to save space; show exact Wave current/total text, gently breathing light as proposed presentation. Keep text continuously readable; instant/reduced motion static. Preserve chapter/round/area, HP, balance and status readability. Apply compact wave text in both orientations as proposed default; exact typography and cadence tunable. No change to progression. See revised visual gallery.

## Future safehouse atmosphere (owner concept, 2027-01-02)
Use empty header area for a room/window view rather than restore title header. Potential preview of next raid location, upcoming zombies and eventual weather. Concept only: actual encounter information, visibility rules, seed generation, level progression, environmental mechanics and art pending. Prioritize attack feedback; no runtime authorization for this concept.

## v0.3.4 accepted implementation scope
Q340 equal action geometry; Q341/Q344 landscape equipment right of HP, horizontal scrolling/contextual arrows, portrait placement unchanged; Q345 wave text only and gentle glow; Q342 shared collectible inspection from drawer/deck/encyclopaedia. Q371 auto quality/manual override; Q372 empty arena tap skips animations only; Q373 acceptance gate. Future window/room view deferred, no weather/seed/level changes.

## Current modular ownership and visual trace
Current PR20 navigation: [source ownership](33-source-ownership.md), [subsystem UI gallery](ui-concepts/README.md), and [open feedback acceptance audit](32-feedback-acceptance-audit.md). Historical implementation plans and visual references do not supersede later owner decisions. No new mechanics or completed acceptance implied.

## Historical RAID-UI-26 attack selection and deliberate Pass (Q374–376; extra tap superseded by v036)
Attack selected cards stay raised with element border unchanged and numbered ordering; no yellow selection outline/glow/background. Preserve separate accessible keyboard focus and temporary combo activation glow. First Pass tap arms confirmation, label Confirm Pass; proposed 2-second expiry, second deliberate tap enters discard selection (not OS double-click), cancel on card/target change, Attack/Clear, phase exit/reload. Keep selected card instance IDs and raised position; replace attack order numbers with red ×, no automatic discard. Adjust freely, including frozen cards per existing discard rules. End Round only if <=5 retained; selected cards returned to draw bottom according to existing engine rules. No save/pile mutation on first or second Pass tap. Stable action sizing and orientation parity; instant/reduced motion respected. Earlier clearing-selection proposal superseded. FR-092/T74. See [storyboard](ui-concepts/combat/cards/pass-confirm-v035.svg).

## v0.3.6 recording correction
v036: single Pass tap converts attack selection into discard selection; End Round confirms, retain limit unchanged. Remove extra confirmation Q376. Live qualifying combo glyphs and base-to-combo subtotal excluding gear/reactions; brighten selected cards on strengthening, remove icons when broken. Growing wave arrival plus small breathing HUD text. Existing split-art/counter/wave and selection concepts remain target.

## Q382–385 art and laboratory design
Q382–385: recognizable outlined object/character art with selective colour; upgraded gear outline + subtle glow, upgraded cards only receive upgrade outline while elemental identity stays readable; Q324 top-upgrade Ice snowfall remains required. Elite/boss outline treatment only; exact palette TBD. Replace head/portrait target ring with stationary ground reticle at feet/bottom of avatar. Shared collectible inspection for cards, weapons, gear, sets and normal/elite/boss zombies; same tilt, reflection, parallax, spring return; category-specific details and discovery restrictions. See 36 and gallery.

Q387 D: same art asset across surfaces, size-aware outline weight and detail visibility. No change to layout dimensions, element identity, upgrade/class colours or target reticle.

Q388: ordinary collectibles and characters minimal-fill outline rendering; Legendary collectibles or top-upgraded cards gain material shading and highlights. Same asset framework and adaptive stroke; preserve actual discovery/upgrade data, element cues and Q324 snowfall.

Q389: idle collectible art static; Legendary or top-upgraded card ambient glow only. Existing upgrade outline glow and Ice snowfall retained as distinct cues. Zombie idle movement does not move HP, target reticle or status indicators.

Q391 D: expose Combat Laboratory through Safehouse Settings Developer Tools and a standalone webpage; shared interface and implementation. Keep normal raid controls/navigation unchanged, preserve safehouse state on return.

Q392–393 D: laboratory preset/custom fixture editor with independent player/enemy status selectors and normal/auto/step/pause/resume/restart/replay controls. See 36; exact layout illustrative.

Q394 D: selectable laboratory stepping granularity (Action / Card or enemy attack / Event / Presentation); see 36.

Q395 D: laboratory unified inspector with synchronized Combat, Presentation, Performance and Timeline views; see 36.

Q396–401: adaptive lab sidebar/mobile drawer/clean raid, tuning and profiles, RNG controls, diagnostic export and shared artwork preview mode. See 36 and gallery; layout illustrative.

## Current v037 layout and reference precedence
The approved [art and laboratories design](36-art-collectibles-laboratory.md) supersedes older concept art showing generic collectible glyphs, head/enclosing target rings, or animated ordinary collectibles; retain historical layout geometry only where still approved. Target indication is one stationary ground reticle at feet/avatar bottom, independent of moving art, HP and statuses. Shared inspection spans all collectible categories, preserving their real identity and discovery. Lab sidebar/mobile drawer/clean mode mount shared raid UI; live tuning/profiles and diagnostic tools remain lab-only. See [gallery](ui-concepts/README.md) for current concepts and historical/reference boundaries; no runtime or device acceptance implied.

## v037 implementation checkpoint
Actual raid renderer uses shared artwork and ground marker styling; Settings and standalone lab entry present. JSON fixture editor and overlay panel are initial implementations; full adaptive layout, visual actor controls and premium art acceptance pending. See [38](38-v037-implementation-status.md).
