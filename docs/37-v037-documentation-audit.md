# v0.3.7 repository-wide documentation audit

ID DOC-AUDIT-037 | 2027-01-02 | Documentation reconciliation only

## Baseline and authorization

Reviewed the exact design branch `docs/v037-art-laboratory`, starting head `b04034b1d24b3b139ca7d2a6814a38bf99d8acd81d73a0a83a29741f8b907678`. PR22 was verified merged on 2027-01-02; final PR head `943d23f10b76059b6db2f130081385acfc56b423deea2d067638b3a3f4b3fe56`; Combat Alpha 53243756347 and Mobile WASM 53243756273 completed successfully. Those are v036 historical runtime checks, not v037 acceptance. Current Pass: single tap into editable discard selection, End Round confirms; Q376 extra confirmation superseded. Q382–401 accepted; Q381 deferred; Q402 unused, no mandatory remaining grilling. The owner requested documentation reconciliation only. No v037 runtime implementation, merge, deployment or new gameplay/production-engine approval.

## Authoritative navigation

[Design and boundaries](36-art-collectibles-laboratory.md) · [Decision register](07-decisions.md) · [Requirements](03-requirements.md) · [Test plan](05-test-plan.md) · [Architecture](04-architecture.md) · [M2 sequence](12-combat-implementation-plan.md) · [Pre-cook gate](23-pre-cook-review.md) · [Source ownership](33-source-ownership.md) · [Gallery](ui-concepts/README.md). FR-094–095 / T76–77 are the v037 trace; previous feedback and actual-device gates remain open.

## Markdown inventory and disposition

All 47 pre-existing tracked Markdown files in the untruncated recursive tree were inspected for v037 impact and updated. This audit adds a 48th Markdown file. Historical design decisions and exact CI evidence are retained; current summaries and cross-references are reconciled. The following is the complete starting Markdown inventory, not a selected subset.

| Path | Disposition |
|---|---|
| `.github/pull_request_template.md` | Reviewed and updated |
| `AGENTS.md` | Reviewed and updated |
| `CHANGELOG.md` | Reviewed and updated |
| `CONTRIBUTING.md` | Reviewed and updated |
| `README.md` | Reviewed and updated |
| `alpha/README.md` | Reviewed and updated |
| `docs/01-project-charter.md` | Reviewed and updated |
| `docs/02-game-design.md` | Reviewed and updated |
| `docs/03-requirements.md` | Reviewed and updated |
| `docs/04-architecture.md` | Reviewed and updated |
| `docs/05-test-plan.md` | Reviewed and updated |
| `docs/06-roadmap.md` | Reviewed and updated |
| `docs/07-decisions.md` | Reviewed and updated |
| `docs/08-governance.md` | Reviewed and updated |
| `docs/09-mobile-spike.md` | Reviewed and updated |
| `docs/10-audio-presentation.md` | Reviewed and updated |
| `docs/11-engine-comparison.md` | Reviewed and updated |
| `docs/12-combat-implementation-plan.md` | Reviewed and updated |
| `docs/13-content-catalogue.md` | Reviewed and updated |
| `docs/14-weapons.md` | Reviewed and updated |
| `docs/15-gear.md` | Reviewed and updated |
| `docs/16-cards-and-deck.md` | Reviewed and updated |
| `docs/17-layout-and-ui.md` | Reviewed and updated |
| `docs/18-game-flow.md` | Reviewed and updated |
| `docs/19-economy.md` | Reviewed and updated |
| `docs/20-combat.md` | Reviewed and updated |
| `docs/21-equipment-mechanics.md` | Reviewed and updated |
| `docs/22-localization.md` | Reviewed and updated |
| `docs/23-pre-cook-review.md` | Reviewed and updated |
| `docs/24-enemy-mechanics.md` | Reviewed and updated |
| `docs/25-normal-zombies.md` | Reviewed and updated |
| `docs/26-elite-zombies.md` | Reviewed and updated |
| `docs/27-boss-zombies.md` | Reviewed and updated |
| `docs/28-status-system.md` | Reviewed and updated |
| `docs/29-elemental-debuffs.md` | Reviewed and updated |
| `docs/30-reaction-statuses.md` | Reviewed and updated |
| `docs/31-special-statuses.md` | Reviewed and updated |
| `docs/32-feedback-acceptance-audit.md` | Reviewed and updated |
| `docs/33-source-ownership.md` | Reviewed and updated |
| `docs/34-playtest-corrections.md` | Reviewed and updated |
| `docs/35-recording-corrections.md` | Reviewed and updated |
| `docs/36-art-collectibles-laboratory.md` | Reviewed and updated |
| `docs/ui-concepts/README.md` | Reviewed and updated |
| `skills/README.md` | Reviewed and updated |
| `skills/content-intake/SKILL.md` | Reviewed and updated |
| `skills/design-change/SKILL.md` | Reviewed and updated |
| `skills/implementation/SKILL.md` | Reviewed and updated |

## Gallery disposition

Retain existing gallery SVGs as historical layout/choreography references or current v037 concepts as appropriate. Earlier generic/filled collectible artwork and head/enclosing reticles are superseded; ordinary idle motion and Q376 extra Pass concepts are not current. New ground-reticle and shared-collectible SVG concepts clarify the current cross-cutting rules. The gallery index records category disposition. Actual production-quality art redraw, complete per-asset visual reconciliation and motion/device acceptance remain implementation work; this is not a claim that every old SVG has been redrawn.

## Verification

- Staged tree compared against starting tree: all 47 existing Markdown blobs changed; two concept SVGs added; no other changed files and no removals. This audit adds one Markdown file (50 total changed files).
- Checked 616 relative inline Markdown link occurrences across all 47 existing Markdown files against the staged paths, including the planned audit path: zero missing targets. This checks file/directory existence, not anchor IDs, reference-style links or external URLs.
- All 43 gallery SVG files are referenced in the gallery index. No claim of rendered visual inspection or production asset acceptance.
- This audit's nine navigation links also resolve in the staged tree.
- No Node/browser/CI or actual-device checks run for this documentation-only reconciliation. Prior merged PR22 results remain historical.

## Remaining implementation and verification

- On explicit owner authorization, implement in the dependency order in [12](12-combat-implementation-plan.md), preserving actual engine rules, v1 saves, finite deck, hidden discovery, exact arithmetic and event order.
- Verify actual lab isolation, deterministic fixtures/replay, controlled RNG eligibility, actual shared renderer/playback, reduced motion/instant, portrait/landscape, local/offline builds, accessibility, diagnostic exports and device acceptance under T76–77. Exact palette, premium milestone and tuning ranges remain TBD/proposed.
- Prepare and review the entire feature branch before opening a PR. Do not merge, deploy or start implementation on documentation approval alone.

## v037 implementation checkpoint
The preceding audit records merged PR23 design reconciliation. Implementation now authorized; current checkpoint is [38](38-v037-implementation-status.md). Final full audit remains required before implementation PR.
