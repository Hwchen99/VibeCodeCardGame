# Content catalogue
ID CAT-001 | Revision 0.3 | 2026-12-30 | Owner concepts; implementation and balancing pending.

This is the master content index. Detailed weapon and gear records are maintained in [weapons](14-weapons.md) and [gear](15-gear.md); shared rules are in [equipment mechanics](21-equipment-mechanics.md). Other named content remains here until a dedicated register exists. Do not duplicate item statistics or mechanics in this index.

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
| Concept | Direction | Open details |
|---|---|---|
| Drawer Zombie | Boss carrying lootable Painter Set | Set components, effects and drop rules |
| Pot-transforming elite | Transforms frying pans into pots | Name, duration, reversibility and replacement effect |
| Painter Set | Rare equipment set associated with Drawer Zombie | Exact family requirements and effects |

## Cards, upgrades and crates
Named production cards and crate/upgrade contents not finalized. Existing spike cards, illustrative UI cards and proposed upgrade examples are not approved production balance. Add named concepts here with stable IDs when approved.

## Traceability
Q134–259 system decisions now live in the subsystem specifications and [decision register](07-decisions.md). The pre-reorganization catalogue remains available in Git history (commit 064f5441c2d701c8542cfc14a8461492be6c4cd4593835b63e91c3b63d2ff0cc).

## New concepts (Q300–304)
Plumber Zombie (enemy, stable ID/encounter placement and loot table pending); Rusty Pipe WPN-004 and Broken Pipe WPN-005 (see weapon register); GEAR-005 Ugly Necklace effect approved (see gear register). All unapproved flavour, rarity and price remain pending.

## Q306–316 equipment index
WPN-006 Meatball Hammer, WPN-007 Slaughter Hammer, WPN-008 Legendary Hammer (evolution), GEAR-011 Walkie Talkie. See owning registers 14/15. No approved price, rarity or flavour.

## Enemy presentation profile index (Q320)
Kitchen Zombie, Leaky Zombie, Faulty Zombie and Drawer Zombie (current Alpha); Plumber Zombie (concept). All use AV-004 shared avatar shake until individual owner-approved attack motion profiles exist. No new enemy mechanics, encounter placement or loot implied. AV-004 owns motion specification; archetype-specific choices pending Q321 onward.

## Enemy motion profile update Q321
Kitchen Zombie: sideways wind-up and swing (AV-004). Leaky, Faulty, Drawer and future Plumber retain shared shake until owner-approved profiles.
