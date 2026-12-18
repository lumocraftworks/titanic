# Study 312 · Two different destinations from the shaft tunnels

![Stations of both proposed escape starts and the afterpeak ladders](plan-312.svg)

The port inspection walk remains separate. There is a second problem even if a crossing to that walk can be found. **The atlas has no escape starting in the tunnel abaft O.** The two E Deck proposals cannot stand for both escapes.

## Read along the ship

[Edward Wilding, questions 19923–19928](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php) distinguishes three cases. The electrical machinery room had its own way to E. A tunnel escape came out at the after end of the working passage. He then describes an escape from the after tunnel to the steering gear house. He identifies a web supporting castings on the plan. The transcript does not identify that line by station. It gives no authority to remove a watertight boundary.

[Frederick Scott, questions 5554–5561 and 5570](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott01.php) describes going down an escape and raising a door to release the greaser in the last tunnel. That was the rescuers’ path. Wilding knew a way out without raising that door. A reconstruction should test both situations, including the escape with the door shut.

The [report on crew access](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) groups the after tunnels under the route to E. The testimony distinguishes the farthest space. The [compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) places tunnels between N and O and between O and P. Assigning the two answers to those intervals in order is a working interpretation. The plans used during questioning would help confirm it.

## Check the candidates

Run `python3 plan/check312.py` after rebuilding the atlas. Stations in metres increase aft. They are model coordinates.

| Candidate | What the register shows | What remains to prove |
| --- | --- | --- |
| N–O, 177.6244 to 194.0836 | Both X317 and X318 start at 184. They share an E070 endpoint. The offsets across the ship are 2.78 and 8.78 m. | Locate the trunk and any crosswalk. The shared point is 19.71 m forward of the modelled end of E080. The testimony gives no precise landing. |
| O–P, 194.0836 to 211.4572 | Neither marker starts here. Both Hold020 and Hold021 span the two intervals. | Find the escape in a section including the stern tube and the structure under the steering machinery. Test the path with X178 shut. |
| Aft of P | The lowest of X1538–1540 ends on G at 213.48, already 2.0228 m aft of P. | Check for an enclosed trunk or offset passage before joining the ladders. X288 and X289 are proposed tank inspections. |

Keep [the exclusion at X325](sprint161.md) and the [existing gate tests](../viewer/check-161.mjs). Look for a route around the shaft within a compartment before proposing another penetration. A drawing must establish the crossing level, headroom, water seals and access to the steering house. C075 is a broad machinery reservation. It cannot fix the upper hatch by itself.
