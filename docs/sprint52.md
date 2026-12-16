# Sprint 52 · Store ladders and working passages

## What counts as access

A visitor can reach a sampled point inside a reservation from the main network under the open-door survey conditions. This is a test of the reconstruction. It cannot establish which crew members had permission, whether coal blocked an aisle, or even whether a particular grating existed. Keep proposed links for research. Do not infer a door at every rectangle edge.

## Sources and reconstruction decisions

The [British inquiry compartment schedule](https://titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) constrains the end compartments. Compare the [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf), [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and [G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) plates against the registered envelopes in [spaces.csv](spaces/spaces.csv). All coordinates below are model metres aft of the forecastle break, starboard positive. Dimensions and fittings in these partial interiors are estimates.

* E001, F001, G001 and E086, F074, G068 get staggered store ladders from C without openings in A or P bulkheads. The first drops pass the D elevation without a landing. Trial axes at x −1.22 and +0.49, first stations −27.58 and 216.60. Verify the D stops, chain runs and limits of storage against sections before extending. The tanks are closed.
* E006, F015 and G008 gain port-side landing returns alongside the trunk boundaries. F023 uses the bath-side approach. F039–F041 use the forward dining aisles and two fan gangways. Fan numbers, diameters, duct starts and the inboard extent of each platform are provisional.
* E087, E053, E056, E058, E061–E062, E076 and E079 use seven new thresholds at 18.10, 32, 70.60, 104.60, 123.80, 170 and 201.56. One bay crosses the engine access survey division. The after berth runs fore and aft to fit inside the hull. The linen shelves indicate use only. Door hands and exact partitions remain open questions.
* G023–G025 are inspection flats from the No. 5 starboard landing. The route passes inboard of the tank, turns aft of it, then returns along its outer face. The 0.67 m nominal outboard strip and pipe runs are speculative. Keep the swimming basin out of the walk network.

## Reproduction

Run the Blender export, plan/rooms36.py, viewer/check-routes.mjs --survey and the planning audits before viewer/check-52.mjs. Compare [the gap ledger](spaces/gaps36.csv) and [access classifications](spaces/access35.csv) against the preceding revision. The port fan return needs the entire −6.91 m aisle up to station 91.905 to prove connection. The forepeak walk must pass the open door and the raised cover.

## Escape routes to Boat Deck

The [British inquiry, Means of Escape, Crew](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives the destinations and distinguishes the direct paths from the working passage. It leaves the individual ladders, crossover levels and weather-deck openings unresolved. See the [E Deck comparison](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) for the longitudinal passage. The engine casing starts near bulkhead K in our model. Use station 119.1, just forward of K, for the stair approach.

| Starting point | Documented connection | Try in Viewpoints |
| --- | --- | --- |
| Each of six boiler rooms | Direct by the boiler casings to Boat Deck | FIDLEY1 through FIDLEY6 |
| Each of six boiler rooms | Working passage on E, then the forward casing stair | WORK1 through WORK6 |
| Reciprocating and turbine rooms | Gratings and ladders to Boat Deck | GRATING and TURBINEEXIT |
| Electric room and tunnels | Working passage on E | DYNAMOEXIT, SHAFTEXIT, TAILEXIT and PIPEEXIT |
| Engineers’ accommodation | Emergency route by the engine casing | ENGINEEREXIT |
| Working passage | Stair to Boat Deck | ESCAPESTAIR |

The model uses the port boiler landing for the direct option and starboard for the E option so both can be tried. **The side assignments are a viewer convention.** From the firing floor, climb at LADDER6P or LADDER6S and go another 0.87 m along the grating away from the ladder. From the end, press E or select the cutaway. On reaching E Deck choose **Walk to escape stair** or press G. That walk uses normal collisions along Scotland Road, including the two turns each side of the outboard passage around the machinery. At the stair, press E again. A return cutaway is available at the upper meeting point.

The twenty cutaways animate an illustrative route using the elevation difference between the two meeting points. The orange marker follows alternating ladders or stair flights. Nominal 2.85 m rises between landings, 0.29 m maximum rung pitch, 0.19 m maximum stair rise and the number of turns are schematic. Horizontal offsets between the meeting points are omitted. The marker speed cannot be used to estimate historical evacuation times. Upper meeting points include the officers’ alley and open deck walks. They identify accessible places to resume exploring, not measured hatch positions.

These isolated sections leave the ship mesh and the atlas graph unchanged. Vertical probes found fitted rooms and deck slabs along candidate shafts. A casing section or a plan locating each landing is needed before cutting those decks and replacing the transitions with continuous ship geometry. Check 52 exercises the twelve initial grating walks, both directions of every cutaway and all ten onward walks from E at three speeds with door collisions enabled. The geometry survey counts only physical traces.
