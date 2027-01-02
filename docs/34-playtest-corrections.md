# v0.3.5 playtest correction register
Owner requested fixes and documentation after PR20 merge. Historical pre-PR21 record; PR21 is now merged. Preserve deterministic combat and v1 saves. Prior Q340–373 audit remains open.
| Owner report / decision | Trace | Implementation status | Required evidence |
|---|---|---|---|
| Original screen shake absent/weak | Q319,348, FR089/T71 | stronger whole-main recoil wired | heavy outgoing and incoming, critical, medium, reduced-motion, 1×/2× |
| Execution not fast/clean; Katana passive feels absent | Q351, WPN003, FR089/T71 | existing engine direct survivor <=15% and boss exclusion; fast slash branch and browser fixture added | actual qualifying execution, below/above threshold, disabled, normal lethal, Drawer resistance; device visual acceptance |
| Reaction combo icons absent | Q365, FR090/T72 | ingredient/result icon animation plus graphical effect wired | six actual reaction identities, persistent counts/remainders, instant cleanup |
| Gear feedback weak | Q343, Q359, FR089/T71 | shared stronger pop/label and decorative transfer added; existing heuristic groups all-multiplier batches as chains, needs validation against actual attribution | independent vs genuine chain, mixed modifiers, duplicate gear, actual target, bounded timing |
| Yellow selected-card border redundant | Q374, FR092/T74 | raised-only attack styling added | elemental border and order retained, keyboard focus, discard distinction |
| No vibration Firefox AND Chrome | Q370, FR091/T73 | browser diagnostics and stronger significant pulse patterns added | mocked API, actual device response; accepted request != physical vibration; native adapter future |
| HP 0 lacks defeat presentation | FR091/T73 | fatal loop stop, terminal dialog, Casual Retry/Classic no retry, reload handling added | actual death, final haptic/audio, cleanup, instant/reduced motion, both modes |
| Selected cards should carry on Pass | Q375, FR092/T74 | implemented selection transfer; browser assertion added | same IDs, red ×, no pile change until End Round, <=5 retained |
| Deliberate double-tap Pass | Q376, FR092/T74 | implemented 2-second interval; browser confirmation assertion added | first tap only arms, confirm/cancel/expiry, attack stays available |
## Verification boundary
New/updated browser-smoke and feedback tests are committed on branch for some rows, but no execution evidence exists yet. T74 selection transfer browser test added; cancellation/expiry coverage incomplete. Device-specific vibration intensity and support remain unresolved. Existing approved SVGs retained; additional current concepts in subsystem gallery. Do not close PR20 audit or claim all-green. No new mechanics, weather/seed/level or production engine scope.

## Final branch preparation
Counter plan now accelerates and holds final impact; measured staggered cluster placement and separate stack-scaled SVG status layers implemented. Seven isolated JavaScript logic tests passed in the connector execution environment, not the complete Node/browser suite. Full CI, actual timing, collision geometry and device acceptance pending. Open corrective PR now per owner instruction.

## PR21 first CI follow-up
At head 81ec65e, Combat Alpha run 53234633404 passed build, all five Node suites and syntax checks; browser smoke timed out awaiting the transient 110ms execution slash. Mobile WASM run 53234633459 passed. No Android run was returned for this head at check time. The timeout does not prove whether the animation was absent or missed by observation. Strengthen fixture by explicitly selecting 1× and recording the actual Web Animations call before attack, then asserting exactly one visible slash on the correct target, 110ms duration and complete deterministic save equality. No runtime timing or mechanics changed. Fresh CI and device review required.

## Historical closure / current boundary
PR21 and PR22 are merged; the Q376 extra Pass tap in this historical register was superseded by v036 single-tap selection transfer with End Round confirmation. See [35](35-recording-corrections.md) for final PR22 CI and current runtime evidence; no device acceptance inferred. The approved v037 art/laboratory follow-up is [36](36-art-collectibles-laboratory.md), with prior feedback gates retained; no runtime authorization or new mechanics.
