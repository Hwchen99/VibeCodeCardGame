# VibeCodeCardGame

**Working title:** Zombie Heist | **Status:** Pre-production | **Design baseline:** v0.10 | **Documentation revision:** 0.8 (2027-01-02)

A single-player finite-deck combat roguelike with ordered attack sequences, elemental reactions, absurd household equipment, zombie raids and safehouse e-shopping. Eight Chapters form the standard run; endless play follows victory. Target: browser and cross-platform native builds from a shared codebase. Experimental browser and Android builds exist; production engine approval is pending.

## Start here

| Document | Purpose |
|---|---|
| [AGENTS.md](AGENTS.md) | Instructions for future coding agents |
| [Project charter](docs/01-project-charter.md) | Scope, goals and constraints |
| [Game design](docs/02-game-design.md) | Gameplay baseline |
| [Requirements](docs/03-requirements.md) | Traceable functional and quality requirements |
| [Architecture](docs/04-architecture.md) | Proposed system design |
| [Test plan](docs/05-test-plan.md) | Verification and acceptance |
| [Roadmap](docs/06-roadmap.md) | Delivery milestones and risks |
| [Decision register](docs/07-decisions.md) | Accepted decisions and open questions |
| [Governance](docs/08-governance.md) | Standards-informed document control |
| [Contributing](CONTRIBUTING.md) | Development workflow |
| [Changelog](CHANGELOG.md) | Change history |
| [v037 design](docs/36-art-collectibles-laboratory.md) | Authoritative art, collectible and laboratory design |
| [Repository-wide documentation audit](docs/37-v037-documentation-audit.md) | Complete Markdown inventory, current baseline and remaining verification |

Current runtime: v0.3.6 / merged PR22. Next proposed implementation: approved v0.3.7 art and laboratory design (Q382–401), awaiting explicit owner authorization. Android device feasibility and production engine approval remain pending. No release, license, budget or schedule is committed. This baseline is not an ISO certification claim.

## Gameplay specifications

| Document | Scope |
|---|---|
| [Weapons](docs/14-weapons.md) | Individual weapon records, effects, prices and logic |
| [Gear](docs/15-gear.md) | Individual gear records, effects, prices and logic |
| [Shared equipment mechanics](docs/21-equipment-mechanics.md) | General weapon and gear rules, slots and triggers |
| [Cards and deck](docs/16-cards-and-deck.md) | Cards, combos and deck management |
| [Layout and UI](docs/17-layout-and-ui.md) | Interface, counters and presentation |
| [Game flow](docs/18-game-flow.md) | Encounters, progression and saves |
| [Shared enemy mechanics](docs/24-enemy-mechanics.md) | Enemy record conventions and unclassified concepts |
| [Normal zombies](docs/25-normal-zombies.md) | Normal archetypes and action profiles |
| [Elite zombies](docs/26-elite-zombies.md) | Elite archetypes and abilities |
| [Boss zombies](docs/27-boss-zombies.md) | Boss archetypes and abilities |
| [Economy](docs/19-economy.md) | Currency, shop, crates and upgrades |
| [Combat](docs/20-combat.md) | Elements and resolution |
| [Status system](docs/28-status-system.md) | Status taxonomy and shared rules |
| [Elemental debuffs](docs/29-elemental-debuffs.md) | Four stackable elemental conditions |
| [Reaction statuses](docs/30-reaction-statuses.md) | Derived conditions and reactions |
| [Special statuses](docs/31-special-statuses.md) | Future individually defined conditions |
| [Audio](docs/10-audio-presentation.md) | Music, sound and combat feedback |
| [Localization](docs/22-localization.md) | Language and content writing standard |
| [UI concepts](docs/ui-concepts/README.md) | Static layout and feedback references |
| [Pre-cook review](docs/23-pre-cook-review.md) | Next implementation scope and remaining gates |
| [Content catalogue](docs/13-content-catalogue.md) | Master content index and other concepts |
| [M2 implementation plan](docs/12-combat-implementation-plan.md) | Development sequence and Android gate |

## Experimental builds
- [Original raid](https://hwchen99.github.io/VibeCodeCardGame/)
- [Engine and sound lab](https://hwchen99.github.io/VibeCodeCardGame/compare.html) (available after successful deployment of SPIKE-002).
- [Comparison scope and acceptance](docs/11-engine-comparison.md)

- Combat Alpha: after merge/deploy, /alpha/ (separate experimental build). Before merge, use the Combat Alpha CI artifact or run `node alpha/build.mjs` and open `alpha/dist/combat-alpha-offline.html`. See [alpha notes](alpha/README.md).

## Current development scope
The combat engine entry point is `alpha/combat/combat-engine.ts`, not a whole-game engine. See [source ownership map](docs/33-source-ownership.md) and [open acceptance audit](docs/32-feedback-acceptance-audit.md). Future progression, inventory, economy, world and generation implementations are not authorized by this refactor. Code ownership is declared in [.github/CODEOWNERS](.github/CODEOWNERS).

## Current runtime and approved design
PR20, PR21 and PR22 are merged; PR22 final Combat Alpha and Mobile WASM checks succeeded (see [recording correction register](docs/35-recording-corrections.md)). Device acceptance remains pending. v036 single-tap Pass enters editable discard selection; End Round confirms, superseding the earlier Q376 extra confirmation. Q377–380 Physical balance is retained; Q381 deferred.

Q382–401 define the approved v037 art, shared collectible renderer and actual-engine Combat Laboratory/Artwork Laboratory. Ground reticle, adaptive outline art, premium treatment, zombie idle motion, isolated laboratory fixtures, deterministic replay/stepping, inspector, tuning profiles and diagnostics are design requirements, not implemented runtime features. Q402 remains unused; no mandatory grilling remains. See [pre-cook gate](docs/23-pre-cook-review.md), [design](docs/36-art-collectibles-laboratory.md), [test plan](docs/05-test-plan.md) and [full documentation audit](docs/37-v037-documentation-audit.md). Implementation requires explicit authorization; prepare a complete branch before opening a PR. No new gameplay, engine or save-schema approval.

## v037 feature-branch checkpoint
PR23 documentation is merged. The authorized implementation branch contains initial artwork and laboratory integration, not a completed release. See [implementation status](docs/38-v037-implementation-status.md). Main runtime remains v036 until implementation merges.
