# UI concept references
Design-only, 2026-12-30. Original SVG wireframes reconstructed from chat layout concepts; not exact exports of ChatGPT interactive widgets. Values and exact dimensions illustrative. Authoritative requirements: [UI specification](../17-layout-and-ui.md), [cards](../16-cards-and-deck.md), [audio/feedback](../10-audio-presentation.md). Static design references only; v0.3 shipped, next raid refinement pending authorization.

## Raid portrait (post-v0.3)
Compact Chapter / Round / area line, wave bar beneath; HP upper right, Settings in drawer; equipment bottom-middle above hand; exact HP in enemy bar.
![Raid portrait](raid-portrait.svg)

## Raid landscape (post-v0.3)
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

SVGs render as static images in Markdown. The earlier tab-based deck concept is superseded by the two-section editor. Standalone interactive HTML prototypes remain pending; no game code changes.

## Revised resolved-hit sequence
![Hit sequence](hit-sequence.svg)

The growing numeral and contrasting lost-HP trail are illustrated as static frames, not running animations. Trail, timing and exact scale are proposals. Hand scroll position must be retained during selection; see RAID-UI-13.

## Incoming player feedback (Q286–289)
![Player feedback](player-feedback.svg)

Static frames illustrate the intended state cues, not actual motion or audio.

## Raid drawer (Q290)
![Raid drawer](raid-drawer.svg)

Single-step drawer: top tabs, selected cards/log/options below. Two alternative tab states illustrated, not simultaneous panels. No nested menu or additional Back step.

## Debuff icon inspection (RAID-UI-18)
![Status icons](status-icons.svg)

Icon mappings are proposals. Stack counts are actual values; long press, hover or accessible equivalent reveals exact localized name.
