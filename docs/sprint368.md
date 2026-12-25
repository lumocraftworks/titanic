# D Deck cabins between Nos. 5 and 6

Start in the [port forward cabin](https://rmstitanic.app/explore/?start=PF368). Turn to the door and walk into the short cross passage. A second four-berth cabin faces you. Cross to starboard to visit the [two-berth cabin](https://rmstitanic.app/explore/?start=SA368). Either end of the passage leads to the after second-class staircase. The route follows the alleys around the cargo trunks.

[Study 371](sprint371.md) revises the running total below to 110 sleeping places in 38 rooms after adding a second pair in port 2C. The four inboard rooms in this study are unchanged.

![D Deck inboard rooms, the two cargo trunks and a comparison of the stepped after limits](plan-368.svg)

## Four doors and a new crossing

The [comparative D sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) shows two opposed door pairs, a 4 on each port cell and a 2 on each starboard cell. Narrow intervening strips contain indistinct marks. Their function remains unknown and they stay enclosed. The [collection notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) warn of changes after publication. These room codes are local references.

Reproduce the plan detail with `pdftoppm -singlefile -png -scale-to 26400 -x 3600 -y 1520 -W 730 -H 640 research-local/planddeck.pdf output/plate368`. Bow right, port above. The cross passage lies between crop columns 323 and 399. The port cells span rows 65–315, the intervening strip rows 315–404 and the starboard cells rows 404–616. The four little swing marks face the passage. Their exact hinge hands are provisional.

[Study 301](sprint301.md) compared two possible registrations. The [study 306](sprint306.md) centre at 191.98 m left just 0.6324 m between the forward passage wall axis and No. 5. The mean offset from the two drawn hatch centres instead places the passage at 193.443 m. The model now uses 193.43 m, within a millimetre of the midpoint of the **facing edges** at 190.9476 and 195.912 m. This is a local fit to the hatch projections. The outboard cabin rows and hull openings have independent controls.

| Model feature | Fitted dimension |
| --- | --- |
| Passage | 193.03–193.83 m between wall centres, 0.72 m clear |
| Forward pair | 191.0076–192.99 m clear |
| After pair | 193.87–195.852 m clear |
| Port doors | 1.46 m off centre, 0.70 m leaf |
| Starboard doors | 2.235 m off centre, 0.70 m leaf |

X822 and X823 replace two former sanitary guesses with the forward cabin doors. Two additional doors face them. D054 and D086 retain the cargo projections, with the unidentified strips recorded separately as closed returns in the data. There is no passenger floor in either hatch. No private alley to a porthole is evident in the central rooms.

[Olympic E-89](https://www.rmg.co.uk/collections/objects/rmgc-object-20503) and [E-90](https://www.rmg.co.uk/collections/objects/rmgc-object-20504) guide the open berth tiers, curtain runners, drawers and washstands. These are E Deck tandem rooms aboard a sister ship. The 1.944 × 0.654 m frame, sleeping direction and four washstand locations are fitted estimates. A frame centred in the tighter after room leaves 19 mm at each end. The comparison leaves little tolerance for a deeper lining. [Project 401](https://titanichg.com/project-401) provides visual context only.

## Two different after limits

[Study 365](sprint365.md) compared the 198.96 m end of the outboard row to a line near 200.36 m. The full-width crop shows a step. The latter line belongs at the front of the third-class stair hall. A pair of small compartments lies between the hall and No. 6. The outboard sanitary bank ends farther forward.

Reproduce this crop with `pdftoppm -singlefile -png -scale-to 13200 -x 1160 -y 410 -W 885 -H 1030 research-local/planddeck.pdf output/boundary368`. Read columns 496 and 420, equivalent to 828 and 790 on the 6,600 px reference. [Study 270](sprint270.md) gives the projection in metres as 92.06 + (3405.69 − column) × 0.9144 / 22.08461.

| Feature | Frame projection | Model | Model minus projection |
| --- | ---: | ---: | ---: |
| Outboard sanitary end | 198.788 | 198.96 | +0.172 m |
| Third-class stair hall | 200.361 | 201.24 | +0.879 m |

Registering the sanitary end to passage 3 instead, using column 901 at the fitted 196 m crossing, gives **199.023 m**. The present end lies between these two local estimates. Retain the step and both compartment doors. A section through No. 6 would help resolve the hall station. Applying the central hatch correction across the entire beam would move the outboard cabins off their tested lights.

## Reconcile the room count and the berth count separately

| Fitted study | Two-berth | Four-berth | Cabins | Sleeping places |
| --- | ---: | ---: | ---: | ---: |
| [364](sprint364.md) | 6 | 8 | 14 | 44 |
| [365](sprint365.md) | 12 | 4 | 16 | 40 |
| [367](sprint367.md) | 2 | 2 | 4 | 12 |
| 368 | 2 | 2 | 4 | 12 |
| Current fit | 22 | 16 | 38 | 108 |
| [1911 Shipbuilder, table VI](https://www.encyclopedia-titanica.org/passenger-accommodation.html) | 19 | 20 | 39 | 118 |

The [1912 inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) records 38 rooms plus baths and lavatories over 88 ft. The current count agrees. The model spans only 22.93 m from the saloon end to the sanitary end versus 26.8224 m for that reported length. Adding the report length directly to the current saloon station would put the boundary at 202.8524 m, beyond both observed limits. Saloon registration, the reading of 2C, and the faint after-room markings still need review. The ten-place difference against the earlier table cannot by itself locate an extra cabin or justify adding bunks.

## Verification

After Blender export, atlas and route regeneration, run `python3 plan/diagram368.py` and `node viewer/check-368.mjs`. The check covers both sides of four working doors, furniture clearance under the complete swing, 24 two-way direction and speed combinations with manual and guided walking, 260 paired floor and deckhead sections and 232 hatch and boundary probes. It also counts the berth frames and traces each room back to the stair. Studies 301 and 306 retain their independent passage and hatch checks.
