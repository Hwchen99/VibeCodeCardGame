# Elemental debuffs
ID STATUS-ELEMENTAL-001 | 2027-01-01 | Existing rules reclassified
Four stackable elemental statuses: Burn (Fire, periodic damage before affected action and reduced healing), Shock (Electric, amplifies incoming damage including periodic and reaction damage), Chill (Ice, threshold converts only required stacks to Frozen), Drench (Water, reduces outgoing damage with ordinary minimum 1). No natural decay; reactions, eligible cleansing or combat end remove stacks. Player incoming amplification capped; freeze safeguards apply. Selected enemies resist as specified. See combat 20 for resolution order and 30 for reactions. Drawer Pen eligible only for these four types. Exact production coefficients TBD; Alpha fixtures unchanged.

## Modular ownership navigation
See [source ownership](33-source-ownership.md) for current implementation paths, gallery categories and verification. Existing approved content and deferred mechanics remain unchanged.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged 2027-01-02. See [35](35-recording-corrections.md): Q377–380, single-tap Pass into discard (End Round confirms), superseding Q376. The v037 approved design is in [36](36-art-collectibles-laboratory.md); no new mechanics or production engine approval.

## v037 presentation and lab selection
Burn, Shock, Chill and Drench remain the four stackable elemental debuffs; lab actor fixtures may select supported initial stacks through actual state validation. Shared art preview and tuning cannot add damage, change consumption/decay rules or fabricate reaction events. See [28](28-status-system.md), [36](36-art-collectibles-laboratory.md) and T76–77.
