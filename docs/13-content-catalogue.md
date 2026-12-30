# Content catalogue
ID CAT-001 | Revision 0.2 | 2026-12-30 | Owner concepts; implementation and balancing pending.

This is the inventory of named game content, not the authoritative system rules. For mechanics see [weapons](14-weapons.md), [gear](15-gear.md), [cards](16-cards-and-deck.md), [combat](20-combat.md), [economy](19-economy.md), [game flow](18-game-flow.md) and [UI](17-layout-and-ui.md). Do not treat illustrative examples or TBD values as approved balance.

## Primary weapons
| ID | Name | Effect / concept | Open details |
|---|---|---|---|
| WPN-001 | Christmas Tree Trunk | 25% chance to stun an enemy; Christmas-only acquisition; usable afterward for the run | Exact seasonal window, timezone, source, eligible hit types, rarity, price and stun duration. Independent direct-hit roll and next-action stun are proposed. |
| WPN-002 | Frying Pan | Guaranteed critical after variant-specific hit count | Count, eligible sources, item variants; default crit x2. |
| WPN-003 | Katana | Execute after direct damage reaches variant-specific remaining HP threshold; selected boss resistance | Exact thresholds, eligible boss restrictions. |

## Gear
| ID | Name | Effect / concept | Open details |
|---|---|---|---|
| GEAR-001 | Lid | Fixed incoming damage reduction | Amount; percentage reduction is separate item. |
| GEAR-002 | Plastic Bag | +1 equipped slot while occupying one | Price, rarity. |
| GEAR-003 | Wedding Rings | x1.5 outgoing damage while equipped; duplicates multiply independently | Eligible sources. |
| GEAR-004 | Bag of Fruit | Heal 10 HP after enemy attacks per round; consumes a charge even at full HP; five charges then evolves into Plastic Bag. If unevolved, reset to five on next raid. | Terminal-round and death handling, capacity transition. |
| GEAR-005 | Ugly Necklace | Listing persists for two consecutive shop visits, then removed if unsold | Combat effect and price; flavour text TBD. |
| GEAR-006 | Empty Wallet | x2 outgoing damage when digital balance is zero | Eligible sources and evaluation phase. |
| GEAR-007 | Piggy Bank | Earn $1 per completed combat round, payable on successful raid | Per-raid payout cap. |
| GEAR-008 | eShop Member Card | 5% shop discount while equipped | Eligible listings; no loyalty evolution. |
| GEAR-009 | eShop Premium Member Card | 15% shop discount while equipped | Eligible listings. |

Earlier GDD concepts without assigned catalogue IDs: Backpack (+2 equipped slots proposed), Recycling Bin (destroyed after recovery use; quantity TBD), Squishy Rubber Slippers (effect TBD). Percentage damage-reduction item requested, name/effect amount TBD. Cashback Card replaced by eShop Member Card; not approved.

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
