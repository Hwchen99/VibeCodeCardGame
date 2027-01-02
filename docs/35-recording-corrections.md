# v0.3.6 recording correction / PR22

Q377–380: Physical base damage 150% of equal-rank elemental baseline; original elements determine committed combos. Q381 and actual conversion gear/upgrades deferred. One Pass tap transfers selected cards to discard; End Round confirms. Live combo icons and subtotal; growing wave and slide-in; accelerating counter and synchronized final accent; distinct reaction, critical and overkill typography; split-art execution. Shorter gear waits and stronger layers implemented. Full timeline coordination, artwork sizing, device visual/audio/haptic acceptance and additional browser gates remain open.

Combat Alpha 53241536115 at 71bab28: build passed, 57/60 tests passed. Corrected three outdated Physical fixtures without removing passive or save assertions. At this historical checkpoint fresh CI and merge/deploy were pending. Prepare all docs/code/tests before creating a requested PR; existing PR receives a single staged fast-forward. Cancel superseded same-PR runs through workflow concurrency.

[Decisions](07-decisions.md) · [Requirements](03-requirements.md) · [Tests](05-test-plan.md) · [Gallery](ui-concepts/README.md) · [Ownership](33-source-ownership.md).

CI head 02aecc8: Mobile WASM 53242471073 passed; Combat Alpha 53242471086 failed transient Overload selector after Node checks. Explicit single Fire fixture now asserts actual engine Overload before browser playback and records animation identity, geometry and duration before attack; retains cluster and saved-state assertions. Timeout cause not yet conclusively established.

## Final PR22 evidence and v037 handoff
PR22 merged 2027-01-02 at final PR head `943d23f10b76059b6db2f130081385acfc56b423deea2d067638b3a3f4b3fe56`. [Combat Alpha 53243756347](https://github.com/Hwchen99/VibeCodeCardGame/actions/runs/53243756347) and [Mobile WASM 53243756273](https://github.com/Hwchen99/VibeCodeCardGame/actions/runs/53243756273) completed successfully. Earlier failures above are historical; no actual-device, Android installation or visual/audio/haptic acceptance inferred. Single-tap Pass enters editable discard selection; End Round commits. Q381 deferred. Q382–401 art/laboratory design follows in [36](36-art-collectibles-laboratory.md), not in the v036 runtime.
