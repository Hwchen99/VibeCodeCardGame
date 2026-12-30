# Combat resolution and elements
ID: COMBAT-SPEC-001 | Revision 0.1 | 2026-12-30 | Owner-confirmed direction; unresolved values TBD; implementation pending.

| Element | Debuff | Function |
|---|---|---|
| Fire | Burn | Periodic damage, reduced healing |
| Electric | Shock | Amplifies incoming damage |
| Ice | Chill | Builds toward freeze/stun |
| Water | Drench | Reduces outgoing damage |
Same mechanics affect enemies and players, with asymmetric player safety guards. Player Ice freezes individual cards; avoid permanent lock. Incoming player amplification capped; exact cap TBD. No ordinary natural stack decay; remove through reactions, cleansing or combat end. Freeze activates immediately and must expire; player freeze must leave several playable cards (proposed minimum three, or all if fewer available); duration and threshold TBD. Selected enemies/bosses may resist damage and debuffs.

Automatic reactions consume matching equal quantities of stacks, oldest eligible debuff first. Keep simple; gear can modify. Candidate names: Steam (Fire+Water), Overload (Fire+Electric), Thermal Shock (Fire+Ice), Electrocution (Water+Electric), Deep Freeze (Water+Ice), Shatter (Ice+Electric). Approved reaction effects: Steam weakens next outgoing attack; Overload, Thermal Shock and Shatter deal immediate damage; Electrocution amplifies next incoming attack; Deep Freeze advances freeze progress. Exact coefficients and tie-break TBD. Apply debuffs and resolve their reactions before direct card damage; if reaction kills target, consume current card and discard its remaining direct damage; next queued card retargets; Burn ticks before affected target acts. Shock amplifies all incoming damage, including periodic and reaction damage. Freeze consumes only threshold stacks; ordinary enemies may be repeatedly frozen, selected enemies/bosses resist. Drench reduces otherwise damaging attacks to a minimum of 1 (interpretation: applies to ordinary and boss targets; explicit blocks remain separate).

## Resolution boundaries
Precommit ordered sequence and targets; full sequence bonuses apply to executed cards. See [cards](16-cards-and-deck.md) for deck, fallback and sequence rules, [gear](15-gear.md) for equipment order, [game flow](18-game-flow.md) for waves and boss rules. Coefficients, rounding, exact trigger phases and safety budgets remain TBD. No ordinary outgoing multiplier cap; incoming amplification safeguards and selected boss overrides. Use structured events, deterministic RNG and exact integer arithmetic; production implementation pending.

## Confirmed decisions and implementation notes
See linked specifications and decision register for source decisions.

## Exact tenths and flat modifiers (Q301,303)
All combat HP, damage, healing, attack, flat mitigation and damage-event amounts use BigInt tenths (scale 10). Existing whole-unit constants multiplied by 10; percentages and counters unchanged. Ratio stages truncate toward zero at 0.1 precision; minimum ordinary landed damage remains 1.0 (10 units), explicit avoidance zero. Flat outgoing and incoming necklace adjustments after multiplicative stages before flat/percentage mitigation; pipe bonus after multipliers (experimental direct-hit interpretation). No integer currency scaling. Versioned old-save migration scales only combat quantities; avoid scaling reward, money or counters. UI formats exact decimal values, no Number conversion for large magnitudes.
