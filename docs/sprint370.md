# D Deck stern cabins and the afterpeak ladder

Start in the [port stern cabin](https://rmstitanic.app/explore/?start=PEAK370P) or its [starboard counterpart](https://rmstitanic.app/explore/?start=PEAK370S). Face forward and open the door. Follow the return inboard, then forward to the cross passage behind the baths. Turn outboard for the side door into the third-class stair hall. Both the stair up to C and the stair down to E remain available. The crew ladder has no D landing in this reconstruction.

![D Deck access survey, seven reservations and detailed stern routes](plan-370.svg)

## What the section changes

The [British inquiry, D Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes accommodation for third class and their lavatories through the stern. [Exhibit 14b in the National Archives](https://catalog.archives.gov/id/5722336) locates the store **below** the saloon deck. On [page two of the digitized exhibit](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), use the 13,249 × 11,481 image. Crop 1,130 × 620 pixels from (1,370, 3,030). Read the store between local rows about 170 and 285. The space above it between the shelter and saloon decks carries no corresponding label. Compare the [E Deck store](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) with [C Deck steering gear](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf).

The [D comparison drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) shows a narrow central enclosure and two side entrances. On the [publisher’s account](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) the drawing is a class comparison. The faint berth numeral and the fitting inside the central enclosure do not establish Titanic’s occupancy or a ladder stop. The centre remains closed, with the existing [study 52](sprint52.md) C–E ladder passing inside the reserved footprint. Its exact route remains provisional.

## Registration and fit

Render the comparison plan 13,000 pixels wide. Crop 850 × 840 from (320, 490). Bow right, port above. Transfer the [study 349](sprint349.md) registration using station in metres equal to 198.96 + (1355 − crop column) × 7.79 / 401. The two partitions at approximately 430 and 270 give 216.93 and 220.04 m. The model uses 217.00 and 220.00. The transverse scale is less certain.

| Element | Model fit | Evidence limit |
| --- | --- | --- |
| Return | Inboard wall at 0.66 m off centre, outer wall at 1.78 m | Widened 0.25 m near the approach to keep the walking envelope clear around the ladder screen |
| Door | Centres 2.29 m off centre, 0.70 m leaves | Comparative side openings, mirrored hands and working swings estimated |
| Cabin | Inboard 1.08 m, outboard 3.56 m reducing to 3.02 m at 219.30 m | Stepped lining inside the model hull. Breadth and full after extent unresolved |
| Sleeping places | Two opposed pairs in each cabin | A test fit only. The numerical mark is indistinct. Exclude from second-class totals |
| Centre | D059, 216.02–220.00 m | Use and access unknown. X202, X203 and X1066 remain research marks |

The [Olympic and Titanic brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) and [1911 Shipbuilder account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) guide the opposed iron berths, pillows, tank washstand, mirror and hooks. Placement and individual hardware are inferred. The [steering escape investigation](sprint354.md) remains independent. No opening was made through a watertight boundary.

## Access audit

Use the [point register](spaces/d370.csv) to inspect each D Deck link, its model position, linked spaces, moving door where applicable, survey proximity and basis. A marker farther than 350 mm from a sampled route may represent a hatch, lift or former entrance. A nearby sample alone cannot prove a connection through a wall.

Run `python3 plan/diagram370.py` after the atlas, door and access surveys. Run `node viewer/check-370.mjs` on the exported model and route graph. The checks include both door swings, 12 traversals at three paces, 964 standing sections and the separation of the service ladder. The minimum measured clearance at the outer lining is 0.251 m, with 0.034 m between a swept door and the fitted furniture. These are model clearances.

## Survey results

The [access register](https://github.com/lumocraftworks/titanic/blob/main/docs/spaces/d370.csv) contains 286 D Deck points. Of these, 253 are within 35 cm of a route sample. The 33 outside that tolerance comprise ten reviews, eight lift points, seven hatch points, four shell points and four proposals. Check each against its purpose before moving the geometry.

Of 131 door marks, 127 link to moving assemblies. X815–818 are inferred room boundaries in the first-class reception and dining areas. They cross clear space in this build. Probe both sides at ±5.00 m and stations 65.15 and 80.15 m. The four heights from 0.18 to 1.94 m are unobstructed. Whether a closure belongs at any of these positions requires independent evidence.

| Starting record | Result |
| --- | --- |
| D093, D094 | [Four cabins beside No. 4](sprint367.md). The two projected openings remain cargo voids |
| D054, D086 | [Four cabins off the crossing](sprint368.md). Keep both hatch trunks separate |
| D104 | [Working door beside D-43](sprint369.md). Room use unknown |
| D011 | Uptake and duct casing. No passenger floor. Maintenance approach unproven |
| D059 | One unresolved access review. No D ladder stop added |

Of 206 atlas reservations, 196 have samples on the main network and eight are voids. Two have no walking area in this survey. Besides D059, [D037](sprint24.md) is the turbine hatch and emergency dynamo group. Its partial access grade covers the spiral only. It was outside the seven open reviews and needs a separate machinery-space inspection. No room is certified solely by this audit.
