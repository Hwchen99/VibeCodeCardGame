# Normal zombie register
ID ENEMY-NORMAL-001 | Revision 0.1 | 2027-01-01 | Alpha fixtures and approved motion choices; production balance TBD.
Use shared record conventions in 24; see 18/20 for mechanics. These three existing non-boss Alpha archetypes are placed here provisionally, not a new production difficulty decision.

| Field | ENM-001 Kitchen Zombie | ENM-002 Leaky Zombie | ENM-003 Faulty Zombie |
|---|---|---|---|
| Status | Alpha implemented; specific motion approved, not implemented | Alpha implemented; specific motion approved, not implemented | Alpha implemented; specific motion approved, not implemented |
| Alpha encounter | Standard wave 1 / Solo | Standard wave 1 | Standard wave 2 |
| Alpha HP / attack | 100/7 standard; 180/9 solo | 90/6 | 150/9 |
| Alpha elemental debuff | Fire | Water | Electric |
| Alpha intents | Attack / debuff | Attack / debuff | Attack / debuff |
| Alpha reward | $3 credited on raid victory | $3 credited on raid victory | $3 credited on raid victory |
| Actual attack motion | Q321 C: sideways wind-up, swing across, return to rest | Q325 B: compress, expand and splash-like visual impact, return to rest | Q326 D: erratic glitch/twitch for ordinary attacks |
| Special action motion | TBD | TBD | Q326 D: compression and electrical discharge for actual Electric debuff action |
| Production stats, availability, resistance, loot, flavour, audio | TBD | TBD | TBD |

Leaky splash is presentation of an existing attack, not an additional Water hit or debuff. Kitchen swing does not grant a weapon or change damage. T58 verifies each approved profile and actual impact synchronization. Separate debuff motions remain unapproved.

Q326 D: Faulty Zombie ordinary attack glitches; Electric debuff action uses discharge. No extra hit or debuff; T58 extends to both actual action types.


## Implementation navigation (PR20)
Enemies ownership, current code paths, related visual references and verification are indexed in [source ownership](33-source-ownership.md). Current feedback acceptance is tracked in [audit](32-feedback-acceptance-audit.md); existing gameplay rules and content approvals are unchanged.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged 2027-01-02. See [35](35-recording-corrections.md): Q377–380, single-tap Pass into discard (End Round confirms), superseding Q376. The v037 approved design is in [36](36-art-collectibles-laboratory.md); no new mechanics or production engine approval.

## v037 presentation boundary
Normal zombies retain base outline treatment, recognizable anatomy, adaptive detail and shared inspection. Gentle breathing and optional decorative idle gestures are subordinate to actual attack profiles. See [24](24-enemy-mechanics.md), [36](36-art-collectibles-laboratory.md) and T76. Existing action and loot approvals unchanged.
