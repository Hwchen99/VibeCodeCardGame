# Roadmap and risk register
ID PLN-001 | Revision 0.5 | Proposed | 2026-12-30
No dates or budget committed. Dependency-ordered gates.

| Milestone | Deliverable | Exit |
|---|---|---|
| M0 | Design baseline and combat contract | Owner approval |
| M1 | Engine/export, RNG, large-number and save spikes | Browser/native feasibility; engine ADR |
| M2 | Finite deck, combos, elements, one enemy and simple gear | Prototype gate; fun demonstrated |
| M3 | One Chapter, safehouse, shop, rewards, boss, saves | Vertical slice gate |
| M4 | Eight Chapters, content, modes, endless | Full run playable |
| M5 | Polish, balance, packaging and accessibility | Release gate |

| Risk | Likelihood/impact | Mitigation |
|---|---|---|
| R01 Large-number overflow | High/high | Numeric spike and tests |
| R02 Recursive trigger hangs | High/high | Bounded event processing |
| R03 Finite deck too weak or fallback dominates | Medium/high | Seeded balance, fallback policy |
| R04 Permanent debuff/stalemate | High/high | Anti-lock, boss counters, stalemate policy |
| R05 Reload reward duplication/reroll | High/high | Snapshot integrity, isolated RNG |
| R06 Browser storage/export | Medium/high | Early export and storage spike |
| R07 Content scope explosion | High/high | Reusable definitions, vertical slice |
| R08 Slot shrink invalid state | Medium/high | Capacity/overflow contract |
| R09 Unlicensed code/assets | Medium/high | Owner selects license; provenance |
| R10 Hidden intent unfairness | Medium/medium | Playtest feedback and safeguards |

Historical next task: Q121–130 accepted; M1 mobile-first feasibility spike approved for testing only. See docs/09-mobile-spike.md. Remaining production balance and stack approval pending.

Historical M2 gate: post-v0.3 presentation refinement and localization infrastructure (FR-059–064/T40–45), after documentation review and explicit owner authorization. Critical-HP breathing BGM belongs to future music work. Actual-device acceptance, full production discovery/shop/campaign and engine approval remain separate gates.

## Historical M2 corrective gate (PR20; acceptance obligations retained)
PR20 corrective feedback fidelity and scoped combat module migration: see 32 and 33. Complete Q340–373 acceptance before M3, including actual device review. Future full-game engines/systems are not implementation scope; production stack approval still pending.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged on 2027-01-02. [Recording correction register](35-recording-corrections.md) owns v036 evidence: Q377–380 and single-tap Pass into discard (End Round confirms), superseding Q376. Prior notes remain historical; v037 approved design is in [36](36-art-collectibles-laboratory.md). No new mechanics or production engine approval.

## Current M2 increment — v0.3.7
Approved design Q382–401 / FR-094–095 / T76–77. On explicit implementation authorization: establish shared art/renderer and ground reticle; build isolated real-engine laboratory and actual event/playback controls; add tuning, profiles, diagnostics and artwork workspace; reconcile all gallery references and run regression/device gates. Stage the complete feature branch before PR. M3 remains gated by M2 acceptance, not by more speculative grilling. Q381, exact premium milestone/palette, production engine/Android device acceptance and future progression remain deferred; tuning choices may be reviewed in the lab. See [pre-cook review](23-pre-cook-review.md) and [audit](37-v037-documentation-audit.md).

## v037 implementation checkpoint
PR23 merged; cooking authorized. Initial art and lab integration and regression wiring present; see [38](38-v037-implementation-status.md). Full scope and verification remain before PR.
