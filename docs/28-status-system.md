# Status system
ID STATUS-SPEC-001 | 2027-01-01 | Owner direction Q338–339
Status is the umbrella category for persistent combat conditions, not a synonym for debuff. Three categories: [elemental debuffs](29-elemental-debuffs.md), [reaction statuses](30-reaction-statuses.md), [special statuses](31-special-statuses.md). Instantaneous reactions are events, not statuses. Category defines eligibility for cleansing; no universal cleanse. Existing mechanics, integer arithmetic, status storage and v1 save format unchanged. Stable semantic category and status IDs are separate from localized display names. All application, consumption, expiration and cleansing emit actual status snapshots. UI shows all active statuses, not only elemental debuffs; distinguish icons, counts and duration, exact localized labels on inspection. Future gear may cleanse other categories with explicit eligibility. No new status mechanics approved by classification alone.
Drawer Pen targets only elemental debuffs (Q339). Highest stack count, random tie using deterministic RNG, independent copies in equipped order; no eligible status wastes activation. Trigger remains pending final confirmation (11 played cards proposed). Do not remove Frozen/Steam/Electrocution or future special statuses implicitly. See gear register.

## Environmental modifier ideas (owner, not approved mechanics)
Potential weather/place conditions: sunny day might increase Burn by ×1.1; rainy day might cause Electrocution; snowy day might cause Frost or reduce Fire attack power. These are exploratory examples, not approved parameters, new statuses or encounter rules. Source, scope, duration, integer rounding, stacking, UI warnings, counters and balance TBD. Do not implement or allocate runtime effects.

## Modular ownership navigation
See [source ownership](33-source-ownership.md) for current implementation paths, gallery categories and verification. Existing approved content and deferred mechanics remain unchanged.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged 2027-01-02. See [35](35-recording-corrections.md): Q377–380, single-tap Pass into discard (End Round confirms), superseding Q376. The v037 approved design is in [36](36-art-collectibles-laboratory.md); no new mechanics or production engine approval.

## v037 laboratory state and presentation
Select supported statuses independently for the player and each enemy, with applicable stacks/duration and actual category-specific validation. Instantaneous reactions are events, never initial persistent status entries. Unsupported special statuses and immunity/avoidance are unavailable, not fabricated. Use shared status art and real event traces; no change to existing rules, eligibility or saves. See [36](36-art-collectibles-laboratory.md), T77.
