# Combat resolution and elements
ID: COMBAT-SPEC-001 | Revision 0.1 | 2026-12-30 | Owner-confirmed direction; unresolved values TBD; implementation pending.

## Status taxonomy
Status is the umbrella category; authoritative definitions in [28](28-status-system.md), [29 elemental debuffs](29-elemental-debuffs.md), [30 reaction statuses](30-reaction-statuses.md), [31 special statuses](31-special-statuses.md). Preserve existing elemental stack/reaction mechanics and safeguards. Apply elemental debuffs and resolve reactions before direct card damage; reaction kill consumes current card and skips remaining direct damage; next queued card retargets. Burn ticks before affected target acts. No new mechanics from classification.

## Resolution boundaries
Precommit ordered sequence and targets; full sequence bonuses apply to executed cards. See [cards](16-cards-and-deck.md) for deck, fallback and sequence rules, [gear](15-gear.md) for equipment order, [game flow](18-game-flow.md) for waves and boss rules. Coefficients, rounding, exact trigger phases and safety budgets remain TBD. No ordinary outgoing multiplier cap; incoming amplification safeguards and selected boss overrides. Use structured events, deterministic RNG and exact integer arithmetic; production implementation pending.

## Confirmed decisions and implementation notes
See linked specifications and decision register for source decisions.

## Whole-number combat and flat modifiers (Q301,305)
Keep existing exact BigInt whole units for HP, damage, healing, attack, flat mitigation and combat event quantities. Display same values (optional scientific notation). No scaling, no decimal residues, no v2 migration; keep v1 saves. Percentage stages truncate toward zero as before; minimum ordinary landed damage 1; explicit avoidance zero. Necklace +10 outgoing / +3 incoming direct damage and pipe bonus after multipliers before mitigation. Currency and counters unchanged. Q305 supersedes fixed-point Q303.


## Implementation navigation (PR20)
Combat ownership, current code paths, related visual references and verification are indexed in [source ownership](33-source-ownership.md). Current feedback acceptance is tracked in [audit](32-feedback-acceptance-audit.md); existing gameplay rules and content approvals are unchanged.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged 2027-01-02. See [35](35-recording-corrections.md): Q377–380, single-tap Pass into discard (End Round confirms), superseding Q376. The v037 approved design is in [36](36-art-collectibles-laboratory.md); no new mechanics or production engine approval.

## v037 real-engine laboratory boundary
Q391–401 use actual combat commands and structured events, validated per-actor statuses and lab-only controlled RNG through actual eligibility, exact arithmetic and event order. Playback stepping, inspection and presentation tuning never apply damage, duplicate events or consume additional RNG. No mock events or live state mutation. See [36](36-art-collectibles-laboratory.md), FR-095/T77.
