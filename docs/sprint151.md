# Study 151 · Which side of L held the engineers’ mess?

[Study 147](sprint147.md) used the existing model label in R36-112 to locate the engineers’ mess. Registration of the [comparative E Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) puts the labelled room **forward of L**. Moving the existing furniture trial into R36-111 keeps a single mess in the model. Its individual doors, seat type and table count remain provisional.

## Reproducing the comparison

Render the whole sheet at 13,000 pixels wide, bow right and port above. Pixel coordinates below start at the upper left. The crop at x 4130, y 50, width 1290 and height 510 includes both reference lines, the room labelled ENGINEERS MESS and its neighbouring stair and pantry. The crop at x 3520, y 40, width 1210 and height 485 continues aft of L. Those smaller subdivisions do not support a second mess there.

Double the [study 50](sprint50.md) reference columns from the 6,500 pixel rendering. The [inquiry compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives 69 ft between K and L. The [project datum](sprint26.md) places K at station 120.0172 m and L at 141.0484 m. Columns 5230 and 4206 respectively give 48.69 pixels per metre. Subtract the distance right of column 4206 divided by this scale from 141.0484 to get station in metres aft of the forecastle break.

The mess end lines near columns 4944 and 4514 give roughly **125.9–134.7 m**. The value is a reading of a comparative print. A five-pixel change is about 0.10 m before allowing for differences between ships, plan revisions or registration error.

| Model bay | Alongship limits in m | Approximate longitudinal overlap | Decision |
| --- | --- | --- | --- |
| R36-110 | 125.785–128.96 | 3.07 m | Preserve the storekeeper division pending a better plan |
| R36-111 | 129.04–135.94 | 5.68 m | Fit the common part of the two outlines |
| R36-112 | 140.08–146.71 | None | Remove the duplicate mess identification and leave the service bay unfurnished |
| R36-113 | 146.88–150.91 | None | Retain its lining and working door as a service return |

The longitudinal overlap exposes an unresolved discrepancy at R36-110. The comparative drawing also suggests entry near the stair at the aft end of the mess. It does not validate the current centre door on Scotland Road. Keep that working entrance provisional. A Titanic-specific final plan is needed before merging bays or relocating doors.

## Fit and walkthrough

The trial keeps two groups at stations 130.78 and 133.82 m. Table length falls from 1.86 to 1.63 m and bench length from 1.76 to 1.53 m. This leaves a 1.41 m cross aisle for the current opening. All parts sit within the overlapping longitudinal band. The heights, widths, feet and joinery remain the [study 147](sprint147.md) trial. Inspect level E at x −10.72 m, station 132.49 m, yaw −2.23 and pitch −0.44.

On the rebuilt model, `node viewer/check-151.mjs` ran both studies. All 7,296 enclosure probes passed across the four bays. Minimum sampled hull clearance was 438 mm. The checks covered all 24 feet, the exported furniture bounds, 24 approaches to bench ends, three working doors and F–E–F walks at 1×, 3× and 6×. The service return lining remains closed where the passage turns.

[The table trial forward of bulkhead L](views/review153/153-MESS151.jpg)
