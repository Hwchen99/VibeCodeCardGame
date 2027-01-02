# Content catalogue
ID CAT-001 | Revision 0.3 | 2026-12-30 | Owner concepts; implementation and balancing pending.

This is the master content index. Detailed weapon and gear records are maintained in [weapons](14-weapons.md) and [gear](15-gear.md); shared rules are in [equipment mechanics](21-equipment-mechanics.md). Enemy records are in [shared enemy mechanics](24-enemy-mechanics.md), [Normal](25-normal-zombies.md), [Elite](26-elite-zombies.md) and [Boss](27-boss-zombies.md). Other named content remains here until a dedicated register exists. Do not duplicate item statistics or mechanics in this index.

## Weapons
| ID | Name | Detailed specification |
|---|---|---|
| WPN-001 | Christmas Tree Trunk | [Record](14-weapons.md#wpn-001--christmas-tree-trunk) |
| WPN-002 | Frying Pan | [Record](14-weapons.md#wpn-002--frying-pan) |
| WPN-003 | Katana | [Record](14-weapons.md#wpn-003--katana) |

## Gear
| ID | Name | Detailed specification |
|---|---|---|
| GEAR-001 | Lid | [Record](15-gear.md#gear-001--lid) |
| GEAR-002 | Plastic Bag | [Record](15-gear.md#gear-002--plastic-bag) |
| GEAR-003 | Wedding Rings | [Record](15-gear.md#gear-003--wedding-rings) |
| GEAR-004 | Bag of Fruit | [Record](15-gear.md#gear-004--bag-of-fruit) |
| GEAR-005 | Ugly Necklace | [Record](15-gear.md#gear-005--ugly-necklace) |
| GEAR-006 | Empty Wallet | [Record](15-gear.md#gear-006--empty-wallet) |
| GEAR-007 | Piggy Bank | [Record](15-gear.md#gear-007--piggy-bank) |
| GEAR-008 | eShop Member Card | [Record](15-gear.md#gear-008--eshop-member-card) |
| GEAR-009 | eShop Premium Member Card | [Record](15-gear.md#gear-009--eshop-premium-member-card) |

| GEAR-010 | Arrh9 | [Record](15-gear.md#gear-010--arrh9) |

[Unassigned gear concepts](15-gear.md#unassigned-concepts-not-finalized)

## Enemies and sets
| ID | Name | Record |
|---|---|---|
| ENM-001 | Kitchen Zombie | [Normal](25-normal-zombies.md) |
| ENM-002 | Leaky Zombie | [Normal](25-normal-zombies.md) |
| ENM-003 | Faulty Zombie | [Normal](25-normal-zombies.md) |
| ENM-004 | Drawer Zombie | [Boss](27-boss-zombies.md) |
| ENM-005 | Plumber Zombie | [Unclassified concept](24-enemy-mechanics.md#enm-005-plumber-zombie) |
| ENM-006 | Pot-transforming elite | [Elite](26-elite-zombies.md) |
| TBD | Painter Set | Rare equipment set associated with Drawer Zombie; exact components, effects and requirements TBD |

## Cards, upgrades and crates
Named production cards and crate/upgrade contents not finalized. Existing spike cards, illustrative UI cards and proposed upgrade examples are not approved production balance. Add named concepts here with stable IDs when approved.

## Traceability
Q134–259 system decisions now live in the subsystem specifications and [decision register](07-decisions.md). The pre-reorganization catalogue remains available in Git history (commit 064f5441c2d701c8542cfc14a8461492be6c4cd4593835b63e91c3b63d2ff0cc).

## New concepts (Q300–304)
Plumber Zombie (ENM-005; see 24); Rusty Pipe WPN-004 and Broken Pipe WPN-005 (see weapon register); GEAR-005 Ugly Necklace effect approved (see gear register). All unapproved flavour, rarity and price remain pending.

## Q306–316 equipment index
WPN-006 Meatball Hammer, WPN-007 Slaughter Hammer, WPN-008 Legendary Hammer (evolution), GEAR-011 Walkie Talkie. See owning registers 14/15. No approved price, rarity or flavour.

## Enemy presentation profile index (Q320–325)
Individual enemy attack profiles now belong to their tier registers (25–27), with unclassified concepts in 24; shared presentation contract in AV-004 (10). See Q321 and Q325 in the decision register.

GEAR-012 Drawer Pen: [gear register](15-gear.md), [Drawer Zombie](27-boss-zombies.md). Status definitions indexed separately in [28–31](28-status-system.md); no duplicated rules.

## Modular ownership navigation
See [source ownership](33-source-ownership.md) for current implementation paths, gallery categories and verification. Existing approved content and deferred mechanics remain unchanged.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged on 2027-01-02. [Recording correction register](35-recording-corrections.md) owns v036 evidence: Q377–380 and single-tap Pass into discard (End Round confirms), superseding Q376. Prior notes remain historical; v037 approved design is in [36](36-art-collectibles-laboratory.md). No new mechanics or production engine approval.

## Shared artwork and laboratory catalogue routing
Each content entry retains its existing stable ID, owning register, actual availability and approved classification. Q382–401 establish one shared art/inspection system and an Artwork Laboratory across weapons, gear, cards, sets, zombies, statuses and reactions; use real registry entries and renderers, not a parallel catalogue. Preserve hidden/discovery rules in normal play. Do not add placeholder rarity, upgrade thresholds, item effects or content to populate the lab. See [36](36-art-collectibles-laboratory.md).
