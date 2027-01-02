# Game flow, encounters and progression
ID: FLOW-SPEC-001 | Revision 0.2 | 2026-12-30 | Owner-confirmed direction; unresolved values TBD; implementation pending.

Zombie heist with dark comedy and scavenged household items (Legendary Frying Pan, Plastic Bag, Squishy Rubber Slippers). Raid zombie-infested locations, return home, automatically heal/restock, edit deck and gear, shop, then enter next raid. Linear progression, eight Chapters; small, big, boss raids. Optional skip rewards, no farming. Boss modifiers challenge particular builds; advance warning proposed. Continue into endless after victory and unlock separate endless mode.

## Encounters
Solo, groups and waves. HP, remaining/spent cards, equipment counters, player debuffs, queued sequence and round counter carry across waves. MVP objective is enemy elimination; alternative objectives deferred. Standard locations randomized within difficulty tiers; player chooses locations in Endless. Enemy intent reveals category attack/debuff/self-buff/heal, not exact amount. Unlimited rounds by default; bosses can impose limits, escalation and counters to healing. Infinite healing acceptable against normal raids. No defensive cards; survival comes from attacks, debuffs and gear. Boss restrictions and selected resistances. Full HP and cards restored at home. Defeat/fallback exact contract TBD.

## Saves and progression
Casual retries current encounter without limit; Classic save/resume but permanent death. Current encounter checkpoint only. Achievements and content unlocks persist; no permanent account stat upgrades; run-scoped upgrades are permitted via crates. Seeded reload, stable saves and transactional rewards proposed. Export/import candidate; cloud sync later if approved.

See [combat](20-combat.md), [economy](19-economy.md) and [catalogue](13-content-catalogue.md) for enemy concepts.

## Confirmed decisions and implementation notes
- Q163: Enemy theft temporarily disables an equipped item until thief defeated.
- Q164: Selected enemies carry equipment obtainable upon defeat. Owner example: Drawer Zombie boss carries Painter Set; exact loot components, effects and drop rules TBD.
- Q165: Enemies cannot directly permanently destroy player equipment.
- Q172: Theft target is ability-specific; random if unspecified (owner wording "Left random if not specific" interpreted as leave random).
- Q176: Enemy equipment drop guarantees/probabilities depend on enemy and item.
- Q198: Endless Mode offers increasingly powerful and exclusive upgrades.
- Q220: Starting currency balance depends on selected starter package.
- Q231: Raid-earned rewards credited only after successful raid completion, including individual enemy rewards.
- Q232: Failed or abandoned raids pay no rewards, including Casual retries.

## Terminology correction (owner, 2026-12-30)
Chapter replaces Ante in all active player-facing terminology and future design documents. Existing eight-stage structure and small/big/boss raids unchanged. Hierarchy: Chapter → Raid (named area) → Wave → Round. Alpha currently represents one provisional Chapter 1 with scenario-specific encounter labels; final location names remain TBD. Display current and total waves from encounter definition, with completed/current/upcoming segments. Do not invent campaign progression.

Named enemy records are owned by [Normal](25-normal-zombies.md), [Elite](26-elite-zombies.md), [Boss](27-boss-zombies.md), and [shared enemy mechanics/unclassified concepts](24-enemy-mechanics.md). Encounter structure and progression remain here; tier-specific rules beyond existing owner decisions TBD.


## Implementation navigation (PR20)
Raid and future progression ownership, current code paths, related visual references and verification are indexed in [source ownership](33-source-ownership.md). Current feedback acceptance is tracked in [audit](32-feedback-acceptance-audit.md); existing gameplay rules and content approvals are unchanged.

## v0.3.5 owner playtest corrections
See [correction register](34-playtest-corrections.md) for current requirements FR-089–092/T71–74, subsystem visual references and implementation/verification status. Existing mechanics and approved design remain authoritative.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged on 2027-01-02. [Recording correction register](35-recording-corrections.md) owns v036 evidence: Q377–380 and single-tap Pass into discard (End Round confirms), superseding Q376. Prior notes remain historical; v037 approved design is in [36](36-art-collectibles-laboratory.md). No new mechanics or production engine approval.

## v037 laboratory isolation
Safehouse Settings → Developer Tools → Combat Laboratory and standalone page share the same isolated controller; returning preserves the safehouse/live raid state. Fixtures, restart/replay, controlled RNG, tuning profiles and diagnostic exports cannot grant discoveries, loot, rewards or progression, or mutate live saves. Q391–400 are diagnostic features, not new gameplay modes or campaign rules. See [36](36-art-collectibles-laboratory.md).
