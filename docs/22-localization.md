# Language, terminology and content writing standard
ID LOC-SPEC-001 | Revision 0.3 | Owner-confirmed direction | 2026-12-30

## Purpose
Player comprehension is a gameplay requirement. A player must understand what a card or item does, when it triggers, and which outcomes it affects. Localization is more than translating words: keep terminology, mechanical meaning, tone, and layout consistent across languages. Owner clarification: RESX is not mandatory; resource format is an implementation detail.

## Writing rules
- Description 1 (mechanical): state trigger, eligible target/source, effect and conditions or limits; include reset/duration/stacking where necessary to understand the effect. Prefer concise active sentences. Never omit a restriction solely to shorten text.
- Description 2 (flavour): humour and lore separate from mechanical rules; preserve approved original wording, including Arrh9. Combat inspection remains mechanical only; home also shows flavour.
- Use one glossary term per mechanic; do not substitute near-synonyms that imply different triggers. Distinguish card play, direct hit, reaction damage, damage tick, round and wave. Do not imply critical chance, probability, price or damage values not supported by the current content definition.
- Keep player-facing numbers and effect parameters derived from authoritative mechanical data where feasible. A balance edit must update displayed descriptions and tests together. Examples and provisional values are not final approved balance.
- Prefer clear short labels, sentence case in prose, consistent button capitalization and punctuation. Do not force English word order on other languages. Preserve hidden rarity, discovery and information visibility rules.
- Proposed future enhancement: inspectable keyword definitions via accessible hover/hold or keyboard action; not an approved requirement to implement immediately.

## Controlled glossary
| Term | Meaning / usage |
|---|---|
| Chapter | Progression stage; replaces Ante in active player-facing text. |
| Raid | Encounter at a named area. |
| Wave | Group of enemies within a raid. |
| Round | Combat cycle; distinguish from wave or individual card play. |
| Combat Deck | Owned card instances selected for raid use. |
| Card Inventory | Owned card instances outside combat deck. |
| Draw pile | Cards available to draw; no future order disclosure by default. |
| Spent pile | Used cards; no automatic recycling. |
| Hit / Direct Damage / Reaction Damage | Source-sensitive terms; use the exact eligibility from combat and item specifications rather than treating these as interchangeable. |
| Critical Hit | Critical effect under approved equipment rules; not a generic powerful hit. |
| Burn / Shock / Chill / Drench / Frozen | Existing status names; distinguish Chill stacks from Frozen state. See combat specification for effects. |
| Equipment / Encyclopaedia / eShop | Consistent player-facing names. |

## Localization architecture
Separate simulation, mechanical parameters, localized descriptions and visual presentation. Use stable semantic keys and named or numbered placeholders; never build sentences by concatenating language fragments when order may differ. Stable IDs and save compatibility independent of text. UTF-8, Unicode-aware rendering, language-specific number/plural formatting, fallback to neutral English, no hidden information disclosure via translation. Validate placeholders, missing/duplicate keys, escaping and key parity across locales. Character budgets are design guidance, not truncation; inspect expanded strings on portrait and landscape, wrapping and font fallback. Do not treat source code-point counts as rendered widths or grapheme counts.

Alpha currently experiments with alpha/resources/Strings.resx and a restricted string-only XML build conversion to bundled JS without .NET. Existing migration covers initial raid HUD/actions only. JSON or another suitable format may replace it; no production format or engine decision. Remaining UI, card/item descriptions, logs, accessibility labels, errors and content need incremental migration. No translations claimed; language list and translation review process TBD. Preserve historical decision wording where appropriate.

## Illustrative mechanical copy (not final content approval)
- Frying Pan: Every third direct hit lands a Critical Hit. (Alpha provisional interval; verify exact trigger and variant rules.)
- Bag of Fruit: Recover 10 HP after enemy attacks each completed round. After 5 uses, transforms into a Plastic Bag. (Alpha provisional values; preserve actual healing restrictions/reset.)
- Arrh9: Multiply Electric damage by 1.5. (Alpha provisional multiplier; explicitly include qualifying electrical reactions, not Shock application strength.)

Before shipping any wording, compare it with the authoritative item register, combat rules and implementation. Examples above do not supersede those sources.

## Acceptance and development workflow
For each future implementation increment, review touched player-facing text against this standard. Test representative trigger/condition descriptions against executable mechanics; verify terminology, mobile fit, placeholder expansion, accessibility and unchanged simulation. Review translations with competent language reviewers before claiming localized release readiness. Do not block the current Alpha solely on untranslated future content; record migration coverage and residual gaps.

## Next raid increment: mandatory implementation scope (owner)
Migrate all touched raid HUD labels (compact Chapter/Round/area template, wave label, HP, currency, actions), status and incoming/outgoing feedback, accessible names and associated mechanical descriptions to semantic resource keys with localized full templates and actual structured event parameters. Keep exact BigInt values, stable IDs and source eligibility independent of wording. Do not parse rendered English logs for event classification. Implement neutral English fallback and build/test checks for required keys, placeholders, escaping and expanded mobile layouts. Use pseudo-localization or representative expanded Unicode strings to test wrapping, no clipped HP or blocked actions. Do not truncate mechanics. Audit the full Alpha string surface (home, deck, discovery, reward, errors, names/descriptions, logs, settings); record migrated vs pending keys. This increment requires working localization infrastructure and raid migration, not a claim of all languages or complete translation. No target locale beyond neutral English approved; resource format remains flexible. Maintain existing reward behavior/visual composition and approved flavour.

Q290: localize raid drawer navigation/settings and safehouse navigation/settings labels in the same increment. Shared preferences independent of display language. Language choice is offered only when supported locales exist; no translation list invented.

Q291 and status correction: retain visible localized safehouse navigation labels alongside icons, portrait stacked / landscape inline. Use semantic keys for drawer tabs and exact debuff/status names in long-press/hover/focus inspection and accessible names; stack counts/deltas formatted separately, no English-only tooltip strings.
