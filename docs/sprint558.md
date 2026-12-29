# Eleven starboard rooms on E Deck

[Look out through light 1776](https://rmstitanic.app/explore/?start=EPORT501). Turn toward the bow to see the door into the cross passage. Follow that passage inboard to the passenger alley. The [starboard door at N](sprint553.md) is aft of this junction.

[Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) shows four rooms marked for two people and seven marked for four here. Replacing [six provisional bays](sprint550.md) adds five rooms and twelve sleeping places. **The 36 places are a reading of the drawing.** Titanic’s final allocation and the class of each room remain open questions.

![E Deck plan with three groups of rooms around No. 4 hatch, showing berth stacks, openings, washstands and sightlines](plan-558.svg)

## Reading the plans

Bow is to the right on both the 1911 plate and the [comparative E Deck drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf). We scaled both between N and O using the [registered 54 ft interval](sprint542.md). The plans may share a source. The [publisher’s notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) describe differences in the subdivisions.

| Group | Fitted station limits in metres | Printed places by room | Approach |
|---|---|---|---|
| A | 165.80–169.49 | A1 and A2 each 2, A3 and A4 each 4 | A1 opens directly onto the main alley. A2–A4 use the cross passage at 170.02. |
| B | 170.55–174.60 | B1 and B2 each 2, B3 and B4 each 4 | B1, B3 and B4 share the first cross passage. B2 opens onto a short return at 175.16. |
| C | 178.01–181.35 | C1, C2 and C3 each 4 | All three face the passage at 181.825. |

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) identifies a second-class entrance and counts 19 second-class rooms off the starboard alley. The model already assigns 19 farther forward. We have kept the labels here neutral until the direct and transverse entrances can be reconciled across E Deck.

The drawn divisions are about 7.42 and 9.63 m from centreline in A and B, and 6.70 and 9.27 m aft of N. The model uses 7.37 and 9.57 m, then 6.67 and 9.04 m. Each middle room extends around an angled partition toward the hull. The slight offsets between paired two-place rooms are still straight in the model. The [room schedule](spaces/rooms36.csv) uses rectangles, so the angled ends need checking against the plan when assigning viewer comments.

The short return to B2 is a working interpretation of the door by the service space. Its floor ends at station 175.72 and 6 m from centreline. The [projected No. 4 hatch](spaces/clearances.csv) begins at 175.90 and 6.12 m. The service room’s purpose, the stores entrance by light 1816 and the next bank on E075 still need evidence.

## Which fittings moved

The [joint Olympic and Titanic brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) gives a comparison for the berth and washstand design. We fitted 18 double tiers and kept six washstands. Their locations, the orientation of each berth, door widths and hinge sides are estimates.

Moving just the partitions cost three seated views in the first trial. We compared the outer line on the drawings with the model’s hull and stepped the lining out to 12.94 m in A, 12.77 m in B, 11.98 m in C and 11.87 m along the aft passage. The wall beside light 1764 is at station 169.49, leaving 260 mm to the opening centre. No exterior glass moved.

| New location | Side lights | Verified viewing positions |
|---|---|---|
| A3 and A4 | 1740 and 1755 respectively | Standing and seated |
| Forward cross passage | 1764 | Standing and seated |
| B4 | 1776 and 1796 | Standing and seated |
| C3 | 1828 and 1839 | Standing at both, seated at 1828 |

The former bay wall beside light 1850 ended only 10 mm beyond its centre. That wall is gone. The opening lies beyond the new aft passage, and its intended room remains unresolved.

## Following older comments

The letter keys above are local to this study. The viewer retains the original group and door numbers where possible. A saved position from the old layout can now land in a different room or passage.

| Fitted room IDs in order | Diagram keys | Door assemblies |
|---|---|---|
| R36-160–165 | A1, A4, B4, B2, C3, C1 | 920–925 |
| R36-366–370 | A2, A3, B1, B3, C2 | 1631–1635 |

The atlas uses X864 for the direct entrance to A1 at station 166.54. The previous representative, R36-163 at 174.465, is now B2 off the short return. The [door register](spaces/doors32.csv) records individual assemblies. The [sightline register](spaces/sightlines485.csv) identifies the new room for each light and leaves the room blank at the passage opening.

## Checks on the export

[Check 558](../viewer/check-558.mjs) tested 7,035 hull positions with a minimum margin of 215 mm, walked all eleven doors both ways at three speeds and checked 3,223 positions along the paths. [Check 501](../viewer/check-501.mjs) made 117 trips to the seven lights with 396 door selections. [Check 485](../viewer/check-485.mjs) verified the sightlines and aperture rims. [Check 474](../viewer/check-474.mjs) found no furniture blocking the door swings. [Check 550](../viewer/check-550.mjs) repeated the routes through the main alley and stair entrance, including the new turns off the alley.
