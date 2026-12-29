# Study 573 · Two rooms above the port refrigerating engines

[Study 598](sprint598.md) revises the pipe runs between the existing sleeves and pump rack. The crossing is within the evaporator room. Access from the engine floor remains unresolved.

[Start beside the brine pumps](https://rmstitanic.app/explore/?start=PUMP573). Turn forward and walk around the end of the rack. Then use [the evaporator room viewpoint](https://rmstitanic.app/explore/?start=EVAP573). Follow the pipes aft and turn to port behind the insulated case. The two rooms share a wall. The drawing gives us their names and positions but leaves their entrances unresolved. Use **Viewpoints** to move between them.

![Plan of the two refrigeration spaces above the engine room with separate inspection walks, a closed partition and the tested approach from below](plan-573.svg)

## Where the pumps belong

The [1911 account in The Shipbuilder](https://www.encyclopedia-titanica.org/refrigerating-installation.html) places two Hall refrigerating machines on the port engine-room floor. Four evaporators and three brine pumps occupy the Orlop level above them. The brine return tanks sit higher still on G Deck. Compare the [floor machines](https://rmstitanic.app/explore/?start=HALL209) and the [open return tanks](https://rmstitanic.app/explore/?start=PIPE212).

On [Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) two compartments appear side by side on the Orlop. The forward one is marked for brine pumps. The larger one aft is for carbon dioxide evaporators. The pump centres in [study 209](sprint209.md) were at station 134.83 m, inside the larger compartment. Moving the pump rack **3.36 m forward** puts it on the correct side of the partition. Two pipes now continue through separate openings in that wall to the [insulated equipment case](sprint212.md).

To repeat the measurement, use the 10,940 × 5,600 scan with the bow right and port up. Crop 1,030 × 630 pixels from column 3,440 and row 3,030. The [69 ft K–L interval](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) spans 789 pixels. Subtract each column from 914, multiply by 21.0312 / 789 and add 120.0172 m. Four to six pixels of reading uncertainty correspond to about 0.11–0.16 m.

| Boundary | Local column | Measured station | Fitted station |
|---|---:|---:|---:|
| K | 914 | 120.02 m | 120.02 m |
| Forward pump room wall | 534 | 130.15 m | 130.13 m |
| Dividing wall | 438 | 132.71 m | 132.75 m |
| L | 125 | 141.05 m | 141.05 m |

The model retains the existing return at 140.61 m, about 440 mm forward of L. The inboard side near row 231 measures about 8.96 m from the centreline near row 567. The new boundary lies 8.94 m to port. At the outer side the existing lining at 13.42 m leaves the fitted room about half a metre narrower than the drawing suggests. The small jog near L, projecting webs, exact insulation and pipe routing remain estimates. Plate V describes the two sister ships together and predates Titanic’s completion.

## Height of the working flat

The [earlier section study](sprint532.md) found little space below G. At 11.93 m port and station 137.58 m, the former platform was 1.597 m below the G plate. The 1.29 m height inside the insulated case describes the equipment enclosure. It cannot establish the clearance needed for someone to inspect it.

[Figure 53](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/53-SectionThroughReciprocatingEngineRoom.jpg) shows the wing platform at about row 484 on the right of the 1,000 × 743 scan. Lower Deck is near row 410 and the keel near 699. Scaling 948 pixels across the 28.04 m beam gives two estimates.

* The platform is about 2.19 m below Lower Deck.
* The platform is about 6.36 m above the keel.

The model cannot match both measurements with the current G Deck. The new flat uses the same elevation as the controls gallery, −17.74 m, about 706 mm lower than the earlier fit. It lies 2.303 m below the G underside at the sample point and 6.684 m above the keel. That leaves a 324 mm difference from the keel reading. The exact section plane and correspondence of the two deck lines remain uncertain.

The [wing supports](../exterior/wings201.py) now end at the lowered flat. The [casing frames](../exterior/plant26.py) start above the new overhead, retaining the existing [stair recess](sprint188.md). The fitted ceiling gives 2.106 m of headroom. The wing and the [controls gallery](sprint72.md) have separate floors with no bridge between them.

## Could the crew climb up here?

From the lower engine room, a test walk turns inboard at station 129.78 m to 9.54 m port and continues aft 50 mm. A 420 mm square has floor support there. The 3.61 m rise to the wing clears the model, but every sideways probe meets the closed forward wall of the pump room. This is a useful place to look for an access detail. A clear vertical line alone cannot locate a ladder.

[Wilding, questions 19921–22](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), describes the route up through the engine skylight and exits to E Deck. Neither his account nor [the engine-room plan](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/Plate8-PlanOfEngineRooms.jpg) establishes a stop on this flat. The old projections X195 and X196 still meet machinery. **Orlop020 remains open for research.** A builder’s plan showing a ladder foot, grating and compartment doors would help distinguish the possible approaches.

The route survey now records **two separate walks** within Orlop020. Each ends inside its own compartment. The control gallery remains part of the Hold walk even though its floor is at the same height. The viewer uses the position of the observer to select the deck for the plan and feedback.

Run [check 573](../viewer/check-573.mjs) after export and route registration. It checks the two groups of survey points, then exercises the inspection walks in both directions at three speeds and three frame rates, with 5,949 floor and overhead samples. The lower approach has 18 walks, 441 vertical rays, 181 body positions and 399 wall probes. Repeat checks 26, 60, 64, 188, 196, 201, 209, 212 and 532 for the surrounding machinery and routes.
