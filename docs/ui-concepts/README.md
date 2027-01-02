# UI concept references
Design reference revision 2027-01-02. Original SVG wireframes reconstructed from chat layout concepts; not exact exports of ChatGPT interactive widgets. Values and exact dimensions illustrative. Authoritative requirements: [UI specification](../17-layout-and-ui.md), [cards](../16-cards-and-deck.md), [audio/feedback](../10-audio-presentation.md). Static design references only; PR22 v0.3.6 merged. v037 Q382–401 approved design, not implemented. Illustrations show approved design intent, not screenshots or verification of the runtime.


## Browse by subsystem

### presentation/raid
- [raid-portrait](presentation/raid/raid-portrait.svg)
- [raid-landscape](presentation/raid/raid-landscape.svg)
- [raid-drawer](presentation/raid/raid-drawer.svg)
- [landscape-header-v034](presentation/raid/landscape-header-v034.svg)
- [landscape-header-right-v034](presentation/raid/landscape-header-right-v034.svg)

### presentation/safehouse
- [home-portrait](presentation/safehouse/home-portrait.svg)
- [home-landscape](presentation/safehouse/home-landscape.svg)

### combat/cards
- [deck](combat/cards/deck.svg)
- [deck-landscape](combat/cards/deck-landscape.svg)
- [raid-discard](combat/cards/raid-discard.svg)
- [collectible-inspection](combat/cards/collectible-inspection.svg)
- [combo-icons-v034](combat/cards/combo-icons-v034.svg)

### inventory
- [encyclopaedia](inventory/encyclopaedia.svg)

### combat
- [feedback](combat/feedback.svg)
- [hit-sequence](combat/hit-sequence.svg)
- [attack-impact-v034](combat/attack-impact-v034.svg)
- [damage-typography-v034](combat/damage-typography-v034.svg)
- [impact-cluster-v034](combat/impact-cluster-v034.svg)

### combat/equipment
- [card-gear-choreography](combat/equipment/card-gear-choreography.svg)
- [arrh9-feedback-v034](combat/equipment/arrh9-feedback-v034.svg)

### combat/statuses
- [status-icons](combat/statuses/status-icons.svg)
- [status-categories](combat/statuses/status-categories.svg)
- [reaction-identities-v034](combat/statuses/reaction-identities-v034.svg)
- [status-intensity-v034](combat/statuses/status-intensity-v034.svg)

### combat/enemies
- [enemy-actions](combat/enemies/enemy-actions.svg)
- [defeat-v034](combat/enemies/defeat-v034.svg)

### presentation/feedback
- [player-feedback](presentation/feedback/player-feedback.svg)
- [defensive-feedback](presentation/feedback/defensive-feedback.svg)
- [clean-status-layers-v034](presentation/feedback/clean-status-layers-v034.svg)

### v037 laboratory
- [entry-points-v037](presentation/laboratory/entry-points-v037.svg)
- [fixture-editor-v037](presentation/laboratory/fixture-editor-v037.svg)
- [inspector-v037](presentation/laboratory/inspector-v037.svg)
- [workspace-v037](presentation/laboratory/workspace-v037.svg)

### v037 art and targeting
- [reaction-art-v037](combat/statuses/reaction-art-v037.svg)
- [adaptive-outlines-v037](inventory/adaptive-outlines-v037.svg)
- [artwork-depth-v037](inventory/artwork-depth-v037.svg)
- [ground-reticle-v037](presentation/raid/ground-reticle-v037.svg)
- [shared-collectibles-v037](inventory/shared-collectibles-v037.svg)

### progression
- [victory-discovery-v034](progression/victory-discovery-v034.svg)

The historical decision notes below retain their chronology; earlier concepts remain explicitly superseded where applicable. See [source ownership map](../33-source-ownership.md) for code, specifications and tests.

## Historical raid portrait (v0.3.3 select phase; wave bar superseded by Q345)
Compact Chapter / Round / area line, wave bar beneath; HP upper right, Settings in drawer; equipment bottom-middle above hand; exact HP in enemy bar.
![Raid portrait](presentation/raid/raid-portrait.svg)

## Historical raid landscape (v0.3.3 select phase; header superseded by Q344–345)
Compact Chapter / Round / area line, wave bar beneath; HP upper right, Settings in drawer; equipment upper right; clear arena space for non-overlapping damage numerals.
![Raid landscape](presentation/raid/raid-landscape.svg)

## Safehouse portrait (Q290)
No standalone title header; Settings in main navigation with icon and visible label (Q291 orientation-specific layout).
![Safehouse portrait](presentation/safehouse/home-portrait.svg)

## Safehouse landscape (Q290)
No standalone title header; Settings in main navigation with icon and visible label (Q291 orientation-specific layout).
![Safehouse landscape](presentation/safehouse/home-landscape.svg)

## Deck editor portrait
![Deck editor portrait](combat/cards/deck.svg)

## Deck editor landscape
![Deck editor landscape](combat/cards/deck-landscape.svg)

## Encyclopaedia
![Encyclopaedia](inventory/encyclopaedia.svg)

## Combat impact feedback
![Combat feedback](combat/feedback.svg)

SVGs render as static images in Markdown. The earlier tab-based deck concept is superseded by the two-section editor. Standalone interactive HTML prototypes remain pending; this gallery correction changes no game code.

## Revised resolved-hit sequence
![Hit sequence](combat/hit-sequence.svg)

The growing numeral and contrasting lost-HP trail are illustrated as static frames, not running animations. Trail, timing and exact scale are proposals. Hand scroll position must be retained during selection; see RAID-UI-13.

## Incoming player feedback (Q286–289)
![Player feedback](presentation/feedback/player-feedback.svg)

Static frames illustrate the intended state cues, not actual motion or audio.

## Raid drawer (Q290)
![Raid drawer](presentation/raid/raid-drawer.svg)

Single-step drawer: top tabs, selected cards/log/options below. Two alternative tab states illustrated, not simultaneous panels. No nested menu or additional Back step.

## Status icon inspection (RAID-UI-18)
![Status icons](combat/statuses/status-icons.svg)

Icon mappings are proposals. Stack counts are actual values; long press, hover or accessible equivalent reveals exact localized name.

## Contextual controls and discard (Q317–318, Q327; RAID-UI-20/21/25)
![Discard phase](combat/cards/raid-discard.svg)

Select discards, keep at most five; End round only when valid. Sort equipped gear during idle select/discard; primary fixed; hide impossible directions and irrelevant actions. Resolution leaves stable empty action space. Portrait bottom actions; landscape side stack.

## Enemy action motion (Q320–321, Q325–326, Q328; AV-004)
![Enemy motions](combat/enemies/enemy-actions.svg)

Static rest/anticipation/impact frames; return to rest afterwards. Kitchen swing, Leaky splash, Faulty glitch/discharge, Drawer slam/thrust. Missing profiles use local shake; frozen/skipped/dead enemies do not attack. Names and bars remain still; v037 replaces the historical target outline with a stationary ground reticle. See registers 24–27.

## Card launch and gear feedback (Q322–323; AV-005/006, RAID-UI-23)
![Card and gear choreography](combat/equipment/card-gear-choreography.svg)

Ordinary shrink/launch; exceptional showcase before launch. Reserve slots until all actual card and gear events finish, then close gaps once. Each eligible active Arrh9 instance shows its actual multiplier; final whole-number damage is a single hit. Exact timing and other gear personalities remain tuning proposals.

## Incoming and defensive feedback (Q319; AV-003)
![Defensive feedback](presentation/feedback/defensive-feedback.svg)

Severity-specific edge pulse, impact, count-up and actual mitigation label. Intangible and Dodge frames are future visual references only, not new implemented mechanics. Audio is not represented in SVG.

## Collectible inspection (Q324; HOME-UI-10)
![Collectible inspection](combat/cards/collectible-inspection.svg)

Individual discovered card tilt, shine, parallax and elastic return. Grid stays static. High-upgrade Ice snowfall is approved cosmetic direction but milestone threshold and upgrade runtime pending. No maximum upgrade level implied.

## Status categories and enemy indicators (Q324, Q338–339; RAID-UI-24)
![Status categories](combat/statuses/status-categories.svg)

Status is the umbrella; elemental debuffs, reaction statuses and special statuses distinct. Burn and Frozen use actual resolved state and local avatar treatment. Future special statuses and environmental ideas not implemented. See 28–31.

## Maintenance gate
For every accepted UI or presentation change, update the affected static reference and this index (or explicitly record why no new reference is required). Review against owning specifications before implementation/merge. Static concepts are not device screenshots or motion/audio acceptance evidence.

## Post-v0.3.3 device feedback (Q340–343)
![Landscape header and action sizing proposal](presentation/raid/landscape-header-v034.svg)
Equal action dimensions, equipment left of HP, freed arena, same card detail renderer from raid drawer and Encyclopaedia. Arrh9 stronger electrical feedback storyboard below is a proposal pending Q343; existing exact mechanics unchanged.
![Arrh9 electrical attribution proposal](combat/equipment/arrh9-feedback-v034.svg)

## Revised Q341 / accepted Q343
![Right-side equipment header proposal](presentation/raid/landscape-header-right-v034.svg)
Earlier left-of-HP header is superseded as a proposal. Right-side placement preferred for equipment arrangement; Q344 overflow/sorting details pending. Q343 D hybrid accepted, B sequential for actual chains, applies to all equipment; Arrh9 storyboard is one example, not the entire scope. Individual effect styles remain tuning proposals.

## Q343–345 simplified feedback and compact HUD
![Compact landscape header](presentation/raid/landscape-header-right-v034.svg)
Supersedes earlier segmented-wave and bespoke gear effect proposals: exact wave text only, subtle breathing light (static illustration; no dimming to unreadability), gear right of HP with horizontal scroll/contextual arrows. Shared gear glow/pop and actual contribution label; sequential only for actual chains. Item-specific effects remain future ideas. Portrait wave bar also proposed to be replaced with text; portrait equipment placement unchanged.

## Q346 approved attack choreography
![Attack impact storyboard](combat/attack-impact-v034.svg)
Anticipation, amplification, hitstop/recoil, resolved aftermath; illustration only, actual event order authoritative. Severity-dependent timing and sound pending. Visuals must stand alone when muted.

## Q347 rhythm / Q348 damage typography
![Damage typography proposal](combat/damage-typography-v034.svg)
Q347 approved hybrid acceleration and reset on chain break/target change; instant bypass. Q348 illustrative styles pending approval; execute distinct from ordinary lethal hit, critical bold, Burn compact.

## Q348–350 approved feedback identities
[Damage typography](combat/damage-typography-v034.svg) approved, with stronger dynamic Bonk-style critical impact and individual reaction identities.
![Reaction identities](combat/statuses/reaction-identities-v034.svg)
Thermal Shock revised to warm glow then icy fracture; static symbolic reference, not motion/audio proof. Non-damaging reactions show status changes, not damage.

## Q351 defeat feedback
![Defeat typography and slash](combat/enemies/defeat-v034.svg)
Ordinary collapse, overkill exclamation prefix and heavier recoil, fast actual execution slash. Illustrative values; no new overkill or reward rules. Burn/reaction kills retain source identity.

## Q352–353 wave and sound direction
Wave announcement overlaps enemy slide-in, with boss emphasis and no prolonged interruption of queued attacks. Hybrid physical/arcade/comedic original SFX approved; sound reinforces visual feedback. Low-HP attenuation pending Q354. No playable audio or runtime evidence.

## Q354 low-health audio direction
HP-dependent attenuation/muffling and a single smoothly intensifying breathing layer; existing low-HP visual reference remains applicable. Audio routing and exact mix pending; static gallery cannot demonstrate sound. No runtime or audio acceptance claimed.

## Q355–357 audio refinements
Breathing SFX routing, progressive chain pitch and combined simultaneous gear sound with rate limiting. Existing visual references remain applicable because visual contribution feedback is unchanged; audio-only changes cannot be validated by static SVG. Exact limits pending Q358.

## Q358 audio rate budgets
Provisional category-specific rate limits accepted; static visual references unchanged because suppressed sound never suppresses visual feedback. Actual audio testing pending implementation.

## Q359–360 clustered feedback and outcome priority
![Compact impact cluster and wave arrival](combat/impact-cluster-v034.svg)
Close local lanes preserve same-card identity; adaptive positioning and faster older fade prevent congestion. Defeat and wave arrival get visual priority, with actual event causality preserved. Static example, not runtime validation.

## Q361–362 victory and discovery
![Victory summary and new equipment reveal](progression/victory-discovery-v034.svg)
Aggregate stats in victory only; first-time actually acquired gear special reveal within existing reward presentation, duplicates normal. Static values/layout illustrative. No new reward mechanics.

## Q363 adaptive playback budget
Existing attack/impact and cluster storyboards remain applicable; this timing-only change adds adaptive compression scaled by existing animation speed, with instant bypass. No new static SVG needed; actual timing requires runtime playtest.

## Q364 icon-only combo activation
![Combo activation icons](combat/cards/combo-icons-v034.svg)
Brief icon pop and card glow, no execution text banner. Both actual qualifying categories shown independently; proposed glyphs subject to consistent iconography. Selection retains full combo information. Static concept only.

## Q365–366 status transformation and persistent intensity
![Status icon transformation and capped intensity](combat/statuses/status-intensity-v034.svg)
Ordinary application icon/count only; reactions brighten consumed icons and transform into actual status or instant reaction effect. Persistent intensity uses bounded stages; illustrative visuals, not balance thresholds.

## Q367–369 clean layers and edge priority
![Clean status layers and edge priority](presentation/feedback/clean-status-layers-v034.svg)
Bounded local enemy effects must not obscure artwork or indicators. Player icons remain readable; significant temporary edge effects override persistent baseline and restore latest state. Static concept only.

## Q370 optional haptics
Significant combat impacts plus very faint heartbeat at extremely low HP. Existing visual references unchanged; haptics cannot be validated by static SVG and require real device testing.

## Q371–373 implementation authorization
Existing attack, status, header, combo and reward storyboards cover visual intent; adaptive quality and skip are interaction/timing changes not demonstrated by static art. Owner authorizes implementation; screenshots and device acceptance remain separate.

## PR20 fidelity correction
Existing approved reaction-identities, damage-typography, impact-cluster and attack-impact SVGs remain the target, not revised to match deficient runtime. See [acceptance audit](../32-feedback-acceptance-audit.md). Actual screenshots and device comparison outstanding.

## v0.3.5 owner playtest corrections
![Confirmed Pass preserves selected cards](combat/cards/pass-confirm-v035.svg)
Q374–376: raised attack picks retain elemental borders, first Pass arms confirmation, second converts same picks to red ×. Proposed 2s window, End Round commits discard. Supersedes earlier selection-clearing proposal.
![Player defeat sequence](presentation/feedback/player-defeat-v035.svg)
Actual fatal impact, 0 HP and terminal dialog; Casual Retry only, instant bypass. Existing [attack impact](combat/attack-impact-v034.svg), [execution](combat/enemies/defeat-v034.svg), [reaction identities](combat/statuses/reaction-identities-v034.svg), [status transformation](combat/statuses/status-intensity-v034.svg), [gear choreography](combat/equipment/card-gear-choreography.svg) and [Arrh9 example](combat/equipment/arrh9-feedback-v034.svg) remain the approved visual targets, not redrawn to match defective runtime. Haptic diagnostic is capability text, not proof of physical vibration. See [correction register](../34-playtest-corrections.md).

## v036 recording correction
Existing [attack rhythm](combat/attack-impact-v034.svg), [impact cluster](combat/impact-cluster-v034.svg), [damage typography](combat/damage-typography-v034.svg), [reaction identities](combat/statuses/reaction-identities-v034.svg), [layered statuses](presentation/feedback/clean-status-layers-v034.svg), [equipment choreography](combat/equipment/card-gear-choreography.svg) and [enemy defeat](combat/enemies/defeat-v034.svg) remain authoritative. New [selection and wave](combat/cards/selection-wave-v036.svg) supersedes extra Pass confirmation in pass-confirm-v035. New [impact rhythm](combat/impact-rhythm-v036.svg) clarifies final accent and clipped execution art. These are concepts, not runtime evidence.

## Q386 reaction artwork
![Layered vector reaction artwork](combat/statuses/reaction-art-v037.svg)
Supersedes generic glyph art in reaction-identities-v034 as the artwork target. All six use independent vector components; no frame-by-frame requirement. Static concept, not final production assets or runtime proof.

## Q387 adaptive outlines
![Same artwork at three scales](inventory/adaptive-outlines-v037.svg)
Size-dependent contour emphasis and internal detail, independent of upgrade colour. Stroke weights illustrative, not production values. Remaining gallery redesign open.

## Q388 artwork lighting hierarchy
![Ordinary outlines and premium depth](inventory/artwork-depth-v037.svg)
Ordinary minimal-fill outline; upgraded outline colour/glow independent; Legendary or top-upgraded cards gain material shading/highlights, with Q324 Ice snowfall retained. Colours illustrative, no thresholds or finite upgrade cap approved. This supersedes filled ordinary artwork examples in earlier references; remaining gallery reconciliation outstanding.

## Q389 idle treatment
Existing [artwork hierarchy](inventory/artwork-depth-v037.svg) remains the static reference. Ordinary collectibles do not idle animate; premium ambient glow only, with prior Q383 static outline glow and Q324 specific Ice snowfall retained. Zombie idle motion leaves HUD/ground reticle stationary. No new static image required for timing-only clarification; actual motion acceptance pending. Full gallery reconciliation remains open.

## Q390 zombie idle motion
Existing [enemy action storyboard](combat/enemies/enemy-actions.svg) remains the actual attack reference, not an idle sequence. Shared subtle breathing and occasional character-specific idle gestures are motion-only additions; keep ground reticle and HUD stationary. No new static illustration required for cadence; full artwork/ground-reticle gallery reconciliation remains open.

## Q391 laboratory entry points
![Shared laboratory entry points](presentation/laboratory/entry-points-v037.svg)
Developer Tools and standalone webpage share one real-engine laboratory controller and raid presentation. No live progression writes. Navigation concept only; full laboratory interface and gallery reconciliation remain open.

## Q392–393 laboratory fixture and execution controls
![Fixture editor and playback controls](presentation/laboratory/fixture-editor-v037.svg)
Illustrative preset/custom fixture controls, independent actor status selection and actual-engine playback controls. Exact layout and step granularity TBD; not runtime evidence.

Q394: fixture-editor-v037 includes selectable stepping granularity; controls illustrative, no runtime evidence.

## Q395 laboratory inspector
![Unified laboratory inspector](presentation/laboratory/inspector-v037.svg)
Illustrative synchronized views of actual combat and presentation evidence, with measured performance and event timeline. Values/layout illustrative, not runtime measurements.

## Q396–401 laboratory workspace
![Adaptive workspace and artwork laboratory](presentation/laboratory/workspace-v037.svg)
Illustrative wide sidebar, mobile drawer and clean raid modes; tuning/profile/RNG/export controls and shared artwork previews. Exact layout, tuning bounds and runtime evidence pending.

## Current v037 reference precedence and reconciliation (Q382–401)
The [v037 specification](../36-art-collectibles-laboratory.md) is authoritative. New v037 drawings are concept references only. Earlier SVGs retain approved layout, gesture and event choreography only to the extent consistent with current specs; their ordinary filled/generic artwork and head/enclosing target markers are superseded. Do not copy those obsolete details into runtime. All seven existing v037 SVGs are indexed above/below; the following two references clarify the cross-cutting ground-reticle and shared collectible contract.

![Ground target reticle independent of avatar motion](presentation/raid/ground-reticle-v037.svg)
One reticle beneath the selected avatar, stationary while artwork moves; HUD remains aligned. No enclosing/head target ring. Static concept, exact geometry/colour TBD.

![Shared collectible inspection and render contract](inventory/shared-collectibles-v037.svg)
Same renderer/asset identity across categories; actual content/discovery metadata selects applicable treatment. Ordinary artwork static; actual interaction motion, premium depth/glow, upgrade outline and Q324 Ice snowfall are distinct. Diagram only, not final production illustration.

### Historical gallery disposition
- Raid layouts/header/drawer: preserve approved current geometry and navigation; earlier wave bars, head/enclosing markers and old art superseded. Ground-reticle reference above controls targeting.
- Safehouse, deck and Encyclopaedia: preserve current navigation, deck membership and inspection mechanics; generic collectible glyphs and ordinary filled art superseded by shared renderer/art direction.
- Combat feedback, hit sequence, attack/impact/defeat, gear and status diagrams: preserve actual event choreography, timing/attribution and layout subject to later decisions. Q386 replaces generic reaction art; Q389–390 and ground marker rules apply across moving avatars.
- Pass confirmation storyboard is historical; selection-wave-v036 is current for single-tap Pass and End Round confirmation. Legacy defensive/avoidance concepts do not authorize unsupported mechanics.
- v037 laboratory drawings: current illustrative interface/architecture only. No standalone page, real assets, motion tests or measured performance established by these SVGs.

Full production artwork redraw and all affected historical SVG artwork reconciliation remain implementation work. Do not treat a gallery index audit as finished artwork or actual device acceptance. See [37](../37-v037-documentation-audit.md).

## v037 implementation checkpoint
Initial shared runtime SVG motifs and ground marker exist in alpha/presentation/art/art.js and alpha/style.css. Six reaction motifs shared with actual playback. Existing diagrams remain design references. Full affected SVG redraw and device acceptance pending; see [38](../38-v037-implementation-status.md).
