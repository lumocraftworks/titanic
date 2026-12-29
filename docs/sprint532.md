# Study 532 · Where the engine-room stairs lead

[Start at the controls](https://rmstitanic.app/explore/?start=CONTROLS72). Cross the gallery between the two engine-order dials, then walk forward on the port side to descend. The [engine-room ladder to E Deck](https://rmstitanic.app/explore/?start=ENGINEEXIT) lies farther aft. Both are working routes in the model. Neither provides a landing in the port refrigeration recess.

[Inspect the turbine room](https://rmstitanic.app/explore/?start=TUR). The [escape preview](https://rmstitanic.app/explore/?start=TURBINEEXIT) illustrates a climb through a separate cutaway. A climb straight up from its current starting point would meet a frame below E Deck. **Both upper spaces remain under review.**

![Plan of the model's stair, through ladder, proposed access points and turbine cutaway with two sections showing obstructions](plan-532.svg)

## What the witnesses distinguish

[Edward Wilding, questions 19921–22](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php) describes the reciprocating room ascent through the engine skylight, doors at E Deck and a turbine ascent at the base of the fourth funnel. [Thomas Ranger, 4170–71](https://www.titanicinquiry.org/BOTInq/BOTInq05Ranger01.php) confirms a ladder up the after funnel. [Frederick Scott, 5573–88](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott01.php) and [5718–21](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php) distinguish a climb from the turbine room, passage along the working alley and a separate descent to release the greaser in the tunnel. His later passage through opened watertight doors was a different journey.

These accounts establish the routes' purposes. They leave the precise ladder axes, intermediate gratings, casing doors and service access to the evaporators unresolved. The electrical-room ladder and the shaft tunnel escape cannot establish either upper landing.

## K to L · Reciprocating engines and refrigeration

The [1911 refrigeration account](https://www.encyclopedia-titanica.org/refrigerating-installation.html) puts two machines at floor level on the port side, four evaporators in an insulated recess above, three brine pumps on that level and return tanks higher on G Deck. The [machinery plan, Plate VIII](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/Plate8-PlanOfEngineRooms.jpg) informs the floor arrangement. The [starting controls](sprint72.md) and their central gallery have a different function.

On the joint Olympic and Titanic [Figure 53](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/53-SectionThroughReciprocatingEngineRoom.jpg), use the 1,000 × 743 image, beam about 948 pixels and keel near row 699. A local platform on the drawing’s right near row 484 lies roughly 6.36 m above keel. The Lower Deck line around row 410 is about 2.19 m higher. These estimates use 28.04 m across the beam. A five-pixel change moves a reading by about 0.15 m.

The [study 209 wing cover](sprint209.md) sits 7.39 m above the model keel, about 1.03 m higher than that platform estimate. Check the section plane, the identity of the support plate and the G Deck height together before moving machinery. At 11.93 m to port and station 137.58 m, the [recess](sprint212.md) has only 1.29 m between its inner floor and lid before allowing for evaporators. The top of the lid clears the G Deck underside by 144 mm. A pump rack occupies the same wing farther forward at station 134.83 m.

At 11.09 m port, [study 603](sprint603.md) brings X195 onto the G Deck turn. The floor remains continuous underfoot and the viewer has no ladder there. Its lower point and X196 pass through the engine at 6 m port, station 136 m. Leave these proposals open for research. Seek a port-wing section showing the pump service aisle, access panel or door and connecting steps.

## L to M · Turbine and condensers

The joint [Figure 51](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/51-SectionThroughTurbineRoom.jpg) shows condensers on both sides of the turbine. On the 1,000 × 764 scan, take keel row 718 and a beam of about 968 pixels. The atlas reference height of −16 m is 8.424 m above keel, near row 427. It crosses machinery. The section cannot rule out local gratings at other stations.

* X199 and X200 at 6 m port, station 151 m encounter the turbine and exhaust pipe. The G Deck floor remains intact at 11.09 m port there and at X284, 11.09 m starboard at station 149 m. No lower walking area reaches either outer point.
* The X314 atlas sketch starts at 4 m port, station 151 m. The viewer cutaway starts at 4.08 m port, station 153 m. Neither point comes from a measured ladder plan.
* At the viewer start all 441 upward rays over a 420 mm square meet the frame at −10.874 m. The E passage at 5.78 m port is about −10.218 m. A second 21 × 21 grid across the approach to port meets the wall in all 441 cases, including 21 hits on the low iron trim. These tests exclude one vertical climb and lateral exit in this model. Look for the actual air trunk and grating arrangement before opening a wall.

## How the route check counts space

The [current register](spaces/access.csv) assigns the 18-step gallery stair X1249 to Hold017. This replaces the older identifier used in [study 26](sprint26.md). Its 1.14 m wide flight rises from −21.35 to −17.74 m. The platform spans stations 125.78–138.08 m and reaches 2.14 m either side of centre. X1527 passes from Hold017 to E063 without stopping on Orlop. The [through-ladder study](sprint517.md) distinguishes such crossings from a usable landing.

| Upper envelope | Connected engine-floor points | Gallery points | Stair points |
| --- | ---: | ---: | ---: |
| Orlop020 · K–L | 311 | 68 | 12 |
| Orlop021 · L–M | 123 | 0 | 0 |

Run `node viewer/check-532.mjs`. The survey follows outgoing links from the forward D landing. Of 514 points above, 513 pass the movement and body checks. One stair sample rounds the 125.78 m endpoint to 125.8 m in the decimetre graph. The test verifies its link to the gallery at 125.9 m and walks the exact transition. It checks both directions of X1527 at 401 positions.

The gallery circuit passed 54 walks across three offsets, both directions, 1×, 3× and 6× and 20, 30 and 60 Hz. The detailed 1× runs at 60 Hz included 11,136 overhead checks at seated and standing eye heights of 1.15 and 1.65 m. Checks 26, 72, 209 and 212 separately verify shaft projections, tread heights, controls, pump supports and the recess. No new opening was added.
