# Decision register
ID DEC-001 | Revision 0.4 | 2026-12-30
Source: owner discussion through Q130. Accepted direction does not imply final numbers. Superseded: energy, replenishing deck, paid removal, defense cards, attack types, compound chains, sequence leveling.

| ID | Status | Decision |
|---|---|---|
| D01 | Accepted | Combat + combo roguelike; precommitted ordered sequence up to five. |
| D02 | Accepted | Finite deck, free home assembly, unrestricted size. |
| D03 | Accepted | Retain five, unused return bottom, spent not recycled automatically, recovery gear, unexecuted not spent. |
| D04 | Accepted | Four elements, neutral physical, equal-stack automatic oldest-first reactions, no natural decay, dual self-reactions. |
| D05 | Accepted | Rank/element, hidden card rarity, no attack type, exact damage, no miss, gear crit. |
| D06 | Accepted | Independent multiplicative combos, whole sequence bonus, no ordinary outgoing cap/sequence leveling. |
| D07 | Accepted | No defense cards; gear survival; frozen player cards, anti-lock, incoming caps, selected resistance. |
| D08 | Accepted | 1+3 slots, duplicate gear, expansion, left-right reorder, bounded nested triggers, temporary/destructible gear. |
| D09 | Accepted | Zombie heist, household objects, full heal/restock, linear 8 Antes, skips, no farming. |
| D10 | Accepted | Themed e-shopping, direct items, gold, no rerolls, resale profits, interest, branching upgrades. |
| D11 | Accepted | Casual/Classic, current encounter retry, achievements/unlocks, endless continuation/separate mode. |
| D12 | Accepted | Unlimited normal rounds/pass/sustain, fallback 1–3, boss escalation/heal counters. |
| D13 | Accepted | First eight Antes readable, endless astronomical, fast animations. |
| D14 | Proposed | Seeded saves and fixed package contents. |
| D15 | Proposed | Hand 8, starter deck 24, HP 100, base damage 10–25, reserve slots 5. |
| D16 | Proposed | Bank/wallet rationale; +1 per 5 gold capped at 5; no skip/retry interest. |

## Round 8 accepted decisions
| ID | Source | Decision |
|---|---|---|
| D17 | Q82–83 | Natural rank 1–9; gear/upgrades can exceed, particularly after Ante 8; higher ranks generally stronger. |
| D18 | Q84–85 | Longer qualifying sequences increase multiplier; partial combos only via gear. |
| D19 | Q86 | Free hand and equipped gear sorting outside resolution. |
| D20 | Q87–88 | Continue queued cards against other enemies/waves; carry resources, statuses, counters and round across waves. Unexecuted cards remain unspent per Q52. |
| D21 | Q89–90 | Refill to capacity each round; no opening redraw. |
| D22 | Q91–95 | Primary weapon passives + fallback; hidden gear rarity; temporary home overflow; conditional evolution and cursed locking permitted. |
| D23 | Q96–98 | Standard locations randomized by tier, Endless player choice; elimination MVP; one survivor, selectable starting packages. |

## Round 9 accepted decisions
| ID | Source | Decision |
|---|---|---|
| D24 | Q99–103 | Gradual rank damage in Antes 1–8, aggressive post-game; moderate sequence scaling; matching ranks first (prototype interpretation), consecutive premium, neutral matching bonus and gear wildcard. |
| D25 | Q104–109 | Burn damage/healing reduction; Shock all damage; Chill consumes threshold; ordinary stunlock allowed, selected resistance; Drench minimum 1 damage; six proposed reactions approved. |
| D26 | Q110–114 | Explicit damage-source gear eligibility; dual elements both gear bonuses, one element per combo position; debuff before damage; Burn before affected action; leftmost surviving retarget. |
| D27 | Q115 | Ordered internal resolution, detailed/instant presentation. No live calculated damage counter interpreted; confirm exact preview scope. |
| D28 | Q116–117 | Fixed fallback, no multiplier/crit; player may abandon stalemate. |
| D29 | Q118–119 | Capacity overflow stays active until home; reserve swapping only at home or via explicit gear. |
| D30 | Q120 | Rust/WASM + TypeScript + HTML/CSS feasibility test authorized only; stack decision pending. |

## Round 10 accepted decisions
| ID | Source | Decision |
|---|---|---|
| D31 | Q121–122 | Combo names visible, no damage prediction; no default rank wrapping/negative ranks. |
| D32 | Q123–125 | Immediate freeze; reaction kill consumes current card and cancels direct damage; preserve several playable player cards (three proposed). |
| D33 | Q126–128 | Small square gear counters; pass retains/refills; fallback once per round after exhaustion. |
| D34 | Q129 | Casual abandon restores encounter checkpoint; Classic ends run; no rewards. |
| D35 | Q130 | Mobile-first public GitHub Pages feasibility build approved; developer chooses spike scope; production stack still pending. |

## Open questions
| ID | Question | State |
|---|---|---|
| O01 | Q82 rank domain; Q83 rank vs damage; Q84 combo length; Q85 partial sequences | Closed by D17–D23 |
| O02 | Q86 hand sorting/position; Q87 early kill multiplier; Q88 wave transitions | Closed by D17–D23 |
| O03 | Q89 refill; Q90 opening redraw; Q91 active weapon | Closed by D17–D23 |
| O04 | Q92 gear rarity; Q93 overflow; Q94 evolution; Q95 cursed locking | Closed by D17–D23 |
| O05 | Q96 location order; Q97 objectives; Q98 character vs starter package | Closed by D17–D23 |
| O06 | Exact gear/damage subphase order, rounding, incoming cap, large-number representation and coefficients | Blocker |
| O07 | Reaction coefficients, dual-element application order, player freeze duration and exact protected count, tie-break | Blocker |
| O08 | Cooldown/exhaust distinctions and exact fallback base value | Blocker |
| O09 | Gear trigger limits and curse/evolution edge cases | Open |
| O10 | Gold prices/rewards, crate selection, skip rewards, upgrades | Open |
| O11 | Rust/WASM spike acceptance, engine approval, platform matrix, save migration/performance | Blocker |
| O12 | Title, art, license, provenance, release strategy | Open |

## ADR format
ID/title, date, status (proposed/accepted/superseded), context, options, decision, consequences, linked requirements/tests, owner approval. Keep history; do not silently overwrite accepted choices.
