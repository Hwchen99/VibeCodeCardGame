# Content catalogue
Status: early concepts, not final balance.
## Weapons
| ID | Name | Owner direction | Availability | Status |
|---|---|---|---|---|
| WPN-001 | Christmas Tree Trunk | 1/4 (25%) chance to stun enemy | Christmas only | Owner concept; details provisional |
| WPN-002 | Frying Pan | Guaranteed critical after variant-specific hit count | TBD | Owner concept |
| WPN-003 | Katana | Instant kill at variant-specific HP threshold; selected boss resistance | TBD | Owner concept |

Proposed WPN-001 rules: independently roll on each executed direct card hit using seeded combat RNG; stun skips next enemy action subject to approved resistance. Acquisition seasonal, retained equipment usable after season for the run (confirmed Q140); calendar window, timezone, acquisition source, eligible hit sources, rarity and price TBD. Seasonal eligibility should be data-driven; no real-world purchases. Do not silently finalize these proposals. 

Seasonal windows vary by item (Q134 D accepted). Christmas Tree Trunk exact window pending confirmation.

## Gear
| ID | Name | Owner direction |
|---|---|---|
| GEAR-001 | Lid | Fixed incoming damage reduction; amount TBD; percentage reduction is a separate item |
| GEAR-002 | Plastic Bag | Increase storage; existing +1 equipped slot rule retained pending clarification of storage type |
| GEAR-003 | Wedding Rings | x1.5 outgoing damage while equipped; duplicate rings multiply independently; eligible sources TBD |

Frying Pan hit count, crit factor, reset and eligible hit sources TBD. Katana threshold, boss eligibility and trigger timing TBD. No implementation yet.

## Approved equipment rules (Q142–149)
- Q142: Default critical multiplier x2; modifiers may alter it under existing outgoing scaling rules.
- Q143: Flat damage reductions stack additively when applied together.
- Q144 (revised): Minimum 1 damage for otherwise damaging incoming attacks after mitigation. Selected bosses may bypass damage reduction through explicitly defined abilities; bypass scope and interaction with explicit blocking TBD. Explicit blocking remains separate.
- Q145: Named weapon variants may be direct upgrades or offer trade-offs.
- Q146: Fixed numerical attributes per named item, no randomized stat rolls for identical named items.
- Q147: Conditional evolution, special rewards and item-specific upgrade methods; exact recipes TBD.
- Q148: Katana execution threshold checked after direct damage, with selected boss resistance; threshold values and variants TBD.
- Q149: Equipment resolution follows equipped left-to-right order; mixed flat and percentage effects can be order-sensitive. Final incoming damage floor applies after mitigation. Exact rounding and interaction with other combat phases TBD.
