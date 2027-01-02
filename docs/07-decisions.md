# Decision register
ID DEC-001 | Revision 0.9 | 2026-12-30
Source: owner discussion through Q291. Earlier D decisions remain historical; newer Q decisions supersede conflicting details. Accepted direction does not imply final numbers. Superseded: energy, replenishing deck, paid removal, defense cards, attack types, compound chains, sequence leveling.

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

## Decisions Q131–141
| Source | Status | Decision / reference |
|---|---|---|
| Q131–132 | Superseded by comparison | Rust/WASM prototype and TypeScript comparison completed; no production selection yet. [Evidence](11-engine-comparison.md) |
| Q133 | Open | Production stack decision after Android feasibility. [M2 plan](12-combat-implementation-plan.md) |
| Q134 | Accepted | Item-specific seasonal windows. [Equipment mechanics](21-equipment-mechanics.md) |
| Q135 | Accepted | Frying Pan variants have different activation counts. [Weapon register](14-weapons.md) |
| Q136 | Accepted | Katana variants use different thresholds. [Weapon register](14-weapons.md) |
| Q137 | Accepted | Selected bosses resist execution. [Equipment mechanics](21-equipment-mechanics.md) |
| Q138 | Accepted | Lid flat reduction; percentage reduction is a separate item. [Gear register](15-gear.md) |
| Q139 | Accepted | Duplicate Wedding Rings multiply independently. [Gear register](15-gear.md) |
| Q140 | Accepted | Seasonal items remain usable for the run after acquisition. [Equipment mechanics](21-equipment-mechanics.md) |
| Q141 | Accepted | Android APK feasibility before production engine approval. [M2 plan](12-combat-implementation-plan.md) |

## Decisions Q142–259 (system ownership)
Full decision text, conditions and unresolved details are maintained in the linked specification. Q144 includes the later boss-bypass clarification; Q257 supersedes D19 card sorting. Q260–269 answered; see below.

| Source | Status | Authoritative document |
|---|---|---|
| Q142 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q143 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q144 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q145 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q146 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q147 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q148 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q149 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q150 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q151 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q152 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q153 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q154 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q155 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q156 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q157 | Accepted | [Economy and eShop](19-economy.md) |
| Q158 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q159 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q160 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q161 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q162 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q163 | Accepted | [Game flow and progression](18-game-flow.md) |
| Q164 | Accepted | [Game flow and progression](18-game-flow.md) |
| Q165 | Accepted | [Game flow and progression](18-game-flow.md) |
| Q166 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q167 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q168 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q169 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q170 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q171 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q172 | Accepted | [Game flow and progression](18-game-flow.md) |
| Q173 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q174 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q175 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q176 | Accepted | [Game flow and progression](18-game-flow.md) |
| Q177 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q178 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q179 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q180 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q181 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q182 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q183 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q184 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q185 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q186 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q187 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q188 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q189 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q190 | Accepted | [Economy and eShop](19-economy.md) |
| Q191 | Accepted | [Economy and eShop](19-economy.md) |
| Q192 | Accepted | [Economy and eShop](19-economy.md) |
| Q193 | Accepted | [Economy and eShop](19-economy.md) |
| Q194 | Accepted | [Economy and eShop](19-economy.md) |
| Q195 | Accepted | [Economy and eShop](19-economy.md) |
| Q196 | Accepted | [Economy and eShop](19-economy.md) |
| Q197 | Accepted | [Economy and eShop](19-economy.md) |
| Q198 | Accepted | [Game flow and progression](18-game-flow.md) |
| Q199 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q200 | Accepted | [Economy and eShop](19-economy.md) |
| Q201 | Accepted | [Economy and eShop](19-economy.md) |
| Q202 | Accepted | [Economy and eShop](19-economy.md) |
| Q203 | Accepted | [Economy and eShop](19-economy.md) |
| Q204 | Accepted | [Economy and eShop](19-economy.md) |
| Q205 | Accepted | [Economy and eShop](19-economy.md) |
| Q206 | Accepted | [Economy and eShop](19-economy.md) |
| Q207 | Accepted | [Economy and eShop](19-economy.md) |
| Q208 | Accepted | [Economy and eShop](19-economy.md) |
| Q209 | Accepted | [Economy and eShop](19-economy.md) |
| Q210 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q211 | Accepted | [Economy and eShop](19-economy.md) |
| Q212 | Accepted | [Economy and eShop](19-economy.md) |
| Q213 | Accepted | [Economy and eShop](19-economy.md) |
| Q214 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q215 | Accepted | [Economy and eShop](19-economy.md) |
| Q216 | Accepted | [Economy and eShop](19-economy.md) |
| Q217 | Accepted | [Economy and eShop](19-economy.md) |
| Q218 | Accepted | [Economy and eShop](19-economy.md) |
| Q219 | Accepted | [Economy and eShop](19-economy.md) |
| Q220 | Accepted | [Game flow and progression](18-game-flow.md) |
| Q221 | Accepted | [Economy and eShop](19-economy.md) |
| Q222 | Accepted | [Economy and eShop](19-economy.md) |
| Q223 | Accepted | [Economy and eShop](19-economy.md) |
| Q224 | Accepted | [Economy and eShop](19-economy.md) |
| Q225 | Accepted | [Economy and eShop](19-economy.md) |
| Q226 | Accepted | [Economy and eShop](19-economy.md) |
| Q227 | Accepted | [Economy and eShop](19-economy.md) |
| Q228 | Accepted | [Economy and eShop](19-economy.md) |
| Q229 | Accepted | [Economy and eShop](19-economy.md) |
| Q230 | Accepted | [Economy and eShop](19-economy.md) |
| Q231 | Accepted | [Game flow and progression](18-game-flow.md) |
| Q232 | Accepted | [Game flow and progression](18-game-flow.md) |
| Q233 | Accepted | [Economy and eShop](19-economy.md) |
| Q234 | Accepted | [Economy and eShop](19-economy.md) |
| Q235 | Accepted | [Economy and eShop](19-economy.md) |
| Q236 | Accepted | [Economy and eShop](19-economy.md) |
| Q237 | Accepted | [Economy and eShop](19-economy.md) |
| Q238 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q239 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q240 | Accepted | [Economy and eShop](19-economy.md) |
| Q241 | Accepted | [Economy and eShop](19-economy.md) |
| Q242 | Accepted | [Economy and eShop](19-economy.md) |
| Q243 | Accepted | [Economy and eShop](19-economy.md) |
| Q244 | Accepted | [Economy and eShop](19-economy.md) |
| Q245 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q246 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q247 | Accepted | [Economy and eShop](19-economy.md) |
| Q248 | Accepted | [Economy and eShop](19-economy.md) |
| Q249 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q250 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q251 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q252 | Accepted | [Equipment mechanics](21-equipment-mechanics.md) |
| Q253 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q254 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q255 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q256 | Accepted | [Economy and eShop](19-economy.md) |
| Q257 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q258 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q259 | Accepted | [Layout and UI](17-layout-and-ui.md) |

Item-specific details are authoritative in registers 14 and 15; shared equipment rules and historical decision text are in 21. This is a documentation change only.

## Decisions Q260–269
| Source | Status | Authoritative document |
|---|---|---|
| Q260 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q261 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q262 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q263 | Accepted | [Cards and deck](16-cards-and-deck.md); [UI details](17-layout-and-ui.md) |
| Q264 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q265 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q266 | Accepted | [Cards and deck](16-cards-and-deck.md); [UI details](17-layout-and-ui.md) |
| Q267 | Accepted (natural range interpretation) | [Cards and deck](16-cards-and-deck.md) |
| Q268 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q269 | Accepted | [Cards and deck](16-cards-and-deck.md) |

## Decisions Q270–279
| Source | Status | Authoritative document |
|---|---|---|
| Q270 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q271 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q272 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q273 | Accepted | [Layout and UI](17-layout-and-ui.md) |
| Q274 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q275 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q276 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q277 | Accepted | [Economy](19-economy.md) |
| Q278 | Accepted | [Cards and deck](16-cards-and-deck.md) |
| Q279 | Accepted | [Layout and UI](17-layout-and-ui.md) |

## Decisions Q280–284
| Source | Status | Authoritative document |
|---|---|---|
| Q280 | Accepted | [Combat Alpha scope](12-combat-implementation-plan.md) |
| Q281 | Accepted | [Combat Alpha scope](12-combat-implementation-plan.md); [test plan](05-test-plan.md) |
| Q282 | Accepted | [Combat Alpha scope](12-combat-implementation-plan.md) |
| Q283 | Accepted | [Combat Alpha scope](12-combat-implementation-plan.md) |
| Q284 | Accepted; CSS/SVG preference interpreted | [Combat Alpha scope](12-combat-implementation-plan.md) |

New content GEAR-010 Arrh9 recorded in [gear register](15-gear.md#gear-010--arrh9). Q285 accepted: Arrh9 amplifies all explicitly electrical damage including qualifying reactions, not Shock application strength. Revised owner flavour recorded verbatim in gear register.

| Source | Status | Authoritative document |
|---|---|---|
| Q285 | Accepted | [Arrh9](15-gear.md#gear-010--arrh9) |

## Accepted playtest corrections (unnumbered, after Q285)
Owner approved compact icon-first home and combat layouts in both orientations, CSS/SVG-first with optional backgrounds, home mechanical and flavour inspection, combat mechanical tooltips, on-demand sorting, compact counters, borderless enemies, persistent hand/actions and side drawer, plus celebratory earnings popup/music. See [UI](17-layout-and-ui.md) and [audio](10-audio-presentation.md). Q286 remains next unused question. No balance or capacity change implied by illustrative mockups.

## Raid-screen playtest feedback after Q285 (2026-12-30)
Owner reviewed actual v0.2 portrait/landscape screenshots and approved capture of eleven raid-screen corrections, plus hit shake/red flash, landed-critical screen shake, freeze dim and Burn edge gradients. See [UI RAID-UI-01–11](17-layout-and-ui.md) and [AV raid feedback](10-audio-presentation.md), FR-049–052 / T30–33. Owner likes existing reward popup; preserve it. Documentation only requested; implementation explicitly on hold pending further owner instruction. Q286 remains unused. Exact placement, orientation fallback and effect timing/scope refinements are proposals/TBD, not gameplay approvals.

## Safehouse playtest feedback after Q285 (2026-12-30)
Owner requests outline/black style, landscape setting, flat standardized equipment slots, reduced navigation without standalone Upgrades, dedicated Encyclopaedia pages, dedicated filtered deck page, and tap-to-sort versus hover/long-press inspection. See HOME-UI-01–07 in UI-SPEC-001 and CARD-SPEC-001 deck page; FR-053–056 / T34–37. Proposed exact navigation/filter/category details await review. Empty point 8 not interpreted. Implementation hold remains; Q286 unused.

## Deck editor refinement (owner accepted 2026-12-30)
Two visible deck/inventory sections replace separate-tab proposal. Tap transfers individual cards immediately, hover/hold inspects, filters affect both sections, Back retains changes, portrait stacked and landscape side by side. See CARD-SPEC-001, HOME-UI-06, FR-055/T36. No implementation authorization; Q286 unused.

## Additional v0.3 corrections (owner, 2026-12-30)
Replace Ante with Chapter; raid title shows area rather than game name, display wave progress. Centralize language/terminology and character budgets in RESX. See FLOW-SPEC-001, UI-SPEC-001 and LOC-SPEC-001; FR-057–058/T38–39. Alpha area names provisional; initial resource migration partial. No progression or production engine change.

## Language clarification (owner, 2026-12-30)
Owner clarifies that RESX was an example, not a required file format. Approved direction is player comprehension, standardized terminology and descriptions, and localization readiness. See LOC-SPEC-001 rev 0.2. Existing RESX experiment may remain; no production format decision. Apply review in subsequent implementation increments.

## Raid refinement following v0.3 playtest (owner, 2026-12-30)
Owner likes overall v0.3 visual improvement. Move survivor HP beside Settings, landscape gear upper right and portrait gear remains bottom-middle; fix hand jumping to first card after selecting from far end; grow impact numbers without covering avatars and animate enemy HP decreases smoothly with numeric remaining HP within bar. See RAID-UI-12–15 / AV-001 refinement, FR-059–061 / T40–42. Exact animation scale/timing and optional lost-HP trail proposals. Documentation only; no implementation authorization. Q286 unused.

## Q286–289 and compact raid header (accepted)
| Source | Decision | Authority |
|---|---|---|
| Q286 | Normal incoming hit C (severity-dependent smooth HP drain); debuff A (subtle, text below HP); critical/heavy hit B (physical impact). Low HP breathing red edge warning. | AV-001 incoming feedback |
| Q287 | D: heavy hit >=25% max HP OR >=40% pre-hit current HP removed by single hit. Actual landed critical always strong feedback. | AV-001 |
| Q288 | D: gentle low-HP breathing starts at 30%, more intense below 15%. | AV-001 |
| Q289 | C: orange-red Burn left/right; when low HP coexists red danger top/bottom, otherwise all four edges. | AV-001 |
Owner also accepted compact Chapter / Round / raid area line with wave bar below, HP beside Settings, localization implementation during next increment. See RAID-UI-12–16, LOC-SPEC-001, FR-059–063/T40–44. HP-loss trail and exact animation timing remain proposals. No mechanic or balance change. Next unused question Q290. Earlier Q286-unused notes are historical. Documentation only; wait for explicit implementation authorization.

## Q290 (accepted) and future music note
Settings lives inside existing raid drawer, not gameplay header. Safehouse Settings joins the navigation area beside Encyclopaedia; remove standalone safehouse header. Keep player HP/balance in compact raid header; keep home balance and capacity in content. RAID-UI-17/HOME-UI-08, FR-064/T45. This supersedes prior beside-Settings and home-header guidance. Critical HP breathing background music accepted as future music scope (AV-001), below 15% per Q288; not required in next presentation increment. Q291 next unused. Documentation only.

## Q291 and drawer/status refinements (accepted)
Q291 C: safehouse navigation icon above visible label in portrait; icon left of label in landscape, including Depart. Owner also requires a single-step raid drawer with tabs at top and selected cards/log/options below; no nested menu. Debuffs use icons with exact localized name available on long press, accessible equivalents. See HOME-UI-09, RAID-UI-17–18, FR-064–065/T45–46. Next unused Q292. Documentation only.

## Q292–304: v0.3.2 owner decisions (2026-12-31)
| Q | Decision | Owner specification |
|---|---|---|
| 292 | Landscape side action stack; portrait bottom actions; preserve tall cards, smooth selection/departure, enemy boundaries and orientation-specific gear | 17 |
| 293 | Player actual healing green edge pulse; enemy local feedback | 10 |
| 294 | Electrical damage including reactions eligible; no flash on status application; shared cooldown | 10 |
| 295 | Count-up medium/heavy damage; small pop | 10 |
| 296 | Spongey squash/stretch growth (confirmed by Q298 refinement) | 10 |
| 297 | Shared two-second flash cooldown | 10 |
| 298 | Severity-dependent fade/float/hold; squash at each numerical step | 10 |
| 299 | Shield block; zoom-out for intangible, dodge and evasion | 10 |
| 300 | Ugly Necklace flat outgoing bonus and lesser incoming penalty; provisional +10/+3 | 15 |
| 301 | Flat after multipliers before mitigation | 20/21 |
| 302 | Superseded by Q305: Rusty Pipe transforms to Broken Pipe at exhaustion | 14 |
| 303 | Superseded by Q305: retain existing whole-number BigInt combat | 04/20 |
| 304 | Pipe deterioration never resets during run | 14 |
Owner explicitly authorized documentation and implementation. New question Q306 only for consequential unresolved details; prioritize playtest. Plumber Zombie content approved in concept; encounter placement, loot, exact enemy balance pending. No new dodge/immunity mechanic authorized.


Q305 (owner correction, 2026-12-31): retain whole integer combat and display; no fixed-point scaling or save migration. Rusty Pipe starts +20 direct damage, loses 2 after each completed round, becomes Broken Pipe after ten completed rounds; Broken Pipe +1. No per-hit deterioration or natural repair. Supersedes Q302–303 numerical/trigger details. Q304 permanence remains. Owner authorizes implementation in PR #17.

## Q306–316: hammer and radio equipment
Q306 superseded by Q313: both hammer instances count kills only while equipped and active. Q307: owner prefers 11 or 12 cards; experimental choice 11, provisional damage 15 (not final balance). Q308 B: area damage first, then execute surviving targets strictly below 2%. Q309 C: selected bosses resist execution. Q310/Q312: Meatball Hammer independent, Slaughter Hammer evolves into Legendary Hammer; no intermediate Meatball evolution. Q311 A: Physical damage. Q313 B: equipped-only kills, pause unequipped, instance progression retained. Q314 D/Q315 B: Slaughter ×0.8, transforms at 100 kills into Legendary ×2. Q316 C: +0.1 additive multiplier per additional 100 eligible kills, no cap. Owner authorizes implementation; Q317 next unused. Provisional source eligibility and counter scope documented in item registers.

## Q317–319: post-PR17 device feedback (2027-01-01)
| Q | Decision / status | Authority |
|---|---|---|
| Q317 A | Accepted: reorder equipped gear in attack-selection and retain phases, not while resolving or terminal. Primary weapon stays fixed. | 17/21 |
| Q318 | Accepted owner direction: hide phase-irrelevant actions; contextual control matrix and reserved layout space are implementation interpretation. | 17 |
| Q319 | Accepted stronger incoming impact and visual demonstrations of Blocked, Intangible and Dodge; exact duration/strength and sound timbre remain tuning proposals, audio was not demonstrated. | 10 |
Device screenshot shows portrait gear selected in retain without sorting arrows, enemy HP bars at differing heights and duplicated target outline. Record latter as visual defects, not new combat rules. PR #17 merged; documentation only requested. Q320 next unused. No coding authorization for this increment.

## Q320: enemy attack motion fallback (accepted, 2027-01-01)
Every zombie visibly moves when attacking; distinct enemy-specific motion profiles desired later. First increment uses shared simple avatar shake as fallback, superseding mandatory generic lunge in AV-003. Individual animations pending owner interview beginning Q321. AV-004 / FR-076 / T58. Documentation only; no runtime authorization.

## Q321–324 accepted; status correction
Q321 C: Kitchen Zombie sideways wind-up and swing. Other archetypes retain Q320 fallback pending interviews. Q322 E: hybrid card attack animation (normal shrink/launch, exceptional brief showcase), one executed card at a time in resolved order; reserve gaps until all attack animations finish, then smoothly reflow remaining cards. Q323 D: gear-specific activation feedback, actual contribution attribution including duplicate Arrh9 copies. Q324 D: individual Encyclopaedia card inspection tilt, reflective lighting, parallax, spring return and upgrade-specific visual effects; owner example snowfall for very high-level Ice cards. Exact thresholds and other elemental effects proposals. Owner reports enemy Frozen and Burn indicators not updated; restore event-ordered status display. AV-004–006, RAID-UI-23–24, HOME-UI-10, FR-077–080/T59–62. Documentation only. Q325 next unused.

## Q325 and enemy register split (owner, 2027-01-01)
Q325 B accepted: Leaky Zombie uses splash motion for ordinary attacks, no new Water damage/debuff. Owner requests 3–4 enemy documents split by Normal/Elite/Boss. Adopt four documents 24 shared enemy mechanics, 25 Normal, 26 Elite, 27 Boss; catalogue 13 indexes only. Normal placement of existing non-boss Alpha fixtures is provisional; Plumber tier remains unclassified. Stable ENM IDs are documentation archetype identifiers, not runtime/save migration. Q321 Kitchen and Q325 Leaky profiles owned by 25; AV-004 shared contract unchanged. Q326 next unused. Documentation only.

## Q326–327 accepted
Q326 D: Faulty Zombie glitch ordinary attack and electrical discharge for Electric debuff action; record 25, AV-004/T58. Q327 A: select cards to discard rather than retain; retain maximum five, selected unplayed cards return to bottom of draw pile, not spent pile. Zero discard allowed if retention limit met. UI selection inversion only; existing combat and draw semantics preserved. RAID-UI-25, FR-081/T63. Q328 next unused. Documentation only.

## Q328–339 status and Drawer Pen decisions
Q328 D Drawer heavy slam normal / drawer thrust theft. Q329 E+B hidden Painter Set component, periodic cleansing. Q330 B universal gear. Q331–332 11 cards/one type vs 10% full cleanse proposed; final trigger pending confirmation, do not implement. Q333 A guaranteed Drawer Pen loot, existing victory credit. Q334 B highest stack count; Q335 A waste activation if no eligible status; Q336 A random tie; Q337 A independent copies. Q338–339 owner endorses Status umbrella, elemental debuffs / reaction statuses / special statuses; Drawer Pen only elemental debuffs. Other categories may have separate future cleansing gear. Docs 28–31 own taxonomy; no new combat mechanics. Q340 next unused.

Owner authorizes cooking approved PR18 changes; environmental weather/location status modifiers are ideas only (28), no new mechanic approval. Q340 remains unused. Drawer Pen trigger pending final confirmation.

## Q340–343 post-v0.3.3 feedback
Q340 unequal action sizing defect; equal dimensions/no lone stretching. Q341 landscape equipment left of HP preferred by owner; compact header layout proposal. Q342 shared raid drawer and Encyclopaedia card inspection renderer requested. Q343 R9 feedback too weak; stronger electrical attribution options pending. Docs 17/10 and concept gallery; documentation only, no new runtime authorization.

Q343 D accepted with B for actual chained effects; equipment-wide feedback, not R9-only. Q341 revised owner preference equipment right of HP in landscape, compact arrangement pending Q344. Docs 10/17 and gallery; no runtime authorization.

Q343 revised by owner: common gear feedback now; bespoke gear profiles are future ideas only. Q344 A: landscape gear right of HP, horizontal scrolling/contextual arrows. Q345 owner requests text-only wave indicator replacing segmented bar for space savings, optional gentle breathing light; both orientations proposed default, reduced motion static. No runtime authorization; Q346 next unused.

Q346 C accepted: anticipation/hitstop/recoil/impact release scaled to attack strength. Owner prioritizes combat feedback and commonly plays demo muted; visuals must stand alone. Q347 combat rhythm next. No runtime authorization.

Q347 D accepted with pacing reset on chain break/new enemy and instant speed bypass. Q348 damage typography proposal: execute slash, critical heavy bold text, Burn small text. No runtime authorization.

Q348 typography accepted with distinct reaction colours/effects. Q349 D dynamic critical impact, Bonk foundation. Q350 six reaction identities accepted, Thermal Shock redesign delegated (warm glow then cold fracture proposed). Q351 next; no runtime authorization.

Q351 D accepted: shared defeat animation enhanced by actual source/severity; overkill ! amount, execution very fast clean bamboo-cut-like slash. Exact timing/overkill threshold pending, no runtime authorization. Q352 next.

Q352 D accepted: simultaneous wave announcement and slide entrance, boss emphasis, immediate at zero speed. Q353 D hybrid sound approved; low-HP weaker volume proposed, Q354 to refine affected audio and intensity. No runtime authorization.

Q354 D accepted: HP-dependent quieter/muffled ordinary combat audio with clear warnings, breathing intensity follows actual health. Proposed onset <=30% and smooth intensity curve; precise audio routing pending Q355. No runtime authorization.

Q355 A breathing via SFX, music/atmosphere routing future preference. Q356 D progressive pitch with subtle variation and reset on chain/target change. Q357 B combine simultaneous gear audio with internal per-second sound trigger limit; exact limits pending Q358. No runtime authorization.

Q358 accepted provisional rolling one-second limits: equipment 3, movement 5, ordinary impact 6, reaction 3, critical/execution 4; wave once per wave, breathing single continuous layer. Drop excess cues; no combat delays. Q359 damage number congestion next.

Q359 D+C accepted with compact local impact cluster, adaptive collision avoidance and close distinct lanes. Q360 B readability-first visual grouping; enemy defeat and new wave arrival receive priority. Actual engine order/mechanics unchanged. Q361 next.

Q361 A no attack summary, aggregate combat statistics in victory popup only; new equipment discovery exception. Q362 D+C first-time collectible reveal integrated into existing rewards; duplicates normal. Q363 next, playback budget. No runtime authorization.

Q363 D accepted: adaptive playback compression preserves important outcomes; normal-speed ~3.5s soft target provisional, existing animation speed scales budget and zero bypasses delays. Q364 next. No runtime authorization.

Q364 accepted revised icon-only combo announcement plus brief selected-card glow; both qualifying categories together, names/bonus information retained during selection. Q365 elemental status feedback next. No runtime authorization.

Q365 A accepted icon/count only for ordinary application, consumed icons brighten and transform on reaction. Q366 C staged persistent intensity with cap, thresholds presentation-only and tunable. Q367 next. No runtime authorization.

Q367 D clean layered persistent status effects with shared budget and unobscured artwork. Q368 D player icons always, edge effects significant outcomes only. Q369 D persistent baseline plus temporary priority, restore latest state. Q370 haptics next. No runtime authorization.

Q370 B accepted significant-impact haptics with very faint heartbeat at extremely low HP; below 5% proposed, device capability dependent. Single toggle, bounded triggers, stop on recovery/exit/defeat. Q371 performance next. No runtime authorization.

Q371 D accepted auto quality with manual override, independent of speed. Q372 B accepted empty arena tap skips playback, final state/log intact; settings/inspection available where safe. Q373 acceptance gate accepted. Owner explicitly authorizes documentation then implementation on PR19; no merge or new mechanics. Q374 next.

Owner architecture direction after Q373: split experimental engine into system classes with smaller subcategory modules; SAD-001 records proposed boundaries. Keep facade/save and deterministic parity. Separate refactor from feedback changes to isolate regressions; no production stack approval. Q374 next unused.

PR20 corrective audit: [Q340–373 implementation and verification gaps](32-feedback-acceptance-audit.md). No requirement downgraded; owner requests refactor and regression tests. Acceptance remains open.

Owner approves combat-engine naming, subsystem folders, repository-wide documentation reconciliation and CODEOWNERS under PR20. Source map 33; implementation verification 32. No new mechanics, production engine choice, or merge authorization.

## Post-PR20 device feedback and owner refinements
Restore original severity-dependent screen shake, fast clean Katana execution slash, graphical reaction combination icons and strong shared equipment activation (Q343, Q348–351, Q359, Q365). Owner reports no vibration in both Firefox and Chrome; physical cause unconfirmed. Add Settings diagnostic; retain faint extreme-low-HP heartbeat and significant-impact-only vibration (Q370). Owner requests actual defeat presentation at zero HP; proposed fatal impact, desaturation, stop breathing, localized RAID FAILED dialog, Casual Retry and Safehouse, Classic no Retry; instant bypass. Q374 owner requests removing redundant yellow attack selection border; retain raised position, element border and order number; discard red × retained. Q375 owner explicitly corrects Pass: selected attack cards carry into discard selection, no deselect/reselect; order numerals become red ×, editable before End Round; no card/pile mutation on entering. Supersedes earlier assistant suggestion to clear. Q376 owner proposes double-click Pass to prevent accidental conversion; two deliberate taps with Confirm Pass label, proposed 2-second timeout, cancel on selection/target/Attack change; exact timeout is implementation proposal, not an independently confirmed balance decision. Q377 next unused. All recent corrective presentation implementation and actual acceptance tracked in docs/34-playtest-corrections.md.

## v0.3.6 recording correction
Q377 B: Physical remains a card category with higher base damage. Q378 B: +50% base damage at equal rank, initial balance. Equipment or card upgrades can modify Physical attacks. Q379 D: each effect explicitly defines conversion, additional damage or debuff application; Q380 A: committed original-element combo remains unchanged by resolution-time conversion. Q381 unconfirmed; no new conversion gear, chances or upgrade mechanics implemented. Owner authorizes recording-based feedback fixes, removal of Q376 extra Pass confirmation (single tap enters discard; End Round confirms), and Q378 balance now.

## Q382–385 art and laboratory design
Q382 C approved: bold, recognizable object/character outlines with selective colour, meaningful interior detail, no generic UI glyphs as collectible art. Q383 C: upgraded gear art outer silhouette outline changes colour with subtle glow. Q384 C: card upgrade outlines only when upgraded; preserve elemental identity and previously approved Q324 top-upgrade Ice snowfall effect, no finite max or threshold decided. Q385 D: elite/boss only use enemy class outline treatment, normal enemies retain base art. Exact palette not approved. Owner requires documentation and affected UI visuals updated during each grill turn. Ground reticle at feet/bottom of avatar, independent of art motion. All collectible types share inspection effects. Real-engine laboratory required, isolated from live progress. Q381 remains open; next new Q386.

Q386 C accepted: all six reaction artworks use layered vector illustration with independently animated components, not frame-by-frame sprites or significance-dependent hybrid art. Preserve actual reaction event identity, distinct colours, status transformation, timing and performance. Q387 next unused.

Q387 D accepted: outline thickness adapts to displayed artwork size. Small slots emphasize silhouette; larger inspection preserves fine details. Same underlying artwork, independent of upgrade/class colour. Q388 next unused.

Q388 A with D exception accepted: ordinary collectible and character art uses pure outlined shapes with minimal fill; material-specific shading, highlights and depth reserved for Legendary collectibles or top-upgraded cards. Supersedes general D recommendation, preserves Q382 selective colour, Q383–385 outline cues, Q387 adaptive stroke and Q324 Ice snowfall. Legendary designation and top-upgrade milestone remain explicit content/progression rules, not inferred from colour or a finite level cap. Q389 next unused.

Q389 C with owner clarification: zombies may have subtle idle movement; ordinary collectibles remain static, Legendary collectibles and top-upgraded cards receive ambient glow only, not idle artwork movement. Preserve Q383 upgraded gear subtle outline glow as a static upgrade cue and Q324 top-upgrade Ice snowfall as the previously approved specific cosmetic exception; no new ambient animated effects. Interaction/actual combat activation animations remain. Q390 next unused.

Q390 D accepted: shared subtle zombie breathing with occasional character-specific idle movement; idle is not an attack, reaction or status event. Ground reticle, HP, name and status indicators stationary. Q391 next unused.

Q391 D accepted: Combat Laboratory accessible through Safehouse Settings → Developer Tools and a standalone testing webpage, both sharing one implementation and real combat/presentation systems. No live raid progression mutation. Q392 next unused.

Q392 D accepted: presets and advanced reusable fixtures, independent player/per-enemy debuff and status selection, deterministic seed/replay. Q393 D accepted: normal controls, automatic playback, single-step, pause/resume, restart and identical replay. See 36, FR-095/T77. Q394 next unused; documentation only.

Q394 D accepted: selectable action/card (or enemy attack)/engine event/presentation stage stepping, identical simulation outcomes. See 36, FR-095/T77. Q395 next unused.

Q395 D accepted: synchronized combat, presentation, performance and event/playback timeline inspector. See 36, FR-095/T77. Owner requests subsequent grilling in batches of five or six unresolved questions. Q396 next unused.

Q396–401 all D accepted: adaptive lab layout; live presentation tuning; isolated saved tuning profiles/default comparison/export; natural/seeded/controlled lab RNG; reproducible diagnostics export; shared artwork laboratory. See 36, FR-094–095/T76–77. Q402 next unused. Owner asks about readiness for implementation; no explicit runtime authorization yet.

## Current decision boundary — documentation reconciliation
PR22 is merged; Q376 extra Pass confirmation is superseded by the v036 owner correction: a single Pass tap transfers selected IDs to discard selection; End Round commits. Earlier double-tap descriptions are historical. Q382–401 are confirmed on the v037 design branch; [36](36-art-collectibles-laboratory.md) is the authoritative cross-cutting specification. Q381 stays deferred; Q402 is the next unused number, not an obligation to ask a question. Owner requests full Markdown impact review and affected gallery reconciliation. See [37](37-v037-documentation-audit.md). Implementation requires explicit authorization.

## v037 implementation checkpoint
PR23 merged; Q382–401 implementation authorized on feat/alpha-v037-art-laboratory. No new design decisions; Q381 deferred, Q402 unused. See [38](38-v037-implementation-status.md).
