# Changelog
## Unreleased
- Design v0.10: Q121–130, mobile-first public feasibility build authorization, combo indicators and final edge-case direction.
- Design v0.9: Q99–120 combat mathematics direction, six reactions, targeting, fallback, overflow and Rust/WASM feasibility-only authorization.
- Design v0.8: record Q82–98, update requirements and verification traceability, and narrow remaining combat blockers.
- Documentation baseline for design v0.7: charter, GDD, requirements, architecture proposal, tests, roadmap, risks and decisions.
- Agent instructions, governance and contribution process.
- At that historical design baseline, no game implementation or release yet.

## Unreleased — experimental Combat Alpha (PR #9)
- Separate TypeScript BigInt combat sandbox, original CSS/SVG, pre-raid configuration and audio.
- Four elements/six reactions, equipment registry and economy fixtures; undefined effects remain pending.
- Automated deterministic test suite, offline HTML artifact and Chromium mobile-width smoke workflow.
- Production engine, actual-device validation and full campaign remain pending. See alpha/README.md for provisional parameters and limitations.

## Unreleased: Combat Alpha v0.3 (PR #14 merged)
- Compact experimental black/outline raid and safehouse, orientation options, deck editor, preliminary discovery, Chapter/area/wave HUD, initial string resources.
- Final PR CI passed; owner supplied mobile layout feedback. No complete production or APK acceptance.

## Planned: post-v0.3 refinement (PR #15 documentation only)
- Q286–290, compact header, settings relocation, hand anchor, outgoing/incoming HP playback, danger/Burn warnings, localization migration scope. No runtime changes yet.

## Experimental Combat Alpha v0.3.1 (implementation branch)
- Compact raid HUD, single-step drawer with shared persisted settings, icon-led headerless safehouse, scroll anchor, exact HP/status event metadata, damage feedback and status inspection. Expanded English resources; migration incomplete. No deliberate balance or reward change. Verification pending.


## Unreleased experimental v0.3.2
Q292–304: orientation corrections, card animations, healing/electric/stepped damage/defensive feedback, whole-number damage preserved (Q305), Ugly Necklace and round-based Rusty/Broken Pipe. Plumber Zombie concept. Implementation and acceptance pending.

## Unreleased equipment addition
Q306–316: independent Meatball Hammer, Slaughter Hammer → Legendary Hammer, Walkie Talkie Physical area damage/execution. Experimental numbers 11 cards/15 base damage.

## Planned experimental v0.3.3 (documentation only)
Q317–319: gear sorting in select/retain, phase-sensitive controls, stronger incoming and distinct defensive feedback; enemy HP alignment and duplicate target outline defects. FR-072–075/T54–57. No runtime changes or release claim.

Documentation-only: Q320–325 enemy attack fallback and Kitchen/Leaky profiles, card motion, gear activation, collectible physics, status fixes; split enemy records into shared/Normal/Elite/Boss documents (24–27).

Q328–339: Drawer boss motion and Drawer Pen concept; Status umbrella split into 28–31, category-specific cleansing eligibility. No new status mechanics or confirmed Drawer Pen trigger.

Documentation follow-up: reconcile v0.3.3 visual concept gallery after merged PR18; add six storyboards and correct portrait/landscape layouts; no runtime changes.

## Unreleased PR #20 corrective architecture
Rename experimental engine to combat-engine and group combat, shared, and feedback modules under alpha; migrate build/test imports, npm commands, document ownership map and CODEOWNERS. Corrective visual acceptance still open; no production engine decision, game balance or save schema change. Latest migration CI pending.

## Unreleased v0.3.5 corrective branch
Owner device feedback after merged PR20: restore shake, Katana execution, reaction icons, stronger connected gear activation, no redundant yellow selected-card outline, vibration diagnostic (Firefox/Chrome no physical vibration reported), terminal defeat presentation. Q374–376: raised-only selection and two-tap Pass with selected cards carried into discard. Documentation and visual trace 34; implementation partial, tests/device acceptance outstanding. No new balance or save rules.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged on 2027-01-02. [Recording correction register](docs/35-recording-corrections.md) owns v036 evidence: Q377–380 and single-tap Pass into discard (End Round confirms), superseding Q376. Prior notes remain historical; v037 approved design is in [36](docs/36-art-collectibles-laboratory.md). No new mechanics or production engine approval.

## Planned — v0.3.7 art direction and laboratory (documentation only)
- Q382–401: shared outline art, premium/static collectible hierarchy, fixed ground reticle, six layered reaction artworks, zombie idle motion, real-engine Combat Laboratory and shared Artwork Laboratory.
- FR-094–095/T76–77; isolated fixtures, deterministic replay, stepped playback, actual instrumentation, lab-only tuning/RNG and diagnostic exports.
- Repository-wide documentation and gallery-reference reconciliation; see [audit](docs/37-v037-documentation-audit.md) and [design](docs/36-art-collectibles-laboratory.md). No runtime implementation, v037 test execution, release or device acceptance claimed.

## Unreleased v0.3.7 implementation checkpoint
Added original outline art, four enemy variants, six layered reactions, ground marker, inspection/idle treatment, isolated engine fixtures, standalone lab build entry and initial replay/inspector/export/artwork workspace. Added partial T76–77 assertions and CI wiring. Full tuning, controlled RNG, step granularity, artwork hierarchy and acceptance incomplete. No release or verified test pass.

## PR24 CI correction and laboratory expansion
At prior head `0b427b9c` Combat Alpha run 53268961122 passed build, all six Node test suites and syntax checks; browser smoke failed at line 45 because Overload now contains three paths rather than one. Mobile WASM run 53268961120 passed. Correction asserts three independently animated layers and original outer duration. Added actual-command scoped controlled RNG, actor form, presentation stage gates, replay/autoplay, four inspector views, lab-only tuning/profile controls and corresponding Node tests. New head CI is not yet verified; previous passes do not transfer. Final SVG reconciliation, complete documentation review and device acceptance remain open.
