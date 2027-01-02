# Reaction statuses and elemental reactions
ID STATUS-REACTION-001 | 2027-01-01 | Existing rules reclassified
Persistent derived statuses: Frozen (Chill threshold or Deep Freeze progress; enemy skips action then expires, player freezes individual cards with playable-card safety guard), Steam (weakens next outgoing attack), Electrocution (amplifies next incoming attack). Not primary elemental stacks and not eligible for Drawer Pen. Each retains existing consumption/expiration rules; no natural decay introduced.
Automatic reactions consume matching equal quantities of elemental stacks, oldest eligible first. Steam Fire+Water; Electrocution Water+Electric; Deep Freeze Water+Ice advances freezing; Overload Fire+Electric, Thermal Shock Fire+Ice, Shatter Ice+Electric deal immediate damage. Instant damage reactions are events, not persistent statuses; Deep Freeze itself is an event, Frozen is the resulting status when threshold met. Apply reactions before direct card damage; reaction kill consumes card and skips remaining direct damage. See 20 for shared resolution. No balance changes.

## Modular ownership navigation
See [source ownership](33-source-ownership.md) for current implementation paths, gallery categories and verification. Existing approved content and deferred mechanics remain unchanged.

## v0.3.5 owner playtest corrections
See [correction register](34-playtest-corrections.md) for current requirements FR-089–092/T71–74, subsystem visual references and implementation/verification status. Existing mechanics and approved design remain authoritative.


## Current baseline: v0.3.6 / PR22
See [recording correction register](35-recording-corrections.md) for current feedback, Q377–380 and two-step Pass. Prior acceptance evidence remains historical; no new enemy, status, conversion or upgrade mechanics authorized.

Q386 C: reaction artwork uses individually animated vector components, visual identities in [reaction art](ui-concepts/combat/statuses/reaction-art-v037.svg). No change to application, consumption, damage or persistent status rules.
