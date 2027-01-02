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


## Current baseline: v0.3.6 / PR22
See [recording correction register](35-recording-corrections.md) for current feedback, Q377–380 and two-step Pass. Prior acceptance evidence remains historical; no new enemy, status, conversion or upgrade mechanics authorized.
