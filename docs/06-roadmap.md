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

Next: Q121–130 accepted; M1 mobile-first feasibility spike approved for testing only. See docs/09-mobile-spike.md. Remaining production balance and stack approval pending.

M2 next gate: post-v0.3 presentation refinement and localization infrastructure (FR-059–064/T40–45), after documentation review and explicit owner authorization. Critical-HP breathing BGM belongs to future music work. Actual-device acceptance, full production discovery/shop/campaign and engine approval remain separate gates.

## Current M2 gate (supersedes historical next-task entries)
PR20 corrective feedback fidelity and scoped combat module migration: see 32 and 33. Complete Q340–373 acceptance before M3, including actual device review. Future full-game engines/systems are not implementation scope; production stack approval still pending.


## Current baseline: v0.3.6 / PR22
Current approved changes and outstanding acceptance are centralized in [v0.3.6 correction register](35-recording-corrections.md). Historical sections preserve prior evidence and are not current requirements. Q377–380 and revised two-step Pass supersede earlier balance/confirmation descriptions; no new conversion gear or upgrade engine authorized.
