# 462 · Five sanitary rooms beside the forward E Deck stairs

[Visit the port row](https://rmstitanic.app/explore/?start=WCPORT462) or [look aft across the starboard room](https://rmstitanic.app/explore/?start=WCSTBD462). Both aisles beside the stairs now lead from the cross passage to the room doors. The model has **14 provisional WC positions and nine basins**. The comparison plan suggests roughly five more positions than we can currently place.

![Plan of the forward E Deck sanitary rooms, doors, approaches and blocked former route](plan-462.svg)

## Evidence and limits

The [British inquiry report on accommodation, E Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places 44 seamen to port. It describes crew and third-class sanitary spaces aft and to starboard of them, and more third-class lavatories before the cross passage. It gives neither appliance totals nor individual door locations.

The [comparative E Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) shows a single row beside the seamen and paired rows to starboard. The [publisher’s notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) explain the Olympic and Titanic provenance and changes to the interiors. To repeat the reading, render the plate 13,000 pixels wide and crop 731 × 1,310 from (10,400, 180), bow right and port above. Count intervals between partitions at x 258–346, y 156–424 on the port side and x 266–434, y 855–1094 on the starboard side. The apparent divisions suggest seven, six and six places. The end marks are ambiguous. Neither this count nor an exclusive crew or passenger assignment for each room is established for Titanic.

## Placement trial

The port bank and its starboard counterpart each have five places at 700 mm pitch with six screens, beginning 6.340 m off centre. The forward starboard row has four places at 770 mm pitch with five screens beginning 5.045 m off centre. This adds five WCs to the [earlier trial](sprint163.md). Keeping the approaches to the existing doors, basin stands and side lights clear limits the rows to 5 + 5 + 4. Closing the remaining two, one and two positions requires a fresh reading of the entrances and room boundaries. Cubicle doors remain unresolved. The [basin mounts](sprint167.md) remain provisional. [Olympic auction lot 269](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=12) supports porcelain basins with taps in another space only.

Existing doors stay at the following model coordinates in metres. Positive x points to starboard and station s increases aft. Door positions and independent entrances are estimates.

| Room | Register | Entrance | From | x | s | Model fittings |
|---|---|---|---|---:|---:|---|
| E123 | R36-210 | X1802 | E008 | −4.92 | 6.2825 | 5 WCs |
| E124 | R36-211 | X1803 | E008 | −4.92 | 8.1475 | 3 basins |
| E007 | R36-212 | X1804 | E122 | 4.92 | 2.245 | 4 WCs and 3 basins |
| E125 | R36-213 | X1805 | E009 | 4.92 | 6.2825 | 5 WCs |
| E126 | R36-214 | X1806 | E009 | 4.92 | 8.1475 | 3 basins |

The divider moves 105 mm aft to s 7.320 to clear [lights 201 and 202](sprint461.md). The [starboard stair aisle](sprint409.md) X1748 has a port counterpart X1799 at x −4.43, s 12.96. X1800 crosses the centreline at s 6.29 between hatch trunks and X1801 continues to the [forward passage](sprint460.md) at x 4.43, s 5.38. X826 at x −8, s 12.96 remains a review point. The exported wall at s 12.9484 blocks it.

## Reproduction

Run `node viewer/check-462.mjs` against the exported ship. At 1×, 3× and 6× with 20, 30 and 60 updates per second, the test reaches 23 fixture destinations in 207 approaches and returns 45 times to s 14.32 through the working doors. It checks the two aisles with 18 rays, the wall at X826 at three heights, and the divider with 36 rays. Run `node viewer/check-163.mjs` for the 14 closets, 17 screens and nine basins and `node viewer/check-167.mjs` for their basin mount contacts. These checks establish clearance within the reconstruction. The original layout remains open to revision.
