# Audio, presentation and numeric scale
ID AV-001 | Revision 0.2 | Draft | 2026-12-30

## Owner direction
- Endless builds should support damage on the order of 10^23 and beyond (10e23 literally equals 10^24); this is a target, not a cap.
- Elemental hits have distinct musical impact sounds, with pitch rising across consecutive hits, inspired by the escalating feedback principle of Balatro. Original sounds and music only.
- Consider animations and music alongside simulation when comparing Rust/WASM and pure TypeScript. Technology decision remains pending comparison.

## Proposed sound palette (mapping subject to owner review)
Fire: warm metallic dang; Electric: bright ding/dang; Ice: resonant duang; Water: hollow dung/dong; Physical: dry bonk. These are proposed assignments of owner sound examples, not recorded assets.
Use original pitched samples or synthesis; pitch progression per resolved hit, bounded audible range, reset at sequence boundary, distinct reaction/critical cues. Avoid clipping or excessive simultaneous voices. Keep music independent from game logic and SFX, with independent volume/mute controls. Mobile browser audio starts after user gesture; suspend/resume appropriately on background/foreground. No copied soundtrack or samples.

## Proposed presentation architecture
Core resolves deterministic ordered events; UI playback consumes immutable event list. Animation/audio scheduling never changes simulation outcomes or RNG. Fast mode plays readable staggered impact events; instant mode compresses visual events and plays summarized audio rather than flooding voices. Aggregate long trigger chains without changing actual combat. Disable input during playback where needed; offer skip/reduced motion.

## Proposed feasibility comparison
Compare equivalent Rust/WASM and TypeScript engines on identical seeded commands and exact numeric fixtures including 10^23, 10^24 and larger; use BigInt/BigUint or explicit large-number abstraction, canonical decimal-string serialization, explicit rounding. JS Number cannot represent all integers in this range exactly. Compare startup/download, engine computation, serialization and bridge overhead separately from UI; then measure end-to-end animation frame pacing, audio scheduling, touch latency and background/resume on mobile. No speed claims without measurements. Test sustained chains with bounded event queues. Numeric display scientific notation for large values; no outgoing gameplay multiplier cap.

## Status
Experimental synthesized audio and benchmark implemented in SPIKE-002; production audio design and device validation remain pending. Production engine decision pending Q133/Q141 Android device verification.

See [layout and UI](17-layout-and-ui.md) for approved Q177–179 and Q239 equipment sounds, speed settings, aggregation and reward playback.

## Combat Alpha victory presentation (owner-confirmed playtest direction)
Celebrate raid success with a dedicated earnings popup and original synthesized musical feedback. Animate existing reward categories sequentially, then total and resulting balance; instant mode shows complete summary immediately with brief optional cue. Music and SFX obey their independent controls and user-gesture unlock. Presentation is skippable and never credits rewards itself. No copied songs or samples.

## Raid impact and status feedback (v0.3, owner direction)
Historical v0.3 requirements captured 2026-12-30; initial implementation merged in PR #14. The following post-v0.3 refinement supersedes conflicting cues. These effects are presentation-only and must be driven by resolved structured combat events, not inferred from preview or animation timing.

| Event | Required visual feedback |
|---|---|
| Enemy takes a hit | Shake the affected enemy illustration briefly and flash that illustration red briefly. Show its actual resolved damage number and counting progression in sequence. Other enemies must not shake merely because a different target was hit. |
| Critical hit lands | Add a short screen shake to the ordinary enemy-hit reaction and make the critical damage distinguishable. Trigger on a landed critical, not merely a queued critical or a card cancelled by a reaction kill. |
| Frozen | Briefly dim the screen on a freeze event. Exact distinction between player freeze and enemy freeze cues remains TBD; keep frozen status legible. |
| Burn | Display orange-red gradients at the left and right screen edges while player Burn is active (Q289 refinement). Enemy Burn remains locally indicated. Do not confuse Burn with red danger warnings. |

Keep the baseline raid background black. Do not let visual overlays obscure card controls, HP, targeting or debuff text. Animate actual event ordering and resolved values, including reaction kills and wave transitions; never invent intermediate damage or alter the engine result. Preserve existing original musical impact sounds and independent volume settings. Respect 0.5x/1x/2x/instant; instant and reduced-motion modes omit shaking and animated counting, retaining readable static values/status cues. Avoid rapid strobing, full-screen red flashes and excessive shaking; proposed bounded, short effects, exact duration/intensity TBD through playtest. The owner-approved v0.2 earnings popup stays unchanged.

## Impact and enemy HP refinement after v0.3 playtest (2026-12-30)
Owner reports existing attack feedback lacks punch, damage text covers enemy illustration, and HP bar decrease is not smooth. Preserve existing local red flash/shake, landed-critical screen shake, Frozen dim and Burn edge cues.

Required: damage numbers become visibly larger during each impact sequence; position in dedicated free space beside/above the affected avatar, never over its illustration, intent, HP or another target. Enemy HP bar itself contains legible remaining/max HP and smoothly decreases following actual resolved damage. Sequential attacks use exact event values, not prediction.

Proposed playback choreography (timing and scale subject to visual review):
1. Start from displayed pre-hit HP and existing fill.
2. Land the resolved hit, show the exact damage beside its target; grow number with bounded scale (e.g. 0.9x to 1.35x), with a stronger emphasis for landed criticals. Distinguish growth in size from changing the damage value; do not invent damage or apply an extra multiplier.
3. Set remaining/max HP label to resolved post-hit HP; animate fill from previous to new fraction, optionally retain a short contrasting lost-HP trail. Numeric label is readable throughout; use contrasting text over both filled/unfilled portions.
4. Complete the transition or intentionally aggregate long chains before next impact, then clear transient number. Wave transitions must not animate damage against the wrong enemy; final HP matches simulation exactly. Use exact integer event data for number/HP, clamp display fraction, no gameplay rounding changes.
5. Respect 0.5x/1x/2x; instant/reduced-motion shows static resolved values and final bar without shaking, scaling or tweening. Prevent overlap at large-number formats and narrow landscape heights. Retain original audio and reward popup unchanged.

![Hit sequence reference](ui-concepts/hit-sequence.svg)

Documentation only; no animation implementation or acceptance claim.

## Incoming player feedback (Q286–289, owner accepted)
These are presentation classifications only, never new attack mechanics, critical chances, penalties or damage modifiers.

| Condition | Required feedback |
|---|---|
| Q286 ordinary incoming hit | Severity-dependent impact (C), growing exact damage number near player HP, smooth HP drain from pre-event to post-event HP. Minor hits use subtle emphasis; ordinary hits below heavy threshold do not use full heavy-hit shake/flash. |
| Q286 debuff application without damage | Minimal feedback (A); show status icon and actual stack change beneath player HP; long press/hover/keyboard reveals exact localized status name (RAID-UI-18 supersedes permanent text). No damage number, HP drain or heavy-hit shake unless a separate damaging event actually resolves. |
| Q286 landed critical or heavy HP loss | Physical impact (B): brief bounded screen shake, red edge flash, growing damage numeral, smooth HP drain and distinct stronger incoming-hit sound. A critical flag must come from an actual resolved event, not invented for existing enemies. |
| Q287 D heavy hit | A single resolved damaging hit removes at least 25% of maximum HP OR at least 40% of current HP immediately before that hit. Inclusive thresholds; use actual HP lost after mitigation and clamp at available HP, not theoretical overkill damage. Actual landed critical always receives heavy feedback even below thresholds. |
| Q288 D low HP | At or below 30% of maximum HP show a gentle slow breathing red gradient around all four screen edges; below 15% intensify it, without rapid flashing. Stop on recovery above 30% or exit from active raid. |
| Q289 C simultaneous Burn and low HP | Burn uses orange-red left/right edges; low HP uses breathing red top/bottom only while both active. When Burn clears, low HP returns to all four edges; when low HP clears, preserve Burn sides until stacks clear. |

Use exact integer comparisons (loss*100 >= maxHP*25 OR loss*100 >= preHP*40; HP*100 <= maxHP*30; HP*100 < maxHP*15), never floating conversion of astronomical HP. Apply only to valid living pre-hit state. For HP playback consume structured resolved pre/post/max HP, source/target, damage, actual loss, status deltas and critical metadata in sequence. Existing event schema may require extension; do not parse localized logs to infer outcomes. Periodic/reaction damage also animates actual HP loss; applying heavy threshold to a damaging tick/reaction is a proposed consistent default, not a new mechanic. Healing updates HP and warnings immediately in event order. Multi-hit thresholds are per hit, not accumulated round damage. Zero loss must not create false damage. Keep status icons, stack counts and HP visible; exact localized status names available on inspection. Use independent bounded overlay layers, non-intercepting controls and no rapid strobe; transient heavy flash must not permanently replace persistent conditions. Instant/reduced-motion uses static gradients and exact values/status labels, without shake, breathing, scaling or drain animation. Existing outgoing critical behavior and victory popup remain unchanged. Exact timing, intensity, audio timbre and transition handling are playtest parameters; see T43. 

![Incoming player feedback storyboard](ui-concepts/player-feedback.svg)

## Critical-HP music layer (owner addition)
When music is implemented, add original slow breathing audio as a background music layer during the intensified critical-HP state (below 15% maximum HP, Q288). Respect independent music mute/volume; fade in/out on state transitions, no repeated restart or overlapping breathing voices on each hit. Stop on recovery out of critical HP, raid exit, defeat or background suspension. Breathing remains distinct from incoming-hit SFX and Burn cues. Exact timbre, cadence and fades are proposals for audio playtest. This is future music scope, not required to synthesize in the next raid presentation increment. No gameplay effect.

## AV-002 (Q293–299)
Actual player healing pulses green edges; enemy healing local only; no pulse at full HP. Electrical direct/reaction/actual future electrical tick damage gets restrained white pulse, shared monotonic two-second cooldown, no queue or delayed flash. Shock application alone is not damage. Suppress flash in instant/reduced motion; normal audio and numbers unaffected. Small damage pop; medium/heavy/critical count up through a few increasing exact whole-number milestones, squash/stretch each step, grow font, final exact damage holds briefly then fades (medium floats slightly). No fake intermediate HP changes. Incoming heavy thresholds from AV-001 remain. Shield ripple/metallic cue for actual minimum-damage block; distinguish ordinary one damage from mitigation; avoided/intangible/dodge uses brief zoom-out and elastic return, no HP loss, local accessible label. Do not invent defensive mechanics. No rapid full-screen whiteout; motion preference and speed respected. Critical-HP breathing music remains deferred.

## AV-003: stronger incoming impact and defensive distinction (Q319)
Owner reports incoming hits feel too weak and approves visual demonstrations of stronger incoming/blocked/intangible/dodge feedback. Choreography: anticipation (brief attacking zombie lunge for actual attack events) → resolved impact → recovery. Use attacker identity from structured events, no invented attacker for Burn/reactions. Keep exact event-ordered HP drain and readable damage, severity-dependent squash at every numerical step (AV-002). Use whole-number BigInt milestones per Q305, not fractional tenths.
| Outcome | Feedback |
|---|---|
| Light actual loss | Brief red edge pulse, small impact sound and exact damage pop |
| Medium actual loss | Stronger red pulse, brief bounded jolt, spongey count-up |
| Heavy or actual landed critical | Pronounced red edges, directional recoil/shake, bass-heavy impact cue, larger stepped number |
| Minimum-damage block | Solid abrupt shield ripple/impact, brief small recoil, metallic clang, localized BLOCKED and actual -1 loss; HP changes exactly by resolved loss |
| Intangible | Zero loss; brief zoom-out and elastic return, ghostly fade, localized INTANGIBLE, ethereal whoosh |
| Dodge/evasion | Zero loss; brief sideways zoom-out and elastic return, localized DODGE or actual outcome, quick air swish |
Do not classify all 1-damage events as blocked; require actual mitigation metadata. Do not invent immunity, evasion, dodge, critical chances or attack effects. Zero-loss avoidance uses actual outcome metadata and unchanged HP, never red damage flash. Existing heavy thresholds (>=25% max OR >=40% pre-hit HP, actual critical), low HP/Burn layering, actual healing green cue, shared 2-second electric cooldown, speed/audio settings and reduced motion safeguards remain. Medium boundary, exact durations/scales, audio timbre and intensity are tunable proposals. No audio demonstrated in owner preview; actual audio acceptance pending. Instant/reduced motion uses static outcome labels and exact HP with no zoom/shake/flash. No rapid strobe, no input interception, no simulation change. Preserve prior reward flow.

## AV-004: enemy action motion (Q320)
Owner requires visible enemy movement when attacking, with distinct motion profiles for different zombie types. First implementation uses a simple local avatar shake as universal fallback for all zombies; this supersedes mandatory lunge in AV-003 until individual profiles are approved. Shake the attacking avatar only, immediately before resolved impact, then return to rest; keep names, HP bars, status and target outline stable. Incoming player impact remains separate and follows AV-003. Use structured attacker instance ID and wave identity from resolved action events, not display names or inferred damage source. No attack motion for skipped/frozen actions, dead enemies or independent Burn ticks. For blocked/avoided attacks still show actual attacker action before defensive outcome. Speed settings apply; instant/reduced motion suppress movement, retain readable outcome. No additional RNG, action, hit, damage or timing change in simulation. Exact shake amplitude/duration are tuning parameters.
Future enemy-specific profiles keyed by stable enemy archetype and action kind; missing profile falls back to shared shake for actual attack. Existing Alpha archetypes: Kitchen, Leaky, Faulty, Drawer; Plumber concept not yet implemented. Unique animations, including non-attack intents, to be defined individually in owner interview; no new attacks or abilities implied. See tier registers 25–27 for current individual motion decisions.

## AV-004 archetype profiles
Individual profiles are owned by the tier registers: Kitchen (Q321 C) and Leaky (Q325 B) in 25; Elite in 26; Boss in 27; unclassified concepts in 24. Missing profiles retain shared shake.
## AV-005 card attack choreography (Q322 E)
Each actually executed card is visually identified as attack source: ordinary card shrinks and launches toward its actual resolved target; exceptional/critical card briefly enlarges/showcases then launches. Exceptional cutoff and timings TBD; no invented critical or damage. One at a time in actual executed sequence, including reaction-only kills and wave retargets; synchronize with status, reaction and damage events. Keep original hand slots reserved until entire attack animation chain completes, including associated equipment effects and wave transitions, then animate surviving cards closing gaps once. Unexecuted cards remain; preserve identity, selection, scroll anchor and exact simulation. See RAID-UI-23. Instant/reduced motion static final arrangement.
## AV-006 equipment activation attribution (Q323 D)
Only eligible active equipment that actually contributes to a resolved event receives feedback. Show contribution (e.g. multiplier, flat addition, mitigation, counter milestone, heal, execute) using structured per-instance event data and actual applied parameters, in resolved order; duplicate copies each identifiable. Arrh9 explicitly electrical hits/reactions: electrical glow and multiplier pop per contributing instance, no activation solely for Shock application or target being Shocked. Do not depict separate hits from multiplier stages; preserve final exact BigInt rounding and existing stacking. Gear-specific visual/audio personality accepted; proposed profiles: Wedding Rings golden shimmer, Frying Pan metallic critical vibration, Lid shield ripple, Meatball Hammer impact/milestone, Legendary Hammer thunderous pulse, Walkie Talkie area radio signal, Bag of Fruit green heal pulse. Audio/timings and energy travel per item tuning proposals; respect shared electrical flash cooldown, motion/audio settings, bound feedback for large duplicate counts without hiding attribution. No simulation, RNG or balance change.

## Status terminology reconciliation (Q338–339)
AV-001–006 status feedback applies according to actual condition category (28–31). Elemental debuff application is distinct from derived status creation/expiration and instantaneous reaction events; no generic damage or extra trigger. Preserve existing effects and motion safeguards.

## Q343 Arrh9 feedback refinement (owner report)
Owner reports R9 feedback remains weak with three equipped copies. Current Alpha gearFeedback generic scale and brief simultaneous contribution tags lack distinctive electrical energy and causal link to target. Proposed stronger profile: each eligible instance visibly lights in equipped order, shows actual multiplier and sends a restrained local electrical connection toward the executing card/target, final actual damage impact follows. Distinguish duplicate copies without fake intermediate hits, no repeated full-screen flashes; shared 2s electric flash cooldown and motion/audio preferences unchanged. Exact choreography and sound pending owner choice Q343. No damage/balance change.

## Q343 accepted: equipment-wide feedback
Owner clarifies weak gameplay feedback affects all gear, not only Arrh9. D hybrid approved, B sequential when effects are chained. Distinct equipment personality and visible causal link to actual resolved contribution; independent simultaneous contributions may animate together, true ordered/dependent chains animate sequentially in resolved order followed by actual impact. Do not imply false dependency or extra damage events; exact arithmetic, equipment order, RNG and save semantics unchanged. Item-specific styles in AV-006 remain tuning proposals except approved Arrh9 electrical direction. Respect reduced motion, playback speed, audio controls, shared electrical flash cooldown and bounded duplicate feedback. No runtime authorization.

## Q343 simplification (owner correction)
Use one shared gear activation feedback profile for all equipment initially: visible glow, brief scale/pop and actual contribution label; independent effects may play together, actual chained contributions sequential in resolved order, followed by actual outcome. D/B remains timing principle, not a mandate for bespoke effects. Prior per-item personalities, electrical discharge paths and dedicated sounds are future polish ideas only; no new mechanics. Keep exact damage, bounded playback, reduced motion and audio preferences.

## Q346 C approved: attack choreography
Scale anticipation, brief visual-only hitstop, recoil and impact release by actual attack strength. Preserve exact event order (including reactions before direct hits), speed/instant/reduced motion, actual damage and HP. Ordinary attacks quick; exceptional attacks receive emphasis; no simulation pause or extra damage. Exact pacing, severity thresholds, SFX and chain budget pending interview. Visual feedback must be understandable with audio muted; sound reinforces synchronized activation and impact. See attack-impact-v034.svg.

## Q347 D approved: attack rhythm
Ordinary consecutive attacks accelerate; significant actual outcomes receive emphasis. Reset pacing when chain breaks or actual target changes (including new wave). Exact chain-break detection and timing tuning pending. Animation speed zero bypasses all visual delays/hitstop; no simulation changes. Q348 owner proposes outcome typography: execute slash, critical heavy bold text, Burn small text; precise treatment pending. Distinguish actual execute from ordinary lethal damage.

## Q348–350 accepted: outcome typography and impact
Q348: normal clean readable pop; critical heavy bold typography with size expressing magnitude independently of type; execute diagonal slash on actual resolved loss only for actual execution; Burn compact orange rising number; blocked compact shield treatment; reaction distinct colour/effect/name. Q349 D: dynamic critical impact based on actual magnitude, Bonk foundation with compressed text burst, abrupt recoil, bounded visual hitstop and elastic recovery. Q350: six distinct reaction identities: Overload orange electrical burst; Thermal Shock warm glow then abrupt icy contraction/fracture (owner delegates redesign); Shatter violet-white ice fragments; Steam silver vapour; Electrocution yellow arcs; Deep Freeze cyan frost crystals. Non-damaging reactions show actual status/stack changes, never fake damage. Proposed synchronized original sounds respectively crack-pop, thermal crack, crunch, hiss, buzz and crystalline crack; exact tuning pending. Preserve actual event order, speed zero/reduced motion bypass, existing shared electrical flash cooldown, no new mechanics. Q351 enemy defeat feedback next.

## Q351 D approved: defeat feedback
Shared basic collapse/fade enhanced by actual killing source and severity. Overkill uses exclamation prefix (e.g. ! 126) on resolved attack amount, forceful recoil/burst and heavier collapse; preserve exact HP loss separately and existing reward semantics, no new overkill threshold approved. Actual execution uses a very fast clean katana-like slash, diagonal number split and disappearance; no prolonged wind-up or death animation. Ordinary lethal hit never receives execution treatment. Burn kill fading embers; reaction kill retains actual reaction identity. Reserve enemy layout position until defeat playback ends, preserve actual event order and target retargeting, speed zero/reduced-motion bypass. No new mechanics. Exact timings and overkill presentation threshold pending.

## Q352–353 accepted: wave arrival and sound identity
Q352 D refinement: brief localized wave announcement overlaps new enemy slide-in, so player attention need not track persistent wave text; boss entrance additional emphasis, queued attacks resume promptly with rhythm reset, zero animation speed immediate. Q353 D hybrid sound: original physical impacts plus arcade amplification and occasional comic accents; severity expressed by envelope/timbre/weight rather than loudness alone. Owner proposes weaker sound volume at lower player HP; exact affected audio buses, thresholds, intensity and fades pending Q354. Preserve independent SFX/music controls, mute, readable visual equivalents, bounded concurrency and deferred critical breathing music. No new combat mechanics.

## Q354 D accepted: HP-dependent audio and breathing
Quieter and slightly muffled ordinary combat audio at low HP, important warning cues remain clear. Owner explicitly requires breathing intensity to follow actual player HP; this refines earlier deferred critical-HP breathing direction. Proposed onset at <=30%, progressively stronger below 15%, smoothly interpolated intensity/cadence and attenuation; intermediate bands and exact mix remain tuning proposals. Single original breathing layer, no restart per hit or overlapping voices; fade on recovery, defeat, raid exit and suspend in background. Respect independent audio preferences and mute; breathing bus ownership pending Q355. No gameplay effect or runtime authorization.

## Q355–357 accepted: audio routing, rhythm and rate limits
Q355 A: breathing uses SFX channel initially; owner prefers atmospheric music routing in future but avoids added complexity now. Q356 D: ordinary consecutive attack pitch rises with subtle cosmetic variation; reset on chain break or target change; preserve heavy critical bass, low-HP attenuation and combat RNG independence. Q357 B refinement: simultaneous equipment activations combine into one audio cue; internal maximum trigger count per second prevents sound spam. Rolling one-second window proposed, exact per-category limits pending Q358. Suppressed sound never suppresses visual attribution, delays combat, or affects mechanics. No runtime authorization.

## Q358 approved: provisional audio rate limits
Rolling one-second per-category trigger budgets: equipment 3, card movement 5, ordinary impact 6, elemental reaction 3, critical/execution shared 4; wave arrival once per wave, breathing single continuous layer. Merge simultaneous equipment sounds under Q357. Excess cues dropped, never deferred or queued; visual feedback and combat resolution unchanged. Preserve mute and HP-dependent mixing. Tune from gameplay; no runtime authorization.

## Q359–360 accepted: clustered feedback and readability priority
Q359 D+C: adaptive collision avoidance, distinct close lanes for direct/reaction/status feedback; preserve one local cluster per card/target, not widely scattered labels. Gear attribution remains at actual gear, optionally echoed near impact; older labels may fade faster, complete event log retained. Q360 B: presentation readability takes precedence over strict event-by-event visual playback; emphasize enemy defeat and new wave arrival, group compatible related effects and adjust emphasis/timing without changing simulation order, actual damage, target/wave identity, HP/status truth, or implying unexecuted events. Do not show new enemy before actual defeat/advance; retain causal boundary between targets. Instant speed bypass. No runtime authorization.

## Q361–362 accepted: summaries and discovery
Q361 A: no post-attack summary during combat; aggregate statistics only in victory popup. New equipment discovery exceptional. Q362 D+C: integrate first-time equipment collectible reveal into existing loot/victory presentation, normal presentation for duplicates. Reveal only actually acquired/discovered items, respect discovery persistence and existing reward semantics. No extra blocking popup. Exact statistics and reveal choreography pending tuning. Q363 next: combat playback budget. No runtime authorization.

## Q363 D approved: adaptive playback budget
Compress secondary effects and overlap compatible animations when complexity grows; preserve meaningful critical impacts, executions, defeats and wave arrivals. Proposed soft target ~3.5 seconds for complex five-card sequence at normal speed, not a hard cutoff. Scale budget and animation timing with existing player animation speed setting; zero speed bypasses all visual delays and hitstop. Do not introduce new speed options merely from illustrative examples. Preserve actual outcomes and simulation semantics. Exact timing subject to playtest. Q364 combo activation next.

## Q364 accepted: icon-only combo activation
When actual rank/element combo qualifies, briefly pop corresponding icons above selected cards with brief card glow before or overlapping launch. Both categories visible when both qualify; no text banner or separate ceremony. Matching rank equality, ascending/descending direction, consecutive rank sequence and corresponding element symbols are proposed iconography; reuse existing icons where suitable, preserve accessible labels and actual combo preview names/bonuses during selection. No false combo activation, no delay at zero speed, respect adaptive playback budget and reduced motion. No runtime authorization.
