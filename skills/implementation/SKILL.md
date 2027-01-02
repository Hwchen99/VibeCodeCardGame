---
name: implementation
description: Implement approved Zombie Heist mechanics in milestone order with deterministic simulation, traceable requirements, tests and platform checks.
---
# Implementation workflow
1. Read AGENTS.md, roadmap, architecture, M2 plan, owning specs, item registers 14/15, shared equipment mechanics 21, catalogue and decision register. Confirm approved milestone, engine and rules; do not silently resolve TBDs. Use design-change or content-intake for unresolved consequential questions.
2. Trace each change to requirement and test IDs, define acceptance and save compatibility. Keep simulation, data, presentation and persistence separate. Use stable IDs, seeded independent RNG, exact large-number arithmetic, structured events and bounded triggers. No presentation-driven game state.
3. Implement smallest coherent increment, with deterministic tests covering normal cases, boundary values, invalid commands, save/reload, counter reset, duplicates, boss overrides and event order as applicable. Keep UI mobile-first; preserve approved speed, audio and accessibility controls.
4. Run relevant local/CI checks, distinguish actual results from unrun checks, diagnose failures without disabling tests. For browser or Android changes verify relevant builds and device smoke evidence; build success is not device acceptance.
5. Update owning docs, requirements, test evidence and changelog; use feature branch and PR, never overwrite unrelated work. Report files, test results, risks and next owner action. Do not merge without owner approval.

## Language and localization gate
Read docs/22-localization.md for every UI/content increment. Review touched player-facing terms, description accuracy, dynamic parameters, stable keys/placeholders, layout at supported viewports and accessibility. Record coverage and untranslated/migration gaps. Resource format is not mandated; do not rewrite functioning resource infrastructure solely for format preference. No claim of localization or player comprehension testing without evidence.

## Current modular ownership and visual trace
Read docs/33-source-ownership.md for scoped module ownership; reconcile all affected specs, subsystem gallery links, imports, tests, build scripts and CODEOWNERS.

## CI queue discipline
Finish and review the branch before creating a PR; multiple logical commits are allowed. For corrections on an open PR, stage fixes from the exact head and fast-forward it once, without force or unrelated changes. Do not manually dispatch duplicate workflows.
