# Study 190 · Forward B Deck side windows

Stand between the beds of B-22 at x −11.30 m and station 31.30 m. Look to port across the outboard bed. The windows at 30.80 and 31.80 should each give a view through one fixed pane. Repeat seated, then compare starboard B-23 and the passage just aft of both rooms.

## Registration

[National Archives exhibit 14b](https://catalog.archives.gov/id/5722336) and [the numbered B Deck strip](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) locate the cabin banks, transverse passages and stair returns. The bow points right and port is above the centreline. Keep the [study 41](sprint41.md) registration from the B-16 and B-17 returns to the lifts. Bob Read’s [profile sheets 1 and 2](https://titanic-cad-plans.website/titanic-plans/) and [port profile](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) are modern reconstructions. The [existing opening schedule](../exterior/openings.json) retains the side-specific marks registered in [study 08](skin.md) at 19.685 points per metre, referenced to station 92.06. The following assignments are intersections with our fitted rooms. The plan alone does not establish which light served which room.

| Port / starboard | Port centres m aft | Starboard centres m aft |
| --- | --- | --- |
| B-16 / B-17 | 29.00 | 29.00 |
| B-22 / B-23 | 30.80, 31.80 | 30.80, 31.80 |
| First cross passage | 33.60 | 33.60 |
| B-28 / B-29 | 35.40, 37.20 | 35.40, 37.30 |
| B-34 / B-35 | 39.10, 40.00 | 39.10, 40.00 |
| Second cross passage | 41.80 | 41.80 |
| B-40 / B-41 | 43.60, 45.50 | 43.70, 45.50 |
| B-44 / B-45 | 47.30 | 47.30 |
| Unresolved crossing | 49.10 | 49.10 |
| B-48 / B-49 | 51.00, 52.80 | 51.00, 52.80 |

**49.10 m remains backed on both sides.** The 500 mm wide symbol spans 48.85–49.35. The 84 mm partition centred at 49.17 occupies 49.128–49.212. Only the centre falls on the cabin side. A window placed here would straddle an entrance partition. Resolve the room boundary, bay width and station against a frame-referenced section before moving either. The exterior audit at these two positions tests the outside only.

## Geometry and tests

The previous model showed opaque glass on both sides of a solid wall. All 1,400 sample rays at the 28 uncontested openings encountered lining. Follow the measured change in the model’s inside face from x ±13.356 m to ±13.318 m at station 29.76. Cut the 84 mm lining from 960 to 1,855 mm above the local deck. Retain the sill collision and outer frame positions, fit deep jambs and returns, and remove the duplicate inner glass. At 33.60 only 28 mm lie between the opening and the forward partition. The previous inner stool projected 32 mm into that partition. Reducing its overhang to 24 mm leaves 4 mm clear. Sill heights, pane sizes, reveal profiles and tolerances are working choices. This study does not establish sash operation, bed direction or washstand provision.

After export run `node viewer/window-audit.mjs --write`, review the 28 retired duplicate components, then run `node viewer/check-186.mjs` and `node viewer/check-190.mjs`. The first enclosure test requires a glass hit at side openings and retains its wall checks above and below them. The second checks both faces of the 28 lights across all exported layers with 25 rays per direction, 224 reveal probes, two stool checks and 56 sightlines from seated and standing eye positions. It independently checks the passage assignments and the two conflicts. None of these tests turns a fitted station into a measured historical dimension.

![B-22 outward view](views/review193/193-BAY190.jpg)
