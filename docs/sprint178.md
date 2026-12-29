# Study 178 · Lower corners of the after cabins

## Evidence and limits

The comparative [G Deck](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) and [E Deck](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) sheets give the general relationship of the accommodation to the after stair and hatch. The [inquiry accommodation account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the after third-class circulation. None gives a usable section through these particular floor edges. The following adjustments are trial joinery within the [working hull](form.md). The offsets, timber sections, frame clearances and individual berth placements remain uncertain.

[Study 127](sprint127.md) moved two G Deck bays on each side inboard together. At the last pair the hatch and cabin wall axes now stand 700 mm apart. A further 90 mm translation would reduce this to 610 mm and the conservative gap between two projecting skirtings to 508 mm. Keep the passage and all cabin axes where they are. At [R36-127 on E Deck](sprint135.md) also retain the width beside the berth and the existing door swing.

## Why the original checks gave different clearances

The common enclosure test asks how close a rectangular envelope comes to the loft. It combines the largest outward projection, 51 mm beyond the wall axis, with the after face of the end partition and the bottom of the floor, 85 mm below the walking surface. Those three extremes occur on different pieces. Keep that conservative test in place, including its existing thresholds.

The second measurement casts transverse rays from the low vertices of the actual floor, lining and skirting to the same modeled hull. These are horizontal gaps, not shortest distances along the normal to the plating. Baseline values below are in millimetres, rounded to a tenth.

| Cabin | Plan margin before | Conservative envelope before and after | Previous floor edge | Previous side lining | Previous skirting |
| --- | ---: | ---: | ---: | ---: | ---: |
| G port R36-008 | 202.4 | 116.8 | 177.9 | 195.0 | 190.5 |
| G starboard R36-050 | 202.4 | 116.0 | 177.6 | 194.7 | 190.2 |
| E port R36-127 | 164.2 | 152.7 | 213.6 | 227.8 | 222.9 |

The physical E corner already cleared 200 mm at the sampled points. The matching E treatment carries the same joint through a similar narrowing bay. The 200 mm comparison is a project check, not a specified historical clearance.

## Working joint

Only the final bay in each run changes. On G the return starts at station 200.39 m, and on E at 195.68 m. Stop the side lining on the forward face of the after partition instead of carrying it through half the wall. Let the floor and skirting finish 5 mm behind the cabin face of the lining. The skirting still projects 14 mm into the cabin. Its previous concealed extension toward the hull is omitted. With the 74 mm trial wall this puts the end of the floor 32 mm inboard of the partition axis.

No door, berth, pillow, stand, stair or room boundary moves. Both G rooms retain one 1.88 × 0.59 m stack. The E bay retains its 1.95 × 0.64 m stack. Bed directions remain the hypotheses from studies 127 and 135. This fit supplies no additional evidence for an individual basin.

## Reproduction

Use BUNK127 to look aft at the port G berth. The corresponding E view is at x −7.64 m, station 196.33 m, yaw −2.73 and pitch −0.22. The joints below and behind the lining are checked directly in the export.

Run `node viewer/check-178.mjs` after rebuilding. It checks the new edge coordinates and samples the hull gap along all four low edges in each room. It also measures the original G passage at shoe height at four stations on each side, and walks both lanes on x ±3.08 m at 1×, 3× and 6× with the doors shut. With the [No. 6 cover](sprint559.md) in place the two sections at station 198.64 m measure 663 mm between coaming and lining. The other six retain one projecting skirt and measure 612 mm. The conservative allowance for two skirts is 598 mm. These samples exclude projecting door hardware. Use checks 124 and 135 for the original enclosure probes, berth fittings and door returns.

![After cabin edge](views/review181/181-LINING178.jpg)
