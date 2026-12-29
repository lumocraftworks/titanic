# No. 1 hold beside the firemen’s stairs

[Study 622](sprint622.md) adds the separate Orlop inspection and checks the paired side plates on both levels.

[Start in the Lower Orlop](https://rmstitanic.app/explore/?start=HOLD1). Walk aft onto the No. 1 hatch boards. About half a metre before the end of the cover, turn towards either side of the ship. Step down beside the boards and continue aft to bulkhead B. Both routes return the same way. The stairs inside the central casing still bypass this level.

![No. 1 hold with the two side bays beside the closed staircase housing, the former stop and the location of bulkhead B](plan-596.svg)

## What ended at the wall?

In the [earlier fit](sprint563.md) the full width of the cargo deck stopped at station −11.9000 m. The cover ends at −11.9212 m. That leaves only 21 mm between the boards and the wall. A visitor could step off either side, but there was no space to go farther aft.

The [inquiry compartment schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives 45 ft between A and B. With [A at −22.6292 m](../exterior/frame204.py), B lies at −8.9132 m. The omitted length was 2.9868 m. [Court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) carries both deck lines to B. In the 790 × 535 crop at (10870,3490) the bulkhead is at column 87, the Orlop near row 137 and Lower Orlop near row 236. The profile alone cannot tell us which parts of the width are clear.

[The Shipbuilder, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up), a joint 1911 plan, shows space on either side of the hatch running aft to B on both levels. The paired stair symbols sit on the other side of B. There is no transverse stop at the aft hatch edge. The tank top outline below marks the hatch overhead.

## Independent width check at B

Use the 10940 × 5600 scan. Crop from column 9077, width 830. The bow points right. Read the hull lines a few pixels either side of the thick bulkhead and interpolate across it. Use the 13.716 m A–B interval for each crop separately. The apparent half breadth is **half the row separation** of the two port and starboard lines, multiplied by the local longitudinal scale. Equal scan axes are an assumption.

| Level | Top row, height | A / B columns | Port / starboard rows, inner pair | Outer pair | Apparent half breadth | Fitted hull at deck |
| --- | --- | --- | --- | --- | --- | --- |
| Orlop | 3256, 690 | 754 / 211 | 100 / 533 | 86 / 545 | 5.47–5.80 m | 5.80 m |
| Lower Orlop | 3836, 680 | 726 / 185 | 226 / 622 | 215 / 634 | 5.02–5.31 m | 4.79 m |

Allow roughly ±0.1 m for reading the lines, plus drawing and registration uncertainty. The two strokes may indicate different surfaces. These ranges support a comparison only. The fitted hull near the Lower Orlop appears narrower by about 0.23–0.52 m per side. The upper comparison is much closer. Preserve the present hull pending an independent body plan and local deck heights.

## What the reconstruction assumes

The [two bays](../exterior/return596.py) restore about 12.26 m² of gross Lower Orlop deck. Both plates continue at the [existing sheer and 8 ft interval](sprint563.md). They follow the loft with a nominal 280 mm lining inset. The [1911 framing description](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) supports closer framing forward. The five additional stations per side follow [study 204’s trial 24 in spacing](sprint204.md) from A. Neither this pitch at B nor the thickness of the lining is confirmed.

The fitted staircase casing stands **forward of B**. [Study 567](sprint567.md) explains the competing registrations and the conflict at the stair foot. Its lower landing is 2.185 m either side of centre. Keep the cargo lining at 2.235 m, leaving 50 mm to the stair enclosure. This clearance, the central stop and the inspection paths at 3.08 m either side are modeling choices. They preserve the working stairs and leave the central position open for review.

## Can a cargo worker get in?

[The dock rules, regulation 6](https://upload.wikimedia.org/wikipedia/commons/4/49/UKSRO_1904.pdf#page=179) and [Carlisle’s deposition](https://titanicinquiry.org/lol/depositions/carlisle1.php) support hold descent during cargo work. Neither locates a permanent landing at these boards. [Wilding on exhibit 4-a](https://titanicinquiry.org/lol/depositions/wilding04.php) describes the protected crew passage. [Questions 20380–91](https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding03.php) discuss a hypothetical watertight enclosure for the hatch. Neither establishes a door from either spiral into the cargo space.

Keep [X331 and X332](sprint541.md) as proposals. The starboard projection at No. 1 still strikes the narrowing shell. At No. 2 the [Orlop closure](sprint564.md) remains between the cargo and the upper approaches. The new bays improve movement inside Lower002. They leave Lower002 and Hold003 separate from the main walk. A hold ladder detail or a marked landing and casing connection is still needed.

## Reproduction

Run [check 596](../viewer/check-596.mjs) with `node viewer/check-596.mjs` after the export and route survey. Use `--geometry596` to omit the graph check before registration. The test compares the two deck surfaces and their undersides, measures the shell and stair clearances, checks both sides of the previous stop and the new closure at B, and walks each side both ways at three speeds and three frame rates. It requires the two tips and the original bay to form one isolated set of Lower Orlop samples. Repeat checks 37, 204, 318, 541, 563, 564 and 567.
