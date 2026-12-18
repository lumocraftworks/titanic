# Study 271 · Which B Deck rooms could take the six disputed windows?

**Keep the six windows at 99.30, 103.00 and 106.60 m backed pending a better registration.** Nine side elevation marks fall across four outboard bedrooms on each side. They cannot all belong to identical two-window rooms. Four different assignments fit the current furniture rules after moving fittings. The court drawing alone does not distinguish them at the necessary scale. No wall, window, fixture or route has moved.

## Port and starboard on the court drawing

On [National Archives 5722336](https://catalog.archives.gov/id/5722336), [exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), bow points right. Work at the full 13,249 × 11,481 resolution. Inspect the straight runs from the shell toward the W.R. marks before reaching the little door symbols. Use rows 7532–7668 on port and 8510–8614 on starboard. The marks beside the transverse lines suggest possible communicating doors. They do not fix clear widths, hands or the location of openings in the shell.

| Boundary, forward to aft | Port pair | Column | Starboard pair | Column |
| --- | --- | ---: | --- | ---: |
| First bank start | B-66 / 70 | 6681.5 | B-65 / 69 | 6680.5 |
| First vestibule divider | B-70 / 72 | 6543 | B-69 / 71 | 6545.5 |
| Shared bank end | B-72 / 76 | 6400 | B-71 / 75 | 6395 |
| Second vestibule divider | B-76 / 78 | 6244 | B-75 / 77 | 6243 |
| Second bank end | B-78 / 82 | 6096.5 | B-77 / 81 | 6093.5 |

Half pixels denote a midpoint between two inked columns. These are readings from one sheet. The [comparative B plate](https://titanicverein.ch/wp-content/uploads/2012/12/planbdeck.pdf) shows a long promenade outboard of these rooms. The [collection notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) warn that the 1910–12 plates differ from Titanic's late arrangements. Do not transfer its window spacing to the installed bedrooms. [Project 401](https://titanichg.com/project-401) [first-class view 31](https://titanichg.com/img/p401_gallery/1/image31.webp) illustrates how two visible windows relate to the furnishings in a reconstruction. Its location is insufficiently certain for assigning any of these lights.

Use the [existing side-specific profile readings](../exterior/openings.json) from [study 08](skin.md). They derive from [Bob Read's modern profile drawings](https://titanic-cad-plans.website/titanic-plans/). In particular the light at 101.10 m on port is at 101.20 m on starboard. Neither those readings nor the [study 42](sprint42.md) fitted anchor stations are yard dimensions.

## How much can the registration move?

Repeat [study 198](sprint198.md) with both strokes at each end. In metres, station = 79.84 + (F − column) × 56.36 / (F − A). Use F = 7261 or 7275 and A = 5115 or 5126.5 on port. Use F = 7259 or 7274 and A = 5121.5 or 5130 on starboard. **None of the eight endpoint trials clears the 106.60 m mark.** The best endpoint choice clears seven of nine on each hand. Some choices newly obstruct 95.70 or 110.30.

As a second test, fix the two end lines in the table to the current 95.26 and 110.68 m boundaries. Use a separate linear scale on each side. The three inner lines give 98.911, 102.680, 106.792 m port and 98.806, 102.760, 106.753 m starboard. Both readings place the first divider forward of the model, enough to clear the 99.30 m window at nominal size. The 103.00 and 106.60 marks still fail the full interior return test.

The [study 194](sprint194.md) opening is 500 mm wide against a 100 mm wall. Its stool projects 60 mm beyond each jamb. The opening centre must be more than 360 mm from the wall centre. With the stated endpoint ranges and ±2.5 px at each divider, the middle wall has to lie forward of 103.00 and the last divider aft of 106.60 to clear both. That requires more than 4.320 m between them.

* The broadest drawing spans including ink allowance are 161 px port and 157 px starboard. Multiplying each by its largest endpoint scale gives **4.251 m port and 4.156 m starboard**. Choosing the individual extremes of two wall positions independently would mix incompatible scales.
* Allow a 50 mm shift of each nominal light centre toward the other as a sensitivity test. Even then the 4.220 m requirement exceeds the starboard bound. Without any projecting stool, the nominal openings still require 4.200 m between walls. The assumptions on ink, width and centre precision are tests, with no claim of survey accuracy.

## Compare the physical costs

Run `node viewer/check-271.mjs` on the exported navigation and [window ledger](spaces/bays194.csv). Each trial retains the two end walls. Position each of the three disputed partitions 400 mm forward (−) or aft (+) of its corresponding mark. The four passing combinations below differ in **which room takes a third light**. Deviations are root mean square distances of the three interior walls from the local drawing fits, in mm. The room counts read from bow to stern on each side.

| Directions | Stations in m | Lights per room | Deviation port / starboard | Smallest gap between outer beds |
| --- | --- | --- | --- | ---: |
| − − − | 98.90, 102.60, 106.20 | 2 / 2 / 2 / 3 | 345 / 337 | 1030 mm |
| − − + | 98.90, 102.60, 107.00 | 2 / 2 / 3 / 2 | 129 / 178 | 1070 mm |
| − + + | 98.90, 103.40, 107.00 | 2 / 3 / 2 / 2 | 433 / 400 | 1030 mm |
| + + + | 99.70, 103.40, 107.00 | 3 / 2 / 2 / 2 | 628 / 651 | 1030 mm |

The two combinations beginning + − put the B-73/74 doors into a bed. The two ending + − put the second bath against its WC. Each of these four combinations also collapses one bedroom approach. The smallest gap between beds falls to 330 or 230 mm.

A separate trial at **98.915, 102.570 and 107.000 m** preserves the first midpoint rule while freeing the second. The third light falls in B-75/76. Holding all fixtures fixed puts the wall faces through the following footprints on each side.

| Rooms | Intrusion past proposed face |
| --- | --- |
| B-71/72 | Bed 295 mm, basin 325 mm, desk 310 mm, wardrobe shelf 345 mm |
| B-73/74 | Bed 305 mm |
| B-79/80 | Bed 80 mm |

Reattaching all 60 pieces to their original ends leaves 1085 mm between the closest outer beds and 375 mm from the transverse walk to the wardrobe face. The 24 door leaves clear the refitted footprints at 21 angles with the 35 mm reserve used in [check 42](../viewer/check-42.mjs). The first disputed stool has only 25 mm spare. A more generous 98.86, 102.56, 107.04 trial leaves 80 mm at each disputed stool, yet the existing 110.30 m light still has only 20 mm to spare. This exercise checks footprints, door samples and approach lines. It does not certify a rebuilt walk, communicating doors, cabinet elevations or bed orientation.

## A smaller trial for the next pass

The two 99.30 m marks offer the strongest case for a separate correction. Move only the first divider and shared approach from 99.115 to **98.880 m** in the calculation. The trial lies 31 mm forward of the port local trace and 74 mm aft of the starboard trace. It has 60 mm of reserve after the stool, falling to 10 mm with an adverse 50 mm shift of the light. No existing fixture footprint crosses a proposed wall. After reattaching the fittings, the smallest bed aisle is 1050 mm and the transverse walk clears the wardrobe face by 340 mm. Both 103.00 and 106.60 stay unresolved. This option would require separate control of the vestibule centre in the wall builder and window selection, plus new walk, door, approach and glazing checks. The endpoint trials still disagree about 99.30. Keep 98.880 as a test dimension only.

## What would decide it?

Seek a Titanic B Deck detail showing frame numbers at the private promenade, casing and aft hall, plus an elevation or identifiable photograph locating the third window relative to B-75/76. Check at least two independent intermediate anchors before moving the entrance recesses. The two 49.10 m marks remain separate [forward entrance conflicts](sprint190.md), each overlapping a partition by 222 mm. The two 118.50 m marks overlap the forward wall of the [narrow compartments](sprint202.md) by 190 mm. The compartment use and whether the lights belong inside remain open.
