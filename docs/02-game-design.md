# Game design document
ID GDD-001 | Revision 0.1 | Design v0.7 | 2026-12-30
Status: Confirmed direction with provisional implementation details.

## Theme and loop
Zombie heist with dark comedy and scavenged household items (Legendary Frying Pan, Plastic Bag, Squishy Rubber Slippers). Raid zombie-infested locations, return home, automatically heal/restock, edit deck and gear, shop, then enter next raid. Linear progression, eight Antes; small, big, boss raids. Optional skip rewards, no farming. Boss modifiers challenge particular builds; advance warning proposed. Continue into endless after victory and unlock separate endless mode.

## Deck
All acquired card instances owned for run. Free deck assembly at home; size unrestricted (at least one proposed); duplicates allowed. Sell unwanted cards for gold. No defense cards or energy. Played cards enter spent pile; no automatic recycling. Unexecuted cards not spent. Retain up to five unplayed cards; other unplayed cards return to bottom of draw pile. Select and order up to five cards before committing. Pass freely. Provisional starting stats: HP 100, hand 8, deck 24, base damage 10–25; no final balance values yet. Refill and opening redraw TBD. Recovery through gear, including Recycling Bin destroyed after use; recovery not mandatory. Exhaustion allows existing effects and weak fallback (1–3 damage); exact restriction and stalemate policy TBD.

## Card attributes and sequences
Named attacks, rank, element(s), exact base damage, effect text; rarity hidden, no attack-type classification. Physical neutral. Dual-element cards apply both debuffs and may self-react. Rank domain, relation to damage, dual-element sequence matching and minimum sequence length TBD. Independent qualifying bonuses multiply, no compound perfect/slash chain, no sequence leveling. Whole committed sequence benefits. Individual card targeting. Early-kill bonus policy, retargeting and wave transitions TBD. Damage deterministic, no miss; equipment-only criticals, conditional or probability-based. Separate damage and debuff amplification; gear can add logical random effects. No ordinary outgoing multiplier cap; bosses may cap. Readable first eight Antes; astronomical endless numbers supported.

## Elements
| Element | Debuff | Function |
|---|---|---|
| Fire | Burn | Periodic damage, reduced healing |
| Electric | Shock | Amplifies incoming damage |
| Ice | Chill | Builds toward freeze/stun |
| Water | Drench | Reduces outgoing damage |
Same mechanics affect enemies and players, with asymmetric player safety guards. Player Ice freezes individual cards; avoid permanent lock. Incoming player amplification capped; exact cap TBD. No ordinary natural stack decay; remove through reactions, cleansing or combat end. Freeze must expire (duration and threshold TBD). Selected enemies/bosses may resist damage and debuffs.

Automatic reactions consume matching equal quantities of stacks, oldest eligible debuff first. Keep simple; gear can modify. Candidate names: Steam (Fire+Water), Overload (Fire+Electric), Thermal Shock (Fire+Ice), Electrocution (Water+Electric), Deep Freeze (Water+Ice), Shatter (Ice+Electric). Exact effect formulas, tick order and tie-break TBD.

## Equipment
One primary weapon and three universal slots initially. Duplicate equipment permitted. Five reserve slots proposed. Gear supplies passives, healing, block, criticals, recovery and rule changes. Resolve left to right; reorder before sequence (free positioning outside resolution acceptable). Item-specific and category synergies, modifiers and drawbacks. Plastic Bag grants one slot while occupying one; Backpack grants two proposed; expansion rewards candidate. Permanent, single-use, temporary/lifetime gear supported. Recycling Bin destroys itself after use; recovery count TBD. Nested triggers have per-item and global limits. Gear rarity visibility, overflow, evolution, curses and reserve swapping TBD. Example items are not final content definitions.

## Encounters
Solo, groups and waves. Enemy intent reveals category attack/debuff/self-buff/heal, not exact amount. Unlimited rounds by default; bosses can impose limits, escalation and counters to healing. Infinite healing acceptable against normal raids. No defensive cards; survival comes from attacks, debuffs and gear. Boss restrictions and selected resistances. Full HP and cards restored at home. Defeat/fallback exact contract TBD.

## Economy
Gold only. Fictional safehouse e-commerce storefront with thematic shopping categories; categories explain contents rather than arbitrary generic loot. Direct item listings and themed randomized crates; different packages may give all contents or selected rewards. No paid rerolls, refresh on progression; sell cards/gear; profitable resale allowed. Randomized upgrade rewards, selectable upgrade paths; avoid unique complex upgrade trees. Interest desired; automated bank/digital wallet lore proposed. Rate and cap TBD. Accepted ideas for backlog: shipping vouchers, memberships, cashback, lucky parcels, damaged packaging, flash sales, wrong deliveries, review bonuses. No real money or real-commerce integrations. Predetermined listing contents proposed to prevent reload rerolls.

## Saves and progression
Casual retries current encounter without limit; Classic save/resume but permanent death. Current encounter checkpoint only. Achievements and content unlocks persist; no permanent stat upgrades. Seeded reload, stable saves and transactional rewards proposed. Export/import candidate; cloud sync later if approved.

## Presentation
Fast card animation is a requirement. Adjustable speed and instant mode proposed. Logic independent from animation; clear card values and sequence previews; combat log candidate. Working title, art style, location order and starter packages/survivors TBD.
