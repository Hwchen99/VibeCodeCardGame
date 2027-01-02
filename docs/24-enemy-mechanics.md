# Shared enemy mechanics and content governance
ID ENEMY-SPEC-001 | Revision 0.1 | 2027-01-01 | Draft register structure; existing owner decisions preserved.

## Register structure
Normal, Elite and Boss are separate content registers (25, 26, 27). This shared document defines record conventions and cross-tier rules. The master catalogue 13 indexes records; encounter progression remains in 18, combat resolution in 20 and shared presentation in 10. No new tier bonuses, spawn rates, difficulty rules or mandatory elite encounters are implied by this split.

## Record standard
Every enemy gets a stable archetype ID distinct from a raid instance ID, name, tier, design/implementation status, mechanical description, flavour (TBD if unapproved), encounter availability, HP/damage parameters, intent/action list, triggers and targeting, status/resistance rules, special abilities, rewards/loot, visual/avatar and action-specific motion, sound, open questions and tests. Clearly mark provisional Alpha parameters; never infer production balance from a fixture. Archetype-specific details belong only in its tier register. Unclassified concepts remain in a holding section below until tier approved; do not invent a tier to complete a table.

## Shared behaviour
Follow 18/20 for intent, wave carry, targeting and resolution; 21 for theft/temporary transformation. Enemy theft disables equipment temporarily; no permanent enemy equipment destruction (Q163–165,172). Equipment loot depends on the individual enemy (Q164,176). No blanket new resistance or elite modifier. Reward timing follows Q231–232. Preserve existing engine and save IDs; documentation identifiers are not a migration authorization.

## Presentation
AV-004 owns general animation contract: actual attack uses its archetype-specific profile or simple local avatar shake fallback (Q320). Attack motion precedes actual player impact; no movement for skipped/frozen/dead actions or independent periodic damage. Special action profiles defined separately. Each record owns its unique motion; keep names, HP bars, statuses and target marker stable. No invented attacks, elements, damage or RNG. Respect playback speed and reduced motion. T58 covers shared contract; extend with specific profiles. Follow RAID-UI-24 for status display.

## Unclassified enemy concepts
### ENM-005 Plumber Zombie
Owner concept associated with Rusty Pipe/Broken Pipe (Q302–305). Tier, encounter placement, HP, attack/actions, resistances, loot probability/guarantee, flavour and sound TBD. Shared shake fallback if implemented without approved profile. No approved pipe swing or guaranteed drop. See weapon register 14.


## Implementation navigation (PR20)
Enemies ownership, current code paths, related visual references and verification are indexed in [source ownership](33-source-ownership.md). Current feedback acceptance is tracked in [audit](32-feedback-acceptance-audit.md); existing gameplay rules and content approvals are unchanged.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged 2027-01-02. See [35](35-recording-corrections.md): Q377–380, single-tap Pass into discard (End Round confirms), superseding Q376. The v037 approved design is in [36](36-art-collectibles-laboratory.md); no new mechanics or production engine approval.

## Q382–385 art and laboratory design
Q385 D: elite and boss classes receive distinct outline treatment; normal enemies use base art. Recognizable character silhouettes and selective colour. Ground reticle at feet/bottom of avatar remains stationary independently of art motion. Shared collectible inspection in Encyclopaedia; no combat changes.

Q390 D: shared zombie breathing plus occasional archetype-specific decorative idle movements. No mechanical effect; distinct from actual action profiles. Frozen/dead actors do not idle; target reticle and HUD remain stationary.

## v037 enemy art and test fixtures
Use actual archetype/instance identities, adaptive outlined artwork and category-specific cues, not inferred Legendary status. Q390 idle remains subordinate to actual actions; stationary ground reticle and HUD. Each lab actor has independently validated initial HP and supported statuses. Actual commands determine attacks and reactions. See [36](36-art-collectibles-laboratory.md).
