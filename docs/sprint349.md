# Study 349 · D Deck behind the after stair

Start at **AFTER349**. Stand back about 1.2 m, open a side door and turn aft. Turn inboard behind the stair, then cross behind the two bath reservations. Both sides lead back to the stair. The narrow passages beyond the crossing stop short of the peak ladder.

![Overhead diagram of the two side doors and the return behind the baths](plan-349.svg)

## What the records establish

The [British inquiry, accommodation, B and D paragraphs](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places a third-class stair with landings beneath the poop and the main after third-class lavatories on D. The aft C–D height was 9 ft 6 in (2.8956 m). The model uses this difference at the after stair, with the same sheer and camber on the new surface as on the landing. The exact longitudinal change of height from amidships remains approximate.

The [D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) shows a short swing mark at each side of the after end of the landing, two BATH labels behind it and outboard passages turning aft. The [publisher's notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) make this a comparative Olympic-class reference. Its labels and partitions need independent Titanic confirmation.

## Registration

Render the full D sheet 13,000 pixels wide. Use a 1,400 × 1,160 crop beginning at (450, 310), bow to the right and port above. Within the crop use station in metres increasing aft. Station 198.96 is the model aft rim of No. 6 hatch. The model stair heel is 206.75. Using their columns gives 51.476 px/m. Convert a local column x with `198.96 + (1225 − x) / 51.476`. This tests agreement with the existing stair. It cannot independently survey the stair's absolute position.

| Mark | Local column | Fitted from scan, m | Model, m |
| --- | ---: | ---: | ---: |
| No. 6 aft rim | 1225 | 198.96 | 198.96 |
| Stair forward edge | 978 | 203.76 | 203.78 |
| Stair heel | 824 | 206.75 | 206.75 |
| Side swings, approximate centres | 733 | 208.52 | 208.58 |
| Back of landing | 694 | 209.28 | 209.32 |
| Bath ends | 583 | 211.43 | 211.40 |
| Outer turns | 565 | 211.78 | 211.75 |

The old X1064 and X1065 were inferred at 205.28 m, beside the flight rather than the printed swings. Each served a broad cabin band. Both now mark the actual model threshold at x = ±4.40 m, looking into the passage within that band. The plate suggests about ±4.65 m if scaled equally across the ship. Retain the existing hall width pending transverse registration. The 860 mm openings, 825 mm leaves, handed swings and 1.38 m nominal side passage widths are estimates. The open edges at 209.32 m, x = ±5.10 m connect D055 and D056 to D058. No direct cabin entrance is claimed. X1235 remains a proposed location under review. The centre wall stays solid.

## Why the escape stays separate

[Study 343](sprint343.md) found no physical D surface in its 404 probes. The new 115 mm model slab spans 209.32–215.75 m between x = ±4.40 m. The outboard returns extend to ±5.78 m. Both centre reservations are hollow, with no access inferred inside the baths or through the smaller central enclosure. The straight aft stop is a modeling limit, 0.38 m ahead of the reserved C–E ladder opening.

[The compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) takes P up to D, with no door listed. [Wilding, questions 19924–28](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), does not identify the support's frame in the transcript. The fitted D surface crosses P at 211.46 m. No evidence here locates a D hatch, a shaft escape through a bath or a landing on the peak ladder. Building the deck does not establish full-height plating below it. The [starboard inspection walk](sprint340.md) remains separate from the steering cutaway. The port crossover and vertical connection still need sections.

## Repeat the checks

After export, rebuild the atlas and the fitted room and door schedules. Run the walking survey, access and graph builders, the local return and network registers and the inventory. Use `node viewer/check-343.mjs` and `node viewer/check-349.mjs` on the unpartitioned GLBs.

- All 404 former samples now find D within 30 mm. An independent grid checks both faces of the slab at 3,275 points. Minimum margins to the hull at the underside were 1.49 m on the main plate and 1.88 m along the returns.
- Both doors can be targeted from both sides. The previous 0.95 m interaction stop interfered with their inward swing. The operating test now stands 1.20 m back for these leaves only. The iron sill stays below 40 mm.
- Five route segments gave 30 passes in both directions at 1×, 3× and 6×, with 655 centre-path checks for support and 1.90 m clearance. The headroom test excludes the registered swinging panels at their closed positions. The separate door tests operate them and check collision.
- R36-317 and R36-318 both connect to the Boat Deck network with working doors open. The after passage connects only to the D landing. This is a reconstruction of physical access. Historical class restrictions and access to the adjoining rooms remain open.
