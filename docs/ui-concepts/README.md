# UI concept references
Design reference revision 2027-01-02. Original SVG wireframes reconstructed from chat layout concepts; not exact exports of ChatGPT interactive widgets. Values and exact dimensions illustrative. Authoritative requirements: [UI specification](../17-layout-and-ui.md), [cards](../16-cards-and-deck.md), [audio/feedback](../10-audio-presentation.md). Static design references only; PR18 v0.3.3 merged. Illustrations show approved design intent, not screenshots or verification of the runtime.

## Raid portrait (v0.3.3 select phase)
Compact Chapter / Round / area line, wave bar beneath; HP upper right, Settings in drawer; equipment bottom-middle above hand; exact HP in enemy bar.
![Raid portrait](raid-portrait.svg)

## Raid landscape (v0.3.3 select phase)
Compact Chapter / Round / area line, wave bar beneath; HP upper right, Settings in drawer; equipment upper right; clear arena space for non-overlapping damage numerals.
![Raid landscape](raid-landscape.svg)

## Safehouse portrait (Q290)
No standalone title header; Settings in main navigation with icon and visible label (Q291 orientation-specific layout).
![Safehouse portrait](home-portrait.svg)

## Safehouse landscape (Q290)
No standalone title header; Settings in main navigation with icon and visible label (Q291 orientation-specific layout).
![Safehouse landscape](home-landscape.svg)

## Deck editor portrait
![Deck editor portrait](deck.svg)

## Deck editor landscape
![Deck editor landscape](deck-landscape.svg)

## Encyclopaedia
![Encyclopaedia](encyclopaedia.svg)

## Combat impact feedback
![Combat feedback](feedback.svg)

SVGs render as static images in Markdown. The earlier tab-based deck concept is superseded by the two-section editor. Standalone interactive HTML prototypes remain pending; this gallery correction changes no game code.

## Revised resolved-hit sequence
![Hit sequence](hit-sequence.svg)

The growing numeral and contrasting lost-HP trail are illustrated as static frames, not running animations. Trail, timing and exact scale are proposals. Hand scroll position must be retained during selection; see RAID-UI-13.

## Incoming player feedback (Q286–289)
![Player feedback](player-feedback.svg)

Static frames illustrate the intended state cues, not actual motion or audio.

## Raid drawer (Q290)
![Raid drawer](raid-drawer.svg)

Single-step drawer: top tabs, selected cards/log/options below. Two alternative tab states illustrated, not simultaneous panels. No nested menu or additional Back step.

## Status icon inspection (RAID-UI-18)
![Status icons](status-icons.svg)

Icon mappings are proposals. Stack counts are actual values; long press, hover or accessible equivalent reveals exact localized name.

## Contextual controls and discard (Q317–318, Q327; RAID-UI-20/21/25)
![Discard phase](raid-discard.svg)

Select discards, keep at most five; End round only when valid. Sort equipped gear during idle select/discard; primary fixed; hide impossible directions and irrelevant actions. Resolution leaves stable empty action space. Portrait bottom actions; landscape side stack.

## Enemy action motion (Q320–321, Q325–326, Q328; AV-004)
![Enemy motions](enemy-actions.svg)

Static rest/anticipation/impact frames; return to rest afterwards. Kitchen swing, Leaky splash, Faulty glitch/discharge, Drawer slam/thrust. Missing profiles use local shake; frozen/skipped/dead enemies do not attack. Names, bars and target outline remain still. See registers 24–27.

## Card launch and gear feedback (Q322–323; AV-005/006, RAID-UI-23)
![Card and gear choreography](card-gear-choreography.svg)

Ordinary shrink/launch; exceptional showcase before launch. Reserve slots until all actual card and gear events finish, then close gaps once. Each eligible active Arrh9 instance shows its actual multiplier; final whole-number damage is a single hit. Exact timing and other gear personalities remain tuning proposals.

## Incoming and defensive feedback (Q319; AV-003)
![Defensive feedback](defensive-feedback.svg)

Severity-specific edge pulse, impact, count-up and actual mitigation label. Intangible and Dodge frames are future visual references only, not new implemented mechanics. Audio is not represented in SVG.

## Collectible inspection (Q324; HOME-UI-10)
![Collectible inspection](collectible-inspection.svg)

Individual discovered card tilt, shine, parallax and elastic return. Grid stays static. High-upgrade Ice snowfall is approved cosmetic direction but milestone threshold and upgrade runtime pending. No maximum upgrade level implied.

## Status categories and enemy indicators (Q324, Q338–339; RAID-UI-24)
![Status categories](status-categories.svg)

Status is the umbrella; elemental debuffs, reaction statuses and special statuses distinct. Burn and Frozen use actual resolved state and local avatar treatment. Future special statuses and environmental ideas not implemented. See 28–31.

## Maintenance gate
For every accepted UI or presentation change, update the affected static reference and this index (or explicitly record why no new reference is required). Review against owning specifications before implementation/merge. Static concepts are not device screenshots or motion/audio acceptance evidence.

## Post-v0.3.3 device feedback (Q340–343)
![Landscape header and action sizing proposal](landscape-header-v034.svg)
Equal action dimensions, equipment left of HP, freed arena, same card detail renderer from raid drawer and Encyclopaedia. Arrh9 stronger electrical feedback storyboard below is a proposal pending Q343; existing exact mechanics unchanged.
![Arrh9 electrical attribution proposal](arrh9-feedback-v034.svg)

## Revised Q341 / accepted Q343
![Right-side equipment header proposal](landscape-header-right-v034.svg)
Earlier left-of-HP header is superseded as a proposal. Right-side placement preferred for equipment arrangement; Q344 overflow/sorting details pending. Q343 D hybrid accepted, B sequential for actual chains, applies to all equipment; Arrh9 storyboard is one example, not the entire scope. Individual effect styles remain tuning proposals.

## Q343–345 simplified feedback and compact HUD
![Compact landscape header](landscape-header-right-v034.svg)
Supersedes earlier segmented-wave and bespoke gear effect proposals: exact wave text only, subtle breathing light (static illustration; no dimming to unreadability), gear right of HP with horizontal scroll/contextual arrows. Shared gear glow/pop and actual contribution label; sequential only for actual chains. Item-specific effects remain future ideas. Portrait wave bar also proposed to be replaced with text; portrait equipment placement unchanged.

## Q346 approved attack choreography
![Attack impact storyboard](attack-impact-v034.svg)
Anticipation, amplification, hitstop/recoil, resolved aftermath; illustration only, actual event order authoritative. Severity-dependent timing and sound pending. Visuals must stand alone when muted.

## Q347 rhythm / Q348 damage typography
![Damage typography proposal](damage-typography-v034.svg)
Q347 approved hybrid acceleration and reset on chain break/target change; instant bypass. Q348 illustrative styles pending approval; execute distinct from ordinary lethal hit, critical bold, Burn compact.

## Q348–350 approved feedback identities
[Damage typography](damage-typography-v034.svg) approved, with stronger dynamic Bonk-style critical impact and individual reaction identities.
![Reaction identities](reaction-identities-v034.svg)
Thermal Shock revised to warm glow then icy fracture; static symbolic reference, not motion/audio proof. Non-damaging reactions show status changes, not damage.

## Q351 defeat feedback
![Defeat typography and slash](defeat-v034.svg)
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
![Compact impact cluster and wave arrival](impact-cluster-v034.svg)
Close local lanes preserve same-card identity; adaptive positioning and faster older fade prevent congestion. Defeat and wave arrival get visual priority, with actual event causality preserved. Static example, not runtime validation.

## Q361–362 victory and discovery
![Victory summary and new equipment reveal](victory-discovery-v034.svg)
Aggregate stats in victory only; first-time actually acquired gear special reveal within existing reward presentation, duplicates normal. Static values/layout illustrative. No new reward mechanics.

## Q363 adaptive playback budget
Existing attack/impact and cluster storyboards remain applicable; this timing-only change adds adaptive compression scaled by existing animation speed, with instant bypass. No new static SVG needed; actual timing requires runtime playtest.

## Q364 icon-only combo activation
![Combo activation icons](combo-icons-v034.svg)
Brief icon pop and card glow, no execution text banner. Both actual qualifying categories shown independently; proposed glyphs subject to consistent iconography. Selection retains full combo information. Static concept only.

## Q365–366 status transformation and persistent intensity
![Status icon transformation and capped intensity](status-intensity-v034.svg)
Ordinary application icon/count only; reactions brighten consumed icons and transform into actual status or instant reaction effect. Persistent intensity uses bounded stages; illustrative visuals, not balance thresholds.

## Q367–369 clean layers and edge priority
![Clean status layers and edge priority](clean-status-layers-v034.svg)
Bounded local enemy effects must not obscure artwork or indicators. Player icons remain readable; significant temporary edge effects override persistent baseline and restore latest state. Static concept only.

## Q370 optional haptics
Significant combat impacts plus very faint heartbeat at extremely low HP. Existing visual references unchanged; haptics cannot be validated by static SVG and require real device testing.

## Q371–373 implementation authorization
Existing attack, status, header, combo and reward storyboards cover visual intent; adaptive quality and skip are interaction/timing changes not demonstrated by static art. Owner authorizes implementation; screenshots and device acceptance remain separate.

## PR20 fidelity correction
Existing approved reaction-identities, damage-typography, impact-cluster and attack-impact SVGs remain the target, not revised to match deficient runtime. See [acceptance audit](../32-feedback-acceptance-audit.md). Actual screenshots and device comparison outstanding.
