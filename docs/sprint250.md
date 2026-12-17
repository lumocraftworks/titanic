# Study 250 · D and E Deck ports beside partition returns

## Evidence and decision

Start in the [starboard D Deck entrance](https://rmstitanic.app/explore/?start=PORT250). Its side light at 48.25 m is 50 mm farther aft than its opposite number. The two exterior centres remain distinct. The inside mouths now land at the same station, 48.275 m, because the model has a common forward boundary at 48.05 m on both sides.

The [Read profiles](https://titanic-cad-plans.website/titanic-plans/) and [station transcription](skin.md) supply the shell marks. The [1912 inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes accommodation and the first-class entrance routes on D and E. Those sources do not establish the section through each lining. The modest splay used here is a geometric inference. [Project 401](https://titanichg.com/project-401) remains a visual comparison for surrounds. No dimension or individual room assignment relies on its renders.

## Rechecking the nineteen holds

[Study 245](sprint245.md) tested broad patches of backing. Here we cast along the room side of the lining at three heights to locate the nearest transverse face, then test the actual retaining lip. Preserve an inner construction radius at least 85% of the default for each size, limit the shift to 13% of outside diameter and require 6 mm clearance between the lip and the return. These are explicit modeling limits. Keep the exterior glass, nominal size, partition, furniture and walking footprint fixed.

All distances below are millimetres from the model except station in metres. Positive longitudinal offsets run aft. Radius refers to the construction cut through the lining. The retaining lip reaches 1.14 times this radius.

| Register | Deck and side | Station | Nearest return from centre | Radius | Inner shift |
|---|---|---:|---:|---:|---:|
| 343 | E port | 26.25 | −133 | 130 | +28 |
| 473 | E port | 40.90 | +103 | 128 | −50 |
| 540 | D port | 48.20 | −150 | 186 | +75 |
| 543 | D starboard | 48.25 | −200 | 186 | +25 |
| 1346 | E starboard | 122.20 | +143 | 129 | −15 |
| 1462 | E starboard | 135.00 | +141 | 128 | −15 |
| 1645 | E port | 154.20 | −123 | 126 | +32 |

Twelve surveyed marks remain closed. Use [the register](spaces/ports237.csv) to locate them.

* 296, 436, 696, 1177, 1186, 1388, 1399 and 1571 have a return within 73 mm or a break in the lining. Compare the room divisions at these stations before changing the transverse corners.
* 1218, 1220, 1222 and 1228 form two vertical pairs at station 107.55 m. The return starts only 64 mm forward of the centres. Resolve the adjacent paneling and pantry joinery together with that wall.

## Verification

Run `node viewer/check-250.mjs` on a fresh Blender export. All 126 two-way aperture probes, 14 lip samples, 21 return checks and twelve retained steel checks passed. The smallest lip clearance was about 7 mm. The standing eye at x 12.29 m, station 48.275 m and pitch +0.10 radians looks through glass. These tests cover local openings and that one approach. Visibility from individual bunks remains a separate question.
