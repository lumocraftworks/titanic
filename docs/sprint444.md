# Seven washstands and an earlier turn to the side light

[Enter E-9 beside the washstand](https://rmstitanic.app/explore/?start=EBASIN444). From the door, walk past berth 3 and turn to starboard before reaching the washstand. The passage behind the neighbouring room leads to the ship’s side. In [E-20](https://rmstitanic.app/explore/?start=ELIGHT439), switch from standing to seated. The sill hides the pane from the new position.

![The fitted return in E-9 and a comparison of seven seated sightlines before and after the change](plan-444.svg)

## Evidence for the placement

On [White Star’s first-class passenger plan](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), the [key on sheet 002](https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg) gives W.B. for wash basin. Open [sheet 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) at 6,000 × 4,000 pixels. Inspect the rooms along the starboard alley in rows 3205–3505 from columns 3820 to 2380, moving left toward the stern. The marks face each other across the end partitions between E-3 and E-5, E-7 and E-9, and E-16 and E-18. E-20 continues this arrangement at the next partition. We have not inferred a common water supply from the paired marks.

The drawing establishes the type and approximate position. The 748 × 485 mm cabinet is a fitted estimate using [the narrower E-4 case](sprint441.md). The mirrored back, bowl, shelves and pulls are comparative details. The key’s supply note extends through D Deck. No supply fittings have been added here.

## Why change the turn?

[Study 442](sprint442.md) tried an 812 mm cabinet. The new path then passed only 8 mm outside the viewer’s 210 mm allowance beside the case. The narrower cabinet improves that margin to 42 mm. The revised route starts turning 2.74 m inside the room and reaches 9.39 m from the ship’s centreline before turning again toward the light. Each cabinet stands 64 mm from the nearest bed. The smallest sampled gap to fixed wall and trim surfaces was 30 mm. All seven openings and their glass retain the earlier dimensions.

## What changed at seated height

The [earlier survey](spaces/visibility443.csv) tested seats at 8.55–8.57 m from the centreline. These positions now fall inside the cases. The [new survey](spaces/visibility444.csv) tests the seated eye at 9.39 m. Each row below counts clear rays at 1 mm intervals along a vertical line through the pane. The count describes a single line of sight, not the visible area or the number of pixels on screen.

| Room | Clear samples before | Clear samples now | Current clear offsets from centre (mm) |
| --- | ---: | ---: | --- |
| E-3 | 186 | 159 | −25 to +133 |
| E-5 | 225 | 210 | −73 to +136 |
| E-7 | 156 | 123 | +12 to +134 |
| E-9 | 146 | 110 | +24 to +133 |
| E-16 | 78 | 22 | +113 to +134 |
| E-18 | 69 | 10 | +126 to +135 |
| E-20 | 4 | 0 | Blocked |

E-20 previously offered only four clear samples near the top of the pane. The low eye at the new turn cannot see over the sill. Varying the eye position by up to 180 mm across the ship in 10 mm steps at the same station also found no clear ray to the upper targets tested. This is a limitation at these viewpoints. The standing eye reaches the centre in every room.

Run `node viewer/check-444.mjs` after export. It verifies 2,380 washstand triangles across the seven positions, mirror alignment, feet, clearances, 4,214 eye rays and 84 walks. Each route goes from the passage to the mirror or to the light and back at 1×, 3× and 6×. Checks 428 and 436 also approach the doors from four starts. Checks 430 and 433 cover the adjoining lights and rims.
