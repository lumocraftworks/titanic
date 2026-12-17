# Study 239 · Following the roof stairs from a through walk

The [67 starting records](spaces/access239.csv) include 40 reservations without a mapped walking area, 12 without a clear standing sample, 14 with a separate route and the swimming basin. The wider atlas has a 41st reservation with no walking area, D037. Its spiral already gives partial access credit so it is outside this queue. The [current queue](spaces/queue230.csv) keeps the unresolved cases. Each has a specific next check in Shipwide review.

## Six links to existing walks

The [1912 accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places a special compass platform amidships on the centreline and the docking bridge above the poop. The [model paths](../viewer/routes239.js) check connectivity to these places. Their metre coordinates describe this export. The report does not establish each stair hand, visitor permission or the roof guardrail layout.

* From either midships landing on Boat Deck, follow the outer walk to station 104.80 m, climb the side stair, turn forward and approach the compass stair at x 0. From port, also trace the reading room end along x −5.66 m to the steps above station 74.35 m. These walks join Roof003–005 and Platform001.
* Leave the through walk at x ±8.90 m, station 133 m. Climb at x ±4.85 m, cross Roof006 fore and aft and return to the same side at station 159 m.
* From the poop walk at x +1.05 m, station 222.65 m, approach the starboard steps and cross Roof007 to port. A mirrored approach at x −4.35 m stayed on the poop in the current model. Do not add a second stair on that basis.

These stairs already worked locally. The route survey stopped before meeting a through walk. Extending the traces leaves the geometry intact. The six spaces keep partial access credit pending historical and operational checks.

## Remaining investigations

The [inquiry compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) distinguishes trimming tanks, stores, machinery compartments and floors. Use transverse sections before putting walkable surfaces through bunker and machinery volumes. Keep the pool edge separate from the basin and tank covers separate from the tank interiors. The [seven cargo inspection walks](sprint204.md) still need crew landing evidence. In the [port shaft tunnel](sprint122.md) verify the escape independently of the proposed cross-connection. For the estimated upper-deck service spaces and D accommodation, register the actual alleys and room divisions against [Exhibit 14b](https://catalog.archives.gov/id/5722336) before moving a doorway.

## Reproduction

Run `node viewer/check-routes.mjs --survey`, `python3 plan/access35.py`, `python3 plan/paths37.py`, `node viewer/build.mjs --register`, `python3 plan/review230.py --write` and `node viewer/check-239.mjs`. The focused test starts on the through routes, checks 36 forward and return trials at 1×, 3× and 6× and requires samples inside all six reservations on the right level. It also follows the atlas graph from the forward Grand Staircase on E Deck to all six destinations. The full survey checks the exported mesh and deck transitions along the same paths.
