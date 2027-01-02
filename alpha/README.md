# Zombie Heist Combat Alpha
Experimental increment under Q280–285. Production engine approval remains deferred; all non-owner-approved numerical parameters are provisional. This is not a complete M2 acceptance or a release.

## Play
- Download the successful Combat Alpha Actions artifact (zombie-heist-combat-alpha-web), extract and open combat-alpha-offline.html in a modern browser; no server or network assets are required for that file. Local file storage and Android file-opening behavior vary by browser.
- Alternatively serve dist locally: from repo root run node alpha/build.mjs, then python -m http.server 8000 --directory alpha/dist and open http://localhost:8000.
- After successful Pages deployment, open the separate /alpha/ page. Existing index and comparison lab remain intact.
- Choose weapon, ordered gear, deck, seed, digital balance, scenario and mode; tap Depart. Tap enemy then cards in desired order; commit. Pass carries selected attack cards into discard selection; adjust red × picks and confirm End Round, keeping at most five cards. Fallback available when exhausted. Settings control speed, sound, music and notation.
- All items are loaned in this sandbox, including seasonal items. Duplicate gear can be selected. The 30-instance safety ceiling and 24 available card instances are demo content/implementation bounds, not production capacity limits.

## Provisional fixture decisions
See `content.ts` and the modules under `combat/` for exact values. Starting HP 100, hand 8, 24 supplied cards, elemental damage 8+2*rank, Physical damage 150% of that baseline (Q378), three stacks per applied element, combo length scaling 1/1.2/1.5/2/3 with provisional consecutive premium, shock +5% per stack (player shock amplification capped at 3x before electrocution), burn 1/stack and 5% healing reduction per stack, drench 5%/stack with minimum 10% outgoing factor, freeze threshold 6 (boss 12), up to 2 frozen cards next hand leaving at least 3 playable, reaction damage 3/paired stack, steam 50% next attack, electrocution 1.5x next hit, deep freeze adds twice consumed stacks as chill. Dual element direct damage tagged with both elements, not split; electrical reactions Overload and Shatter tagged Electric; Electrocution is a modifier rather than direct damage. Rounding uses BigInt floor at defined stages. These coefficients and ordering details are test fixtures, not production balance.
- Frying Pan every 3 direct hits; Katana <=15% remaining HP, selected boss immune; Christmas Tree Trunk direct-hit 25% proc, boss immune.
- Lid -3, percentage reduction -20%, Wedding Rings x1.5, Arrh9 x1.5, Empty Wallet x2 at zero, Piggy Bank $1/round capped $5, Bag of Fruit 10 heal/5 uses, Backpack +2 slots, Recycling Bin recovers up to 3 spent cards on exhaustion. Discount and Ugly Necklace persistence isolated fixtures. No production prices invented.
- Gear disabled by theft retains occupied slot. Simplified boss theft of ordinary gear only; full weapon theft, pot transformation, Painter Set loot, variant definitions, curses, hidden sets, temporary gear from encounters, seasonal calendar, and other unspecified content still pending. Ugly Necklace combat effect is implemented; Squishy Rubber Slippers remains undefined. No full eShop, crate upgrades, campaign, account unlocks or production art.
- Sandbox is a fresh raid on New sandbox raid; no cross-raid inventory/currency progression. Casual retry resets checkpoint. Stable phase snapshots are separate from original spike storage; not production migration. Playback uses deterministic final state plus structured intermediate HP/status event snapshots; presentation acceptance remains open. Terminal round handling and exact source eligibility beyond documented fixtures require playtest/requirements review.

## Verification
From repo root:
```sh
node alpha/build.mjs
node --test alpha/engine.test.mjs alpha/localization.test.mjs alpha/feedback.test.mjs alpha/documentation.test.mjs alpha/offline-bundle.test.mjs
node --check alpha/ui.js
node --check alpha/presentation/feedback/feedback.js
npm install --prefix alpha --no-save --package-lock=false playwright@1.56.1
npx --prefix alpha playwright install chromium
node alpha/browser-smoke.mjs
```
CI: Combat Alpha workflow builds, executes tests and uploads artifact. Initial tested commit e24353dd48c420aa18a551e764248e1ceb7d4ad52300a5e189ace3e3c1ae762c, run 52755538158, 21 tests passed, UI syntax check passed and artifact uploaded. Later revisions add two player-phase regressions, offline bundle syntax validation and mobile-width Chromium smoke; verify corresponding latest workflow before claiming pass. Headless Chromium does not establish real iOS/Android device acceptance, audio quality, or balance. Android debug APK from PR #8 is the older engine lab, not this alpha.

Trace: FR-041–045; T20–26 and existing T01–18 as applicable. See docs/12-combat-implementation-plan.md, docs/05-test-plan.md.

## Alpha 0.2 presentation increment
FR-046–048 / T27–29. Compact portrait and landscape safehouse and combat; optional CSS atmosphere; icon slots, contextual mechanical/flavour inspection, tap reorder, side drawer, fixed hand/actions and victory earnings popup. No change to combat rules or save version. Home reserve is a five-slot sandbox selection, not campaign persistence; loaner catalogue provides all items separately. Full shop and upgrades remain labelled placeholders. Reward categories are derived from the existing credited total and active Piggy Bank accrual (enemy and boss rewards combined); popup cannot credit money. Existing local saves open as before. CSS art only, no decorative image asset yet. Actual device and audio quality acceptance pending.

## Alpha 0.3 and next design increment
PR #14 merged: black outline presentation, dedicated deck and preliminary Encyclopaedia, responsive layout options, Chapter/area/wave HUD and initial resource strings. Final pre-merge CI runs 52782120409 and 52782120451 passed. Owner screenshots confirm mobile layout playtest, not complete functional acceptance. Current playback and discovery remain experimental; see docs/23-pre-cook-review.md for planned event, localization, navigation and HP animation work. No new runtime implementation in PR #15.

## Experimental 0.3.1 refinement
FR-059–065 / T40–46: compact HUD, icon-led home navigation, single-step settings drawer, hand anchor, structured HP/status events and incoming/outgoing presentation, initial resource migration. Existing save version retained; event fields optional. English resource coverage expanded but residual hardcoded legacy logs, item names/descriptions, deck, discovery, reward and developer text remain. Production locale selection, locale parity, pseudo-localization and full mobile layout acceptance pending. Critical HP breathing music deferred. CI and actual-device acceptance pending.

### Resource build correction
PR #16 Combat Alpha run 52795408802 failed after TypeScript compilation: validator mistook dynamic `Element.` prefix for a literal key. JSON catalogue `resources/en.json` replaces RESX; `resources/validate.mjs` checks complete literals, HTML labels and explicit dynamic families, duplicates and placeholder syntax. Run `node --test alpha/localization.test.mjs`. All 106 existing entries migrated and validated; no new locale or complete translation claim. CI rerun pending.

## v0.3.2 refinement
Combat and currency units remain whole BigInt; v1 saves unchanged. Q305 supersedes proposed fixed-point migration. Rusty Pipe starts +20, decreases by 2 per completed round, becomes Broken Pipe +1 after ten completed rounds. Q292–304 implementation includes proportional cards, side controls, portrait gear, animation feedback, necklace and pipe prototype. Pipe state persists in raid saves and in-memory sandbox home checkpoint, not a full persistent campaign inventory. Plumber Zombie is documented concept, encounter fixture pending. Actual device and CI acceptance pending. Avoidance animation hook only; no new immunity or dodge rule.

## Current module organization (PR #20)
`combat/combat-engine.ts` is the combat facade; see `../docs/33-source-ownership.md` for the subsystem paths. Run the full build and all five `.test.mjs` suites plus browser smoke. PR20 previous head 68257aa: build, engine/localization/feedback tests and syntax checks passed; browser smoke failed awaiting discard selection after skip. Migration head requires new verification. No device or final presentation acceptance.

## Offline module regression correction
Combat Alpha run 53215965544 proved `ReferenceError: applyStatus is not defined` in the offline HTML: manual import stripping removed an alias and collapsed module scopes. Replace concatenation with pinned esbuild 0.25.12 IIFE bundling; retain original TypeScript module exports and v1 saves. Add `alpha/offline-bundle.test.mjs` for executable six-reaction and round parity, keep browser smoke for actual HTML. Fresh CI and device acceptance pending.

## Current owner playtest correction
PR20, PR21 and PR22 merged; see [v036 register](../docs/35-recording-corrections.md). Final PR22 Combat Alpha and Mobile WASM checks passed. Existing device visual/audio/haptic acceptance remains open.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged on 2027-01-02. [Recording correction register](../docs/35-recording-corrections.md) owns v036 evidence: Q377–380 and single-tap Pass into discard (End Round confirms), superseding Q376. Prior notes remain historical; v037 approved design is in [36](../docs/36-art-collectibles-laboratory.md). No new mechanics or production engine approval.

## Planned v0.3.7 (not in this runtime)
Q382–401 / FR-094–095/T76–77: shared art/inspection and ground reticle; layered reaction artwork and idle motion; isolated Combat Laboratory and Artwork Laboratory using actual engine and presentation, not the legacy comparison spike. See [design](../docs/36-art-collectibles-laboratory.md), [pre-cook review](../docs/23-pre-cook-review.md) and [documentation audit](../docs/37-v037-documentation-audit.md). No standalone laboratory URL or runtime module is available yet. Preserve exact BigInt, v1 saves, normal play and prior feedback acceptance gates.

## v037 implementation branch
`node alpha/build.mjs` packages shared art and laboratory modules and produces `alpha/dist/laboratory.html` from the same offline shell. Safehouse Settings entry and direct lab page are present in code; fixture JSON configures actors. `alpha/laboratory.test.mjs` is included in npm test and Combat Alpha CI. See [implementation status](../docs/38-v037-implementation-status.md). Build/tests/device checks not yet executed for this checkpoint.

## PR24 CI correction and laboratory expansion
At prior head `0b427b9c` Combat Alpha run 53268961122 passed build, all six Node test suites and syntax checks; browser smoke failed at line 45 because Overload now contains three paths rather than one. Mobile WASM run 53268961120 passed. Correction asserts three independently animated layers and original outer duration. Added actual-command scoped controlled RNG, actor form, presentation stage gates, replay/autoplay, four inspector views, lab-only tuning/profile controls and corresponding Node tests. New head CI is not yet verified; previous passes do not transfer. Final SVG reconciliation, complete documentation review and device acceptance remain open.
