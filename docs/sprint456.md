# A stepped partition for the greasers’ room

[Open the leading firemen’s door](https://rmstitanic.app/explore/?start=GWATCH456) beside the port spiral. Follow the port side of No. 1 hatch forward and turn inboard toward the bunks. The [greasers’ room](https://rmstitanic.app/explore/?start=GREASE451) has a second aisle and a small recess ahead of the hatch. From the landing the two doors look alike, but the rooms are different shapes.

![Fitted G Deck plan showing the division to port of the centreline, separate doors at the spiral landing and sleeping positions beside and forward of No. 1 hatch](plan-456.svg)

## What identifies the two rooms

The [British inquiry’s accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives 15 leading firemen and 30 greasers forward on G Deck. [Charles Hendrickson, questions 4920–4929](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php), places the greasers to starboard opposite his own quarters. That puts the leading firemen to port by inference. Counsel identifies G after an earlier suggestion of E. The report independently confirms the deck.

[Study 451](sprint451.md) left the two rooms equal in size. The [comparative G drawing](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) supplies a better reason to change the division than the difference in headcounts. The wall runs to port of centre. Just ahead of the hatch it turns farther to port, then meets the port shoulder of the casing. Two curved marks beside the spirals place the entrances at the aft end of the hatch.

## Registering the step

Use a 6,500-pixel rendering of the comparative drawing, bow right and port above. Crop 1,000 × 460 at (5500, 170). The projected 12-foot length of the hatch spans about 94 pixels between local columns 271 and 365. Using that as the scale gives 25.70 pixels per metre. The registration is local. The same opening cannot independently verify the scale.

| Control | Reading | Adopted fit |
| --- | --- | --- |
| Centreline and dividing wall | Rows 233–235 and about 219 | 0.60 m to port |
| Turn across the room | Column 399, approximately −16.90 m | Station −16.94 m |
| Short wall at the hatch shoulder | Row 180, about 2.06 m to port | 2.15 m to port, meeting the 2.25 m casing |
| Chain locker boundary | Column 576, approximately −23.79 m | Lower A at −22.63 m |

Stations use the forecastle break as zero. The local conversion is −11.9212 − (*column* − 271) × 3.6576 / 94 metres. The **1.16 m discrepancy at the chain locker remains open**. The [inquiry’s compartment dimensions](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) and [study 445](sprint445.md) govern the forward limit. The existing store landing remains separate. The model provides no door through A.

## How much of the accommodation fits

| Room | Gross fitted area | Places recorded | Places shown | Still unplaced |
| --- | ---: | ---: | ---: | ---: |
| G002 · Leading firemen | 27.69 m² | 15 | 12 | 3 |
| G003 · Greasers | 37.40 m² | 30 | 20 | 10 |

Areas are measured to partition axes, including the sleeping space beside the hatch. The hatch itself is excluded. Six paired stacks stand in the port room and ten in the starboard room. One starboard stack and one of its lockers lie slightly to port of the centreline. The partition determines which room they belong to. The two-tier arrangement, the eight lockers and their exact positions remain estimates. We could not substantiate additional tiers for the missing 13 places.

The doorways shifted 4.54 m aft to meet the landing. X1794 and X1795 now connect the two rooms directly to G072. The paired spirals continue to F and to the firemen’s passage below. G071 holds the hatch clearance once, replacing the previous overlap with both rooms. [Study 457](sprint457.md) checks the sidelights and [study 458](sprint458.md) covers the proposed wash places opposite the doors.

## Verification

* `node viewer/check-456.mjs` exercised every stack from the spiral landing. All 288 round trips passed with the doors initially closed, using two eye heights, three speeds and 20, 30 or 60 updates per second.
* `node viewer/check-451.mjs` repeated 24 round trips from F and the lower firemen’s passage. It checked both stair approaches and the evidence shown for each room.
* `node viewer/check-179.mjs` checked the new step, walls, floors, berths, locker vents and door frames in the exported geometry. Across all six watches it passed 42,080 probes and 18 landing returns. The smallest sampled hull margins for G were 349 mm to port and 350 mm to starboard.
