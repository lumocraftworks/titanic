# Study 354 · The steering entrance on C Deck

At **STEER354**, face aft in the third-class general room. The small enclosure to your right as you look aft is the end of the centre partition. Open X1482 beside it and cross into the steering machinery space. The model retains a single starboard door. **The side remains disputed.**

![C plan with the working door and the alternate swing on the court print](plan-354.svg)

## What agrees across the prints

Use the [court exhibit, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), [NARA 5722336](https://catalog.archives.gov/id/5722336), at 13,249 × 11,481. All coordinates here refer to the full sheet, measured from top left, bow to the right. On the shelter deck the transverse wall is near column 1866. A central projection runs forward to column 1905, from row 9597.5 to 9655. The short marks inside do not establish its function. The door symbol beside it is above the centreline, on the smoking room side.

On the [comparative C plate](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) rendered at 13,000 pixels wide, use the [study 343 registration](sprint343.md). No. 6 spans 148 px over 3.048 m. The enclosure runs from column 927.5 to 970.5, rows 828.5–896.5. That gives 0.89 × 1.40 m against 0.94 × 1.39 m on the exhibit. Its function and height are unclear. The comparative plate shows the door on the general room side. [Payne, page 1](https://www.encyclopedia-titanica.org/community/attachments/titanics-steering-engines-pdf.41805/#page=1) also describes access there. The [Swiss publisher](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) cautions that its plans describe the class. The two diagrams may share source material.

The old door centre at +0.66 m fell inside the projection on both readings. The fitted enclosure is hollow, 1.40 m across and 0.94 m deep, with estimated full-height walls. The 0.90 m opening now centres 1.35 m to starboard, giving 0.20 m of wall between it and the enclosure. The door opens toward the public room as suggested by both swing marks. The hinge and dimensions remain estimates. Shorten only the inboard last settle to 1.36 m and move its centre outboard to +2.52 m to clear both aisles. This size is a fit choice. Neither print specifies the bench.

## Register the tunnel to C

First use [study 335](sprint335.md) to place P and O at profile columns 1999 and 2710. Derive horizontal scale from 57 ft. To transfer a profile column to C, match the rudder axis and the after side of No. 6. The profile columns 1561 and 2507 correspond to C columns 1553.5 and 2509.5. Use straight interpolation between these controls. Check the unused forward hatch side at 2624.5. It maps to 2628.24 against about 2629 on C. Do not apply this local scale down the whole ship.

| Mark | Station from exhibit, m | Fitted, m |
| --- | ---: | ---: |
| Cargo end | 210.11 | 210.11 |
| P | 211.46 | 211.46 |
| Front of projection | 213.66 | 213.54 |
| Steering partition | 214.60 | 214.48 |
| Stock | 222.16 | Sector 222.20, exterior stock 221.70 |

The small disagreement at the screen fits within the reading uncertainty. The independent comparative registration puts the screen near 214.45. Keep its station. The stock discrepancy needs separate review. For height, read C, D and E at rows 3087, 3210.5 and 3324.5 between columns 2003 and 2040. Using the local model C–E interval gives 42.12 px/m vertically. The [reported after C–D interval](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) predicts D at row 3208.96.

## What still blocks the climb

The front of this enclosure lies 2.20 m aft of P on the registration. Perturb all seven horizontal controls independently by ±5 pixels. All 128 corner combinations still give 1.69–2.73 m of offset. That range tests reading sensitivity. It cannot account for systematic distortion or a mistaken identification. The strip just forward of P projects to the public rooms on C and the [bath reservations on D](sprint349.md). The small C projection overlaps the *other*, more distant centre reservation on D. Both fitted decks remain closed. There is no documented offset passage. The [inquiry testimony, questions 19924–28](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php) locates the destination but does not identify the crossing level or the opening. Leave the [steering cutaway](sprint315.md) and peak ladder separate.

After export, rebuild the atlas, door register, route survey and graph. Run `node viewer/check-354.mjs` together with checks 34, 46, 52, 71, 75, 95, 315, 343 and 349. The focused check measures 54 support points on D and C, checks the two enclosures against the meshes, exercises both sides of the door, and probes the approach at the centre and 160 mm either side. The pilot gave 1,449 path samples, 220 mm minimum leaf centreline clearance to nearby registered obstacles and a continuous C-only route from the well to both aisles. The leaf and associated moving trim are excluded from the stationary scan only at their own threshold. The iron sill is under 40 mm. No through-deck or tank access was added.
