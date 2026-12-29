# No. 6 cargo hatch beside the F Deck cabins

From [F Deck, starboard](https://rmstitanic.app/explore/?start=HATCH602), look across the hatch to the port passage. On [G Deck](https://rmstitanic.app/explore/?start=HATCH559), look up to see the transverse beam supporting the boards above. The model previously showed a blank wall at each side on F and a flat ceiling below it on G. The hold remains a separate [inspection](https://rmstitanic.app/explore/?start=COVER6).

![Two passenger passages past the closed F hatch and a section showing its support above G](plan-602.svg)

## Locate the opening

On [1911 Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) at 10,940 × 5,600 pixels, crop 1,810 × 982 from (570,535). On the [comparative F plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) at 13,000 pixels wide, crop 1,440 × 600 from (1210,438). Port is above and the bow points right. The [publisher](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) notes differences between the sisters. Both drawings may derive from the same material.

Use [54 ft between N and O](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php). Starting at 194.0836 m, add 16.4592 m times the distance left of O divided by the column interval from O to N. Estimate widths using the same scale.

| Sheet | O, N columns | Hatch columns | Rows | Fore to aft, m | Width, m |
| --- | --- | --- | --- | --- | --- |
| Plate V | 969, 1606 | 773–893 | 415–630 | 196.05–199.15 | 5.56 |
| Comparison | 548, 1342 | 310–458 | 179–444 | 195.95–199.02 | 5.49 |
| Retained 18 × 10 ft fit | | | | 195.91–198.96 | 5.49 |

Five pixels represent 0.10–0.13 m. Like the [G and Orlop readings](sprint559.md), the F readings favour a slightly more aft position. Retain one aligned opening until a dimensioned lower plan resolves these differences. The passages flank the opening. Cabins meet its two ends. The passenger stair is farther aft, separated from the hatch by accommodation.

## Enclosure and working access

On [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), crop 620 × 710 at (2260,2910) on the 13,249 × 11,481 scan. The parallel lines near columns 246 and 364 continue down to the step over the hold. No corresponding step establishes a fixed F floor. [Jay Roches, reply 2](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/), citing *Titanic: The Ship Magnificent* vol. 1 pp. 193–194, describes enclosure at the ends on E, F and G and discusses removable passenger-space covers. This secondary account and the plans support the open sides. **The closed state at sea is a reconstruction.** An eight-inch coaming, 50 mm boards in two banks, portable beam section, seams and straps are estimates. The G coaming retains its own ten-inch fit.

The [dock regulation](https://upload.wikimedia.org/wikipedia/commons/4/49/UKSRO_1904.pdf#page=179) and [Carlisle’s deposition](https://titanicinquiry.org/lol/depositions/carlisle1.php) support access for cargo work. As in [study 541](sprint541.md), neither locates the flight. No evidence here connects a port or starboard passage to the hold. Keep X337 proposed. Orlop026 reserves O–P, with usable cargo from 194.17 to 210.11 m and an [unwalkable return](sprint338.md) of 1.35 m before P. The [watertight flat](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) keeps the tunnel separate below.

Run `node viewer/check-602.mjs` and `node viewer/check-559.mjs`. The F test samples the G overhead and F boards at 1,705 positions, checks 12 cross-passage views at two eye heights and walks each side in both directions at 1×, 3× and 6×. It rejects a transfer to the hold.
