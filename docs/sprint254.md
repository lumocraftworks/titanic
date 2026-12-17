# Study 254 · The two forward pantry returns

Walk aft from the D dining saloon through a serving door. Turn outboard through the opening at 109 m. Look forward as you follow the passage to the ship's side. The [port shop](https://rmstitanic.app/explore/?start=WINE) and [starboard saloon bar](https://rmstitanic.app/explore/?start=SALOONBAR) previously reached the back wall of the dining room. The new recess on each side belongs to the pantry return and can be reached with the shop doors closed.

## Reading the plan

Use the [comparative D Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf), bow right, port up. Rasterize at 6,600 px wide and crop from (2570,90), width 630 and height 735. The rear saloon partition falls near column 429 on port and 431 on starboard. The galley begins near column 16. At the [study 24](sprint24.md) scale of 24.25 px/m the forward walls of the outboard rooms stand about 1.9 and 1.7 m back from the saloon. The strip between each room and the saloon is clear on the drawing. This revises [study 47](sprint47.md) while retaining the inboard serving openings and the 56 ft pantry length described in the [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php).

| ID | Plate columns, forward to aft | Model interval in m | Door and station |
|---|---|---|---|
| D073, port | 383–314 | 109.33–111.78 | X1485 at 110.56 m |
| D074, starboard | 389–300 | 109.09–112.74 | X1486 at 110.92 m |

Use 107.436 + (429 − column)/24.25 for the trial station. On port the projected aft boundary at 112.18 would cut across the two lights at 112.10. Move that wall 0.40 m forward in the model, leaving the lights in the outer pantry return. The common transverse alignment, 100 mm wall thickness, inboard door centres and swings are working estimates. The plate supports the starboard bar label. The port label is harder to read. The existing wine steward assignment and contents remain provisional.

Keep the worktops but shorten the bottle racks. In the first trial the lower starboard sightlines at 110.30 and 112.15 hit bottles. Place the tall shelving in the interval between those two lights, from 110.64 to 111.81. The port upper rack stops at 111.60. The equipment fit and stock are comparative.

## Why the four backed lights at 107.55 m are still under review

The [1911 Shipbuilder figure 76](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/73-PlanOfFirstClassDiningSaloon.jpg) gives an independent way to check the assumed 107.436 m wall. In the 1,000 px image, bow right, read the centres of the dark spans along row 33, upper edge of the dining saloon. The groups have 2, 3, 2, 3, 2, 3, 2, 3 and 2 marks. The same rhythm occurs in the [profile transcription](skin.md) at the 22 lower port lights between 107.55 and 75.65 m, each with an upper partner. The last dining pair may therefore be 106.65 and 107.55. The model currently treats only 106.65 as a dining window.

The [check](../viewer/check-254.mjs) records the 22 pixel centres. Use the [seating study](sprint25.md) end columns 34 and 674. With the inquiry length fixed at 112 ft, each proposed match gives an aft station equal to its model station plus (column − 34) × 34.1376/640. The mean is 108.743 m and individual estimates range from 108.427 to 108.970 m. Allowing a free slope gives approximately 108.92 and 74.43 m at the two ends, with a maximum station residual of 0.253 m.

This pattern challenges the model's original registration. The publication predates the voyage, labels the deck C and may reflect a common or Olympic arrangement. The modern [Read profile](https://titanic-cad-plans.website/titanic-plans/) and the drawing may share sources. Resolve the offset against fixed uptake and stair positions before moving the entire dining room, pantry and galley. Keep 1218, 1220, 1222 and 1228 backed. Only 64 mm separate the centres from the existing partition face. A direct bore would cross the wall.

## Reproduction

After regenerating the model, atlas and walking graph, run `node viewer/check-254.mjs` for the 22-mark registration, 12 partition rays, 12 directed walks with both shops closed and 72 sightlines through the lining and past the dressers. Run `node viewer/check-47.mjs` for the door targeting, 72 directed service walks and route graph. Checks 24, 25, 237, 245 and 250 cover the room lengths, saloon seating, previous apertures and four retained marks. No material textures were added.
