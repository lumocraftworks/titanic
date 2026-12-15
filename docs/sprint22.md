# B Deck • À la Carte Restaurant and Café Parisien

Open the viewer at **R6**. Walk straight aft through reception into the restaurant. Turn to starboard at the sliding screen (**R13**) and walk forward along the windows (**R8**) to return via the separate café entrance. The port end of the restaurant is **R7**. To follow a waiter, start in the kitchen at **R11**, turn around, cross into the pantry (**R12**) and use the aft door to enter the dining room. The other door returns to the kitchen.

![Passenger circuit and service circuit](plan-22.svg)

The circles are measured in the model. All seven positions and widths are estimates. The paths are reversible. Neither the order of service nor permission for passengers to enter staff spaces is implied.

## What determined the shape

* [Greenwich G10671](https://www.rmg.co.uk/collections/objects/rmgc-object-20395) gives a March 1912 design looking to starboard. The [restaurant account](https://www.titanicpages.com/alacarterestaurant) places reception at the after Grand, the kitchen forward and the restaurant to port of the café. The [comparative B plate](https://titanicverein.ch/wp-content/uploads/2012/12/planbdeck.pdf) does not distinguish the final Titanic partitions. We retained the existing landing and envelope. The furnished space beyond the landing is a proposed continuation of reception.
* The [Titanic café account](https://www.titanicpages.com/cafeparisien) describes large windows, trellis and climbing plants. The starboard bays follow the exterior register. The study uses geometric stems and leaves. The hull windows retain opaque study glass. Six openings in the inboard screen give seated and standing sightlines.
* [Greenwich’s Olympic proposal](https://www.rmg.co.uk/collections/objects/rmgc-object-20403) supports sliding doors by analogy. The parked pair at station 149 remains an **inspection connection** pending direct Titanic evidence. Both rooms also have a route via reception independent of that opening. Leaf construction, arch spacing and precise thresholds remain conjectural.
* The galley equipment, serving furniture, table settings, seating layout and service pipes are spatial studies. The 20 restaurant tables and six café tables represent a partial setting. Counts and fittings are not a historical inventory.

## Registration and unresolved conflicts

Metres at 1:1 scale, station increasing aft from the forecastle break and positive x to starboard. See [controls](../exterior/controls.json), [manifest](spaces/spaces.csv) and [openings](spaces/access.csv). The room reservations run to the shell limit. The lining sits at ±13.32 m.

| Anchor | Model placement and limits |
|---|---|
| After Grand | A and B share the 129–136.2 m hall. The B–C return turns at 130.825 m. The reception opening is at x +5.70 m. |
| Forward service band | 136.2–143 m. Kitchen to x −4 m, pantry to +4 m. Open returns around a 2.44 m wide service reservation ending at 139.55 m. No evidence fixes the trunk footprint. |
| Fourth funnel | The A Deck ventilation enclosure ends at 145.72 m. The funnel reference at 146.8 m lies above the dining envelope. The forward service reservation is **not** a verified vertical duct connection. The transition remains unresolved. |
| Dining and café | 143–154.6 m. Longitudinal screen at +8.82 m. The second-class stair enclosure aft stays closed. No cross-class shortcut was cut at the C Deck cross-passage station. |
| Waiters | Pantry outlet at x −1.85 m, kitchen return at −7.45 m, internal link at station 140.7 m. Inferred around clear table aisles. No confirmed one-way assignment. |

## Eye-level review

Use Space to switch eye height. The sun control toggles inspection lighting. No textures added.

| View | Inspection | Original lighting |
|---|---|---|
| R6 Reception | [standing](views/review22/R6-standing.png) · [seated](views/review22/R6-seated.png) | — |
| R7 Restaurant | [standing](views/review22/R7-standing.png) · [seated](views/review22/R7-seated.png) | [standing](views/review22/original-R7-standing.png) · [seated](views/review22/original-R7-seated.png) |
| R8 Café | [standing](views/review22/R8-standing.png) · [seated](views/review22/R8-seated.png) | [standing](views/review22/original-R8-standing.png) · [seated](views/review22/original-R8-seated.png) |
| R13 Screen | [standing](views/review22/R13-standing.png) · [seated](views/review22/R13-seated.png) | [standing](views/review22/original-R13-standing.png) · [seated](views/review22/original-R13-seated.png) |
| R11 Kitchen | [standing](views/review22/R11-standing.png) · [seated](views/review22/R11-seated.png) | — |
| R12 Pantry | [standing](views/review22/R12-standing.png) · [seated](views/review22/R12-seated.png) | — |

## Reproduction

Run the normal Blender build, then npm run build. Run node viewer/check-22.mjs for collision and exported sightline probes. The route survey covers the continuous A–B–C journey in both directions and the service circuit. Run node viewer/check-routes.mjs --survey followed by node viewer/survey-18.mjs. The final run sampled 3,846 camera stations on 984 directed routes with zero flags. Sampling can miss obstructions between probes.

Run B_ONLY=1 node viewer/test-touch.mjs for three mobile crossings. Run node viewer/plan-22.mjs to reproduce the diagram. For review captures run node viewer/test-outfit.mjs R6 R7 R8 R11 R12 R13 and repeat R7 R8 R13 with ORIGINAL=1.
