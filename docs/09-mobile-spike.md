# Mobile browser feasibility spike
ID: SPIKE-001 | Revision 0.1 | Approved for experimentation only | 2026-12-30

## Scope
A single playable test raid with finite cards, matching-rank combos, ordered attacks, one enemy, persistent burn and shock, basic enemy retaliation, passing, retention, fixed emergency attack, current gear counter, deterministic shuffled deck and restart. Include save/load and large-number probes. Prototype coefficients and fixture contents are not production balance. Other elements/reactions, waves, shops, player freeze, gear evolution and full campaign are deliberately deferred to M2 or later.

## Deployment
Public static GitHub Pages at https://hwchen99.github.io/VibeCodeCardGame/ (target, not confirmed live). Repository Settings > Pages > Build and deployment > Source: GitHub Actions. Workflow builds on main and publishes artifact; PR builds test only. No backend. Relative URLs work under repository subpath. No secrets or user data uploaded. Saves local to browser origin; clearing site data removes them.

## Acceptance
- Native Rust unit tests pass; build wasm32 and load actual WASM in browser.
- Seeded native/WASM fixture outputs match; save/load reproduces state and next action.
- Extreme exact integer multiplication displays scientific notation without overflow.
- Mobile Safari and Android Chrome manual smoke: tap-select up to five, undo, attack, retain up to five, pass, restart, load, fast/instant; no page horizontal overflow at 360 CSS px. Desktop smoke too.
- Record device/browser, build SHA, results and defects. No stack approval until owner accepts evidence.
- No production performance claim or full combat conformance from this limited spike.
