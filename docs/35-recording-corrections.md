# v0.3.6 recording correction / PR22

Q377–380: Physical base damage 150% of equal-rank elemental baseline; original elements determine committed combos. Q381 and actual conversion gear/upgrades deferred. One Pass tap transfers selected cards to discard; End Round confirms. Live combo icons and subtotal; growing wave and slide-in; accelerating counter and synchronized final accent; distinct reaction, critical and overkill typography; split-art execution. Shorter gear waits and stronger layers implemented. Full timeline coordination, artwork sizing, device visual/audio/haptic acceptance and additional browser gates remain open.

Combat Alpha 53241536115 at 71bab28: build passed, 57/60 tests passed. Corrected three outdated Physical fixtures without removing passive or save assertions. Fresh CI pending. No merge/deploy. Prepare all docs/code/tests before creating a requested PR; existing PR receives a single staged fast-forward. Cancel superseded same-PR runs through workflow concurrency.

[Decisions](07-decisions.md) · [Requirements](03-requirements.md) · [Tests](05-test-plan.md) · [Gallery](ui-concepts/README.md) · [Ownership](33-source-ownership.md).

CI head 02aecc8: Mobile WASM 53242471073 passed; Combat Alpha 53242471086 failed transient Overload selector after Node checks. Explicit single Fire fixture now asserts actual engine Overload before browser playback and records animation identity, geometry and duration before attack; retains cluster and saved-state assertions. Timeout cause not yet conclusively established.
