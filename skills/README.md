# Repository agent skills
These are version-controlled workflow instructions, not game rules. Read AGENTS.md first. Agents must explicitly load the relevant SKILL.md when performing its task; this portable directory does not assume automatic skill discovery by every agent or IDE.

| Skill | When to use |
|---|---|
| [content-intake](content-intake/SKILL.md) | New weapons, gear, cards, enemies, sets, crates, upgrades |
| [design-change](design-change/SKILL.md) | Grilling sessions, corrections, general mechanics and document routing |
| [implementation](implementation/SKILL.md) | Approved feature implementation, tests and PR delivery |

Authoritative gameplay values remain in docs, not duplicated in skill files.

## Modular ownership navigation
Use docs/33-source-ownership.md for current code and subsystem gallery paths. Update relevant visual references, requirements, tests and ownership with any changed approved design.

## Repository-wide documentation gate
All skills follow the mandatory tracked-Markdown inventory and impact review in AGENTS.md and docs/08-governance.md. Include root, hidden directories, Alpha, numbered docs, gallery index and skills; record updated/unaffected files and historical/superseded statements in the current audit. Verify the actual feature branch and PR/test evidence before delivery.
