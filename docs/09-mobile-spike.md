# Mobile browser feasibility spike
ID: SPIKE-001 | Revision 0.2 | Approved for experimentation only | 2026-12-30

## Scope
A single playable test raid with finite cards, matching-rank combos, ordered attacks, one enemy, persistent burn and shock, basic enemy retaliation, passing, retention, fixed emergency attack, current gear counter, deterministic shuffled deck and restart. Include save/load and large-number probes. Prototype coefficients and fixture contents are not production balance. Other elements/reactions, waves, shops, player freeze, gear evolution and full campaign are deliberately deferred to M2 or later.

## Deployment
Public static GitHub Pages at https://hwchen99.github.io/VibeCodeCardGame/ (deployment and access reported by owner). Repository Settings > Pages > Build and deployment > Source: GitHub Actions. Workflow builds on main and publishes artifact; PR builds test only. No backend. Relative URLs work under repository subpath. No secrets or user data uploaded. Saves local to browser origin; clearing site data removes them.

## Acceptance
- Native Rust unit tests pass; build wasm32 and load actual WASM in browser.
- Seeded native/WASM fixture outputs match; save/load reproduces state and next action.
- Extreme exact integer multiplication displays scientific notation without overflow.
- Mobile Safari and Android Chrome manual smoke: tap-select up to five, undo, attack, retain up to five, pass, restart, load, fast/instant; no page horizontal overflow at 360 CSS px. Desktop smoke too.
- Record device/browser, build SHA, results and defects. No stack approval until owner accepts evidence.
- No production performance claim or full combat conformance from this limited spike.

## Evidence — 2026-12-30
CI run 52725484647: checkout, native Rust unit tests, WASM and TypeScript builds, native/WASM replay comparison passed (PR head 6dc0b8e6e3e8b0360af6629dabf277e6c3ea036f9fa1272f1a763c16848c2ff3). Owner subsequently reported Pages deployment and successful mobile play; exact deployed SHA, device/browser and viewport not supplied.

| Check | Result |
|---|---|
| Load, fit on screen, tap select/deselect | Owner pass |
| Responsiveness | Owner reports immediate response, no noticeable delay |
| Save/load/restart | Owner pass; refresh persistence not separately verified |
| Enemy and player HP change during combat | Owner observed |
| Matching rank multiplier correctness | Not verified by owner; explicit numeric fixtures needed |
| Fast vs instant | Owner reports virtually indistinguishable response; clarify preference; current fast mode is only a short delay, not event animation |
| Retention/pass, victory/defeat, other browser/device matrix | Not explicitly verified |

Disposition: promising feasibility evidence; production stack approval pending owner decision. Next: explicit combo/damage fixtures and event playback, further mobile testing. Do not claim full combat conformance.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged on 2027-01-02. [Recording correction register](35-recording-corrections.md) owns v036 evidence: Q377–380 and single-tap Pass into discard (End Round confirms), superseding Q376. Prior notes remain historical; v037 approved design is in [36](36-art-collectibles-laboratory.md). No new mechanics or production engine approval.

## Relationship to v037
This historical feasibility spike remains separate from the planned shared Combat Laboratory; its small fixture scope and device results do not establish laboratory or production engine acceptance. The v037 standalone laboratory requires separate offline/mobile and actual-device verification under T77; see [36](36-art-collectibles-laboratory.md).
