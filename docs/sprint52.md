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
