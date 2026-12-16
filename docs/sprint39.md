# Study 39 · G Deck stores and workshop

## Try the route

Choose **GSTORES**. The port cross passage leads outboard past the foot of the provisions stair. Turn forward, open the service door and follow the passage to the flour and dry stores. For the starboard return, go across the ship just forward of the vegetable room, turn forward and open the service door to the stewards’ and electrical stores. **FLOUR** and **ELECTRIC** start facing the room doors. To reach Scotland Road, return to the port cross passage and climb facing aft, then cross the F landing and turn forward.

**WORKSHOP** and **OILSTORE** start inside separate inspections forward of the turbine compartment. Use the door near the forward end of each aisle to inspect the adjacent engineers’ store. No walking link across L or into the engine casing has been established.

## Evidence

* The [British inquiry compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) puts the workshop and engineers’ stores alongside the reciprocating engine casing between K and L, a small stewards’ store alongside the turbine casing between L and M, and provisions aft of M. Its door table does not locate the two G Deck returns. The [accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) separately describes the F Deck second-class route. It cannot establish a passenger entrance here.
* On the [comparative G sheet](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) rendered at 4,000 px across, bow right, read K near u 1583, L near 1265 and M near 1020. The paired store boundaries near 1497 give a relative offset of 86/318 of the engine bay. Fit this to the existing 120.36–140.70 m walking interval. The revised division is at 125.86 m, about 4.6 m forward of the former midpoint. This is a relative fit to a comparison plan of uncertain vessel and revision.
* The plate shows a port flour space with a door at the provisions end, a separate narrow starboard access, and discharge recesses forward. The reconstruction closes both recesses to walking and starts the accessible bays at 145.8 m. Openings at station 158.422 m, ±11.09 m from centreline, are **inferred**. Swing, width, type and exact 1912 configuration are unresolved. These simplified doors do not simulate flooding or emergency operation.
* The fitted rooms subdivide broad reservations. In particular the model retains a dry stores partition inside the flour envelope and inspection aisles beside the workshop and oil spaces. The plan does not establish these partitions. Oil tank symbols and a paint store inform the port fittings. Tank profiles, connections, stock racks, drawer benches and their counts are provisional. No textures were added.

## Checks

[Geometry](../exterior/stores39.py) · [Walking checks](../viewer/check-39.mjs) · [Outstanding E–G routes](spaces/gaps36.csv)

The access register reuses X1083 and X1084 for fitted openings and appends X1256–X1263. The ten markers match the surveyed routes within 3 cm. Four fitted stores now connect to the main route group through three broad reservations, G042, G043 and G045. E–G have 163 main, 12 separate, 40 without walking areas, one standing point, two special cases and 16 voids. Sampled connectivity says nothing about who could enter in service.

Run `node viewer/check-36.mjs` for lower door and speed checks. After `node viewer/check-routes.mjs --survey` and `python3 plan/paths37.py`, run `node viewer/check-39.mjs` to test E–F–G walks, separate door operation, the atlas and the closed boundaries.
