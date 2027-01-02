# Game design document
ID GDD-001 | Revision 0.7 | 2026-12-30 | Owner-confirmed direction with provisional implementation details.

## Product identity
Zombie Heist is a mobile-first, single-player, finite-deck combat roguelike with dark comedy, ordered card combinations, elemental reactions, household weapons and gear, and zombie-infested raids. The survivor returns home to heal/restock, arrange the deck and equipment, shop through fictional eShop, and depart again. Eight Chapters form the standard run; Endless Mode continues after victory or through its separate unlock. No real-money transactions, account stat progression or automatic recycling of spent cards. Power fantasy grows from readable early combat to astronomical postgame damage. Engine choice pending APK device validation and owner approval.

## Authoritative subsystem specifications
- [Weapons item register](14-weapons.md)
- [Gear item register](15-gear.md)
- [Shared equipment mechanics](21-equipment-mechanics.md)
- [Cards and deck](16-cards-and-deck.md)
- [Layout and UI](17-layout-and-ui.md)
- [Game flow and progression](18-game-flow.md)
- [Economy and eShop](19-economy.md)
- [Combat and elements](20-combat.md)
- [Audio and presentation](10-audio-presentation.md)
- [Language, terminology and content writing](22-localization.md)
- [UI concepts](ui-concepts/README.md)
- [Content catalogue](13-content-catalogue.md)
- [Decision register](07-decisions.md)

Item registers own individual content; shared mechanics own general rules; the catalogue indexes content. The linked documents supersede the previous monolithic gameplay sections. Specific later Q decisions override earlier general rules. Proposed values and TBDs are not approved balance. Historical GDD revision 0.4 remains in Git history. Requirements, test plan and architecture remain separately controlled; reconcile changes through the governance process.

## Implementation boundaries
M2 implements combat foundations, cards, elements, gear, enemies and presentation before the full safehouse/economy vertical slice. See [M2 plan](12-combat-implementation-plan.md). No production implementation implied by a confirmed design.

## Current modular ownership and visual trace
Current PR20 navigation: [source ownership](33-source-ownership.md), [subsystem UI gallery](ui-concepts/README.md), and [open feedback acceptance audit](32-feedback-acceptance-audit.md). Historical implementation plans and visual references do not supersede later owner decisions. No new mechanics or completed acceptance implied.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged on 2027-01-02. [Recording correction register](35-recording-corrections.md) owns v036 evidence: Q377–380 and single-tap Pass into discard (End Round confirms), superseding Q376. Prior notes remain historical; v037 approved design is in [36](36-art-collectibles-laboratory.md). No new mechanics or production engine approval.

## v0.3.7 presentation and diagnostic scope
Q382–401 define recognizable shared artwork, collectible inspection, ground target reticle and isolated developer laboratories. [Art and laboratory specification](36-art-collectibles-laboratory.md) owns these rules; [test plan](05-test-plan.md) owns acceptance. These changes do not extend combat or progression mechanics. The normal/elite/boss and status category registers remain authoritative.
