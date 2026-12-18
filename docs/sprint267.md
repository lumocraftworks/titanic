# Study 267 · The open promenade aft of the forward Grand

On A Deck, stand on port at x −7.62 m and station 61.05 m. Look forward and open the door into the corner vestibule. Turn to starboard at station 58.75 m to enter the Grand. Coming out again, turn toward the centreline to inspect the full width of the promenade against the No. 2 casing.

## A plan correction

The four blocked windows in [study 219](sprint219.md) shared a single cause. We had mirrored the starboard gallery across the ship and put a service block against its port sashes. The port side in [court exhibit 14b, NARA 5722336](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) shows the promenade reaching the side of the boiler casing. Vent and fan spaces lie inside that casing. A small vestibule in the aft port corner of the first-class entrance has an outer door facing aft and an inner door facing inboard. The corridor alongside the casing runs on starboard.

To reproduce the reading, use the 13,249 × 11,481 scan. Crop from x 7080, y 6010 with width 1060 and height 825 pixels. Bow is right and port above. Enlarge the area starting at full-sheet x 7825, y 6135, width 175 and height 120 for the two swing symbols. Compare the [A Deck arrangement](https://titanicverein.ch/wp-content/uploads/2012/12/plana.pdf) at width 1650 pixels between columns 1129 and 1214. It shows the same asymmetry. The two images may share drawing ancestry. The [Project 401 gallery](https://titanichg.com/project-401) supplies visual context only.

## Dimensions and confidence

The centreline at crop row 490 and port entrance wall near 144 give about 40.2 pixels per metre using the existing 8.60 m half-width. The casing at row 366 is about 3.08 m off centre. Continue the model's existing port line at x −3.30 m to avoid inventing a step. The vestibule spans roughly 86 × 83 pixels. Its modeled walls sit at x −6.54 m and station 57.64 m. The outer swing near row 183 gives x about −7.63 m. These are estimates from the topology and proportions of the plan.

| Item | Model decision |
| --- | --- |
| Port frontage | Remove the four replicated sashes at 60.70, 64.36, 66.20 and 68.94 m and the solid service reservation behind them. Extend the beams, skirting and plank joints to the casing. |
| X245 | Move leaf 71 from x −6.80 m, station 62.50 m, to x −7.62 m, station 59.75 m. Hinge at the inboard jamb and open aft. Retain the trial 780 mm leaf, round light and handles. |
| Inner opening | Frame a 940 mm opening at station 58.75 m. Show the 820 mm paneled leaf parked open against its forward stop. It is fixed in that position. |
| X258 | Keep the starboard gallery, its four sashes and door. The revolving door symbol across the corridor needs a separate registration. |

The exact joinery, glazing, hardware and opening widths remain inferred. The [earlier Grand side entrance](sprint54.md) stays at 54.35 m. Neither threshold establishes a route into the uptake.

## Remaining discrepancy

The gap from the Grand's after face near column 799 to the reading room at 404 measures about 9.8 m on this local scale. With the model's aft face fixed at 59.75 m, that would place the next house near 69.6 m. [Study 20](sprint20.md) instead starts the recess at 75.40 m, a difference of about 5.8 m. The correction here ends at station 70.00. The short return and later port lights at 71.70 and 74.42 m remain under review. Register the reading room, its raised recess, the lounge and the Grand together before relocating that wall.

A second registration suggests the discrepancy lies mostly at the Grand. Use the [B Deck forward face](sprint41.md) at full-sheet column 9770 and the [smoking room revolving door](sprint21.md) at column 4204 as independent end controls. Their current axes of 18.12 and 156.30 m give 40.28 pixels per metre. Subtract each column from 9770, divide by this scale and add 18.12. The following values are rounded to 0.1 m to make the comparison reproducible.

| A Deck control | Full column | Projected station | Model station |
| --- | ---: | ---: | ---: |
| Forward Grand aft face | 7879 | 65.1 | 59.75 |
| Reading room forward end | 7484 | 74.9 | 75.40 |
| Reading room and lounge division | 6974 | 87.5 | 88.10 |
| Lounge aft wall | 6264 | 105.2 | 105.90 |
| Smoking room forward end | 5028 | 135.8 | 136.20 |

Check the [lift fronts](sprint215.md) independently. Crop from column 7800 at rows 6340, 7940 and 9510, each 720 × 380 pixels, for A, B and C. Follow the forward-facing lift gates to the after wall across the centreline. Full column pairs are approximately 8379–7881, 8368–7865 and 8357–7858. Although the scan drifts between decks, the three spans agree within five pixels. At the trial scale each is about 12.4 m. The model gives 10.61 m from the 49.14 m gate to the 59.75 m wall. That local difference would survive a uniform translation.

This test depends on two fitted model anchors and assumes the deck strips share a datum. Before changing the Grand, register the lift wells, frame lines and uptake against a separate builder's plan across decks. Moving the reading room forward alone by 5.8 m would create a large discrepancy with this second comparison.

## Verification

Run `node viewer/check-267.mjs` after export. All 296 probes passed across the former wall line and casing, both vestibule openings, the stationary inner panel and the moving outer light. The three walks returned to the hall at 1×, 3× and 6×. The [access register](spaces/access.csv) connects X245 to A006 and A033. The exported round pane sits at x −7.620 m, station 59.785 m and elevation 2.832 m, 35 mm aft of the leaf axis. Checks 17, 20, 53, 54, 55, 219 and 233 passed on the same geometry. These include 504 surviving clear sightlines and 2,772 paired sash and pane comparisons.
