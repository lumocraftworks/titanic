# Study 521 · Two doors into No. 3 reserve coal

[Study 585](sprint585.md) identifies the fresh-water tank at C on the court section and tank-top plan. Both lanes now end at that tank. The two ordinary reserve doors and both slides retain the fit described below.

[Face the starboard coal door](https://rmstitanic.app/explore/?start=COAL521) or [try the port door](https://rmstitanic.app/explore/?start=PORT521). Open the door and walk forward into No. 3 hold. Return through the same opening. From inside the protected box, the middle door forward leads to the firemen’s passage. The one aft leads to [No. 6 stokehold](https://rmstitanic.app/explore/?start=STOKE).

![Fitted tank top plan showing two forward hinged doors on either side of the firemen’s passage, two central sliding closures and the less certain side pockets](plan-521.svg)

## Why the door belongs here

[Edward Wilding, discussing Exhibit 4-a](https://titanicinquiry.org/lol/depositions/wilding04.php), explained why the shipyard avoided putting coal against a working watertight door. No. 3 hold could serve as a reserve bunker. A watertight box at the after end of the pipe tunnel allowed crew to reach the reserve coal through ordinary doors. A separate watertight closure opened into the stokehold. The [British inquiry’s footnote at bulkhead D](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) identifies the pair of watertight doors protecting the forward boiler room.

The earlier [bunker study](sprint51.md) put ordinary doors in the **sides** of a narrow passage. Those openings lead only into the transverse bunker aft of D. In the [1911 joint plan, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up), two swings appear in the **forward face** of a wider box, flanking the central tunnel. That arrangement reaches the two sides of the reserve hold. The tunnel walls stay continuous. The [cargo cover](sprint318.md) and [mail floor](sprint518.md) above stay closed.

## Reading the tank top plan

Use the 10,940 × 5,600 scan with the bow to the right. On the tank top, C and D lie near columns 8,619 and 8,025. The 15.5448 m interval gives about 26 mm per pixel. The after face near column 7,917 puts the box length near 2.83 m. The model retains the existing 2.7432 m station interval.

Read the two arcs near rows 4,847 and 4,993 against the local centreline around row 4,912. These project to about 1.70 m to port and 2.12 m to starboard. The outer returns project to roughly 2.36 and 2.83 m. Thick outlines, skew and the early joint drawing limit precision. The fitted box uses 2.48 m on either side and the two doors use symmetric centres 1.74 m off the centreline. The direction of swing, exact hinges, 940 mm leaves and 890 mm clear openings are provisional.

| Access | Fitted station | Role |
| --- | ---: | --- |
| X148 | 22.1764 m | Vertical sliding watertight door to the firemen’s passage |
| X1858 and X1859 | 22.1764 m | Ordinary hinged doors to No. 3 reserve coal |
| X1513 and X1514 | 23.5480 m | Earlier transverse bunker pockets, moved outboard with the walls |
| X180 | 24.9196 m | Vertical sliding watertight door to No. 6 |

The two side pockets remain a separate inference. The plate also appears to show a fresh-water tank near C at the forward end of No. 3. Its width and the earlier inspection track near it need a separate check. The new walk stops at station 9.14 m. No equivalent crew entrance has been established for No. 2.

## Walking and clearance checks

Run `node viewer/check-521.mjs` after regenerating the model and route survey. The test made 54 return walks from No. 6 at three speeds, three frame rates and three lateral positions on both sides. Each walk raised X180 to enter the box, shut it again before using the reserve door and left X148 shut throughout. The tests also covered 36 guided traversals starting with closed reserve doors.

The exported leaves cleared their surroundings in 62 sampled swing positions, including both open and closed neighbouring doors. Across 2,275 floor and overhead checks the minimum headroom was 1.935 m. The raised centre plates reach 4.00 m above the floor in the model. Their fitted recesses now close overhead at 4.09 m.

The [route survey](spaces/access35.csv) now places Hold004 in the main route group. All 116 No. 3 cargo points in this survey connect to the forward D Deck landing, including 55 on the port side and 61 on starboard. The only crossings into the protected passage occur at the two reserve doors.
