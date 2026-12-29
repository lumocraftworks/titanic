# Study 318 · Inspecting seven closed cargo covers

**Subsequent findings.** The [reserve coal doors](sprint521.md) connect No. 3 to the stokehold via the watertight box. The later [low door through N](sprint520.md) provides a route from No. 5 to the provision passage and the port stair.

Search **COVER** in Viewpoints and select a number. Look up at the underside, walk outboard beneath the rim and return to the aisle. All seven are inspection areas. At No. 4, use the [port stair](sprint516.md) from either side via the [provision passage](sprint519.md). The covers remain shut and there is no crew exit through them.

## What the evidence establishes

[Alexander Carlisle’s deposition, 3 April 1914](https://titanicinquiry.org/lol/depositions/carlisle1.php) distinguishes passenger ladderways from a descent through a deck opening by vertical stanchion or ladder. Find Scanlan’s question on access to engine rooms and holds after the questions on plans submitted to the Board of Trade. This supports a method of descent. Carlisle did not mark seven positions, identify a side, say every opening was separate from the cargo hatch, or establish that every store used the same arrangements.

The [compartment schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) identifies the divisions and uses. [The crew arrangements](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) place the firemen’s spirals at the ends of an enclosed passage through the forward holds. The [structural report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) makes the roof of the after tunnel watertight. Do not use the spiral shafts as freight landings or the after cargo spaces as shortcuts into the tunnels.

## Reproduce the projections

[Study 11](sprint11.md) used [Read’s hatch study](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Hatches.pdf) for the upper openings. X121–127 represent those mouths. The [original access generator](../plan/access.py) puts each proposed ladder X331–337 exactly 320 mm inside one edge, on starboard for every centreline opening. That repetition comes from a formula. It is not seven independent observations. An occupied point below a lid can pass the 35 cm proximity test even when the lid blocks all upward movement.

These are positions under the **lower model covers** in metres. Stations increase aft and positive offsets are starboard. Keep them separate from the [historic deck levels still being checked](sprint37.md).

| View | Space | Station | Offset | Proposal | What to check next |
| --- | --- | ---: | ---: | --- | --- |
| COVER1 | Lower002 | −13.750 | 1.814 | X331 | This walk stops on the lower orlop. X331 targets Hold002 below. Identify the intermediate landing. |
| COVER2 | Hold003 | 2.690 | 2.728 | X332 | Which side of the firemen’s passage had access? HOLD2 starts on the opposite side. |
| COVER3 | Hold004 | 9.300 | 2.728 | X333 | Check for an independent opening by the mail spaces. |
| COVER4P | Orlop022 | 176.695 | −8.543 | X334 | Separate access for provisions from transfer of goods at X327. |
| COVER4S | Orlop024 | 176.695 | 8.543 | X335 | Trace the cold store approach X201 and the trunk at N. |
| COVER5 | Orlop025 | 189.119 | 2.423 | X336 | Locate the insulated access cover above the tunnel. |
| COVER6 | Orlop026 | 197.436 | 2.423 | X337 | Trace the descent from G independently of the [after escape](sprint315.md). |

### Why No. 4 needs another section

The two B Deck mouths start at 175.90. Adding 6½ feet gives 177.8812. Bulkhead N is at 177.6244 in the lower model. A simple vertical projection passes its station by 256.8 mm. Each fitted lower cover ends at 177.49, leaving 134.4 mm before N. Its midpoint lies 195.6 mm forward of the upper midpoint. The two stations still pass a 350 mm proximity check. That cannot prove the trunk was straight, stepped or positioned correctly. Check the heights of the bulkhead and the shape of the trunk together before moving either boundary.

## Verification

Run `node viewer/check-318.mjs` on the exported ship. The seven new approaches each passed in both directions at three speeds. The test checks a 7 × 7 grid at 80 mm spacing under each lower panel. All 343 pairs found a floor and a solid overhead cover. Minimum sampled clearance was 2.268 m. Fourteen seated and standing sight lines reached the cover area. At the time of this study, the graph had no passage out of those seven inspection areas to another level. The later links at No. 4 use the provision stair.
