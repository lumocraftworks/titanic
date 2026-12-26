# E Deck wardrobes, dressing tables and a washstand

> **Update.** [Study 444](sprint444.md) fits the seven deferred washstands with an earlier turn. [Study 446](sprint446.md) revisits the remaining E-1 and E-2 fittings. The trial below records the earlier arrangement.

[Look at E-9 from the aisle](https://rmstitanic.app/explore/?start=ECASE442). Entering from the short passage, the first two fittings along the alley wall are a shallow wardrobe and a dressing table. The frame for berths 1 and 2 comes next. The same order appears in E-3, E-5, E-7, E-16, E-18 and E-20.

![E-1 and E-2 and a trial detour in E-9](plan-442.svg)

## Reading the marks

On the [White Star passenger plan](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), compare [sheet 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) with the [key on sheet 002](https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg). The key at (602, 3140), 560 by 280 pixels, identifies W as wardrobe, D.T. as dressing table and W.B. as wash basin. Inspect sheet 004 at its full 6,000 × 4,000 pixels, bow right. Start at (3100, 3205), 720 by 300 pixels, then follow the same wall aft in the adjoining crop at (2380, 3205), 750 by 300 pixels. The dark digits belong to berths. The boxed letters identify furniture.

| Rooms | Added here | Interpretation still open |
| --- | --- | --- |
| E-1 | Entrance wardrobe and single-bowl washstand against the forward end | The dressing table opposite the bed needs a separate fit along the approach. |
| E-2 | Two entrance wardrobes facing each other | Check the forward washstand against the unexplained 16.25 m side light. |
| E-3, E-5, E-7, E-9, E-16, E-18, E-20 | One wardrobe and one dressing table in each | Test the paired wash basin marks against the walking space and sightlines. |

These 18 pieces use the [same joinery as the outer rooms](sprint441.md). The [D Deck comparison](sprint332.md) and [cabins across the alley](sprint437.md) inform the dimensions. The alley cases are 315 mm deep. The tables are 390 mm deep and 779 mm high. Dimensions, orientation of fronts, shelving, mirror, handles and the form of the bowl are inferred. The key's water supply note stops at D Deck. We leave the supply fittings open.

## What prevents seven more washstands

We tested E-1's 812 × 485 mm footprint at the end of each of the seven inner rooms, 80 mm off the shared end wall and 8.43–9.242 m from the ship’s centreline. All 42 attempts to follow the current paths through those trial boxes failed. Turning earlier and stepping out to 9.46 m cleared the boxes on all 42 attempts. That turn leaves only 8 mm beyond the viewer’s 210 mm collision allowance at the cabinet side. The existing seated viewpoints at 8.55–8.57 m would be inside the cabinets. We left these seven positions unbuilt pending a better fit. The [existing light checks](sprint439.md) remain in force.

## Export checks

Run `node viewer/check-442.mjs`. It checks all 18 exported footprints, heights, feet and collision areas against the sloping deck. Among the sampled fixed wall, jamb, bed and adjacent furniture surfaces the smallest gap was 24 mm. The closest moving leaf passed 62 mm away at half-degree sampling. The nine installed approaches passed 54 traversals, both directions at 1×, 3× and 6×. The two seven-room trials use collision boxes only. They do not add geometry or move the doors.
