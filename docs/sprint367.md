# Second-class cabins beside the paired No. 4 hatch trunks

Enter [port 1A](https://rmstitanic.app/explore/?start=SC367P1) and turn aft past the end of the bunks to reach side passage 1. Follow the passage outboard and enter [port 1B](https://rmstitanic.app/explore/?start=SC367P2) for a view through the side light. Compare [starboard 1A](https://rmstitanic.app/explore/?start=SC367S1) and [starboard 1B](https://rmstitanic.app/explore/?start=SC367S2). The model uses local study labels. The historical room numbers remain unknown.

![Four fitted cabins, the two cargo trunks and an alternative projection from study 321](plan-367.svg)

## What supports four cabins

The [D Deck comparison sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) shows two cells on each side between the second-class dining space and the first outboard passage. On port, the cell aft of the hatch carries a 2 and the adjacent outboard cell a 4. Both entrance marks face the passage. The outlines repeat on starboard but the berth marks are indistinct. The model repeats the port occupancy there provisionally. The [collection notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) caution that published drawings may predate alterations.

Reproduce the local reading with `pdftoppm -scale-to 13200 -singlefile -png -x 2510 -y 238 -W 420 -H 1400 research-local/planddeck.pdf output/crop367`. Bow right, port up. On the crop, trace the port pair between columns 93 and 229 at rows 74–334. The partition is near row 234. The two door marks lie near rows 190 and 281 on the wall at column 93. The starboard pair spans roughly rows 1056–1312. Use the [branch wall measurement](sprint307.md) and the [independent hatch registration](spaces/hatch321.csv) when comparing scales.

[Lawrence Beesley](https://www.gutenberg.org/files/6675/6675-h/6675-h.htm) identifies D-56 as a two-berth cabin close to the saloon. His account describes a wardrobe, the first cabin on a gangway and a view toward the stair. That is consistent with an inner room near this passage. It does not identify a particular door. [Olympic E-89](https://www.rmg.co.uk/collections/objects/rmgc-object-20503) and [E-90](https://www.rmg.co.uk/collections/objects/rmgc-object-20504) guide the open berth tiers, end boards, curtain rails and washstand details. Wardrobe positions, basin positions, hinges and pillow directions are estimates. The wardrobe fronts are fixed. The four cabin doors operate individually. The outer cabin uses the existing glass at station 177.95 m. No additional shell opening was cut for 1A.

The four candidate cabins add twelve modeled sleeping places. This brings the three outboard groups in [364](sprint364.md), [365](sprint365.md) and 367 to **34 cabins and 96 places**, plus four provisional baths. [Study 368](sprint368.md) treats the inboard cells separately. The [inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives 38 rooms beyond the saloon, with baths and lavatories additional. Agreement with that total alone cannot settle a cabin assignment.

## The hatch conflict

The [B Deck hatch study](sprint11.md) follows the 9 ft across by 6½ ft along dimensions in [Bob Read, page 8](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Hatches.pdf#page=8). Projecting the openings from B yields stations 175.90–177.8812 m, 6.12–8.8632 m off centreline. [Study 321](sprint321.md) found that exchanging the dimensions and shifting the centre also fits several drawings, but interferes with occupied rooms on other decks. That alternative extends 1.277 m into the D saloon. Even the present projection overlaps its footprint by 130 mm.

The D model retains the saloon wall at 176.03 m. D093 and D094 reserve only the parts of the projected cargo voids aft of that wall. X124 and X125 locate them without adding a passenger route. The E passage ceiling remains intact below. A continuous operating cargo trunk through the decks is still unresolved.

| Fitted part | Working dimensions in metres | Evidence limit |
| --- | --- | --- |
| First branch | Wall axis 179.345, doors at offsets 8.30 and 10.43, width 0.70 | Entrance side supported on port. Positions and swings adjusted for clearance |
| 1A | 1.334 deep behind the casing. The transverse berth pair occupies 1.944 × 0.654, leaving 0.654 alongside after a 26 mm setback | The printed rectangular cell does not fit the current hatch and alley together. The inboard washstand return is an inferred extension |
| 1B | 8.9432–12.75 off centreline, 176.09–179.295 in station | The two stacks meet at right angles with clearance to the side light. Fitted lining and orientation remain estimates |

Run `python3 plan/diagram367.py` after export to reproduce the inspection sheet. Run `node viewer/check-367.mjs` and `node viewer/check-308.mjs` with the regenerated atlas and route graph. The former tests the stair-to-cabin routes with the other doors shut, manual and guided travel in both directions at 1×, 3× and 6×, door sweeps, the cargo enclosure, single floor support, headroom and both viewing heights. The latter checks the six passage walls and excludes cabin overlap with either cargo reservation.

The combined export passed 48 manual and guided traversals, 268 supported floor and overhead checks and 16 two-way rays to the glass. The lowest sampled headroom was 2.679 m. The underside at the lining clears the hull by at least 237 mm in the sampled interval. These measurements describe the model fit.

The [sprint 275 trial](sprint275.md) now distinguishes two wall positions. The retained saloon end at 176.03 m adds no overlaps. Moving it to 176.90 m to satisfy the alternative length chain cuts across one bed on each side at 176.248–178.192 m. The test checks both contacts explicitly. Reconsider the beds and the wall together if stronger evidence changes that boundary.
