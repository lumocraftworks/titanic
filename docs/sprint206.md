# Study 206 · The two short cabin alleys beside the after Grand Staircase

On B Deck, stand at x −7.90 m, station 129.84 m, yaw −2.84, pitch −0.08. Look aft from B-94 towards B-98. The wall steps away to port just before B-96. Compare the corresponding view at x +7.90 m, yaw +2.84 on starboard.

## Reading the drawing

Use [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), [National Archives 5722336](https://catalog.archives.gov/id/5722336). In the 13,249 pixel scan read columns 5,090–5,480, rows 7,460–7,730 on port and 8,370–8,655 on starboard. Forward is right. In both rows the second room has a shorter transverse depth than its forward neighbour. The angled lines at the four side doors start at the aft jamb and the arcs sweep inside the cabins. B-97 and B-98 retain transverse doors facing forward.

| Side | First room, approximate inboard row | Middle room, approximate inboard row | Outboard step |
| --- | --- | --- | --- |
| Port | B-94, 7,685 | B-96, 7,674 | 11 pixels |
| Starboard | B-93, 8,472 | B-95, 8,486 | 14 pixels |

The outer lines span roughly 1,130 pixels across a modeled width of about 26.7 m here. Applying this local transverse scale gives 0.26 and 0.33 m. Adopt a common adjustable 0.30 m return. The longitudinal scale from [study 198](sprint198.md) is separate. The B-90/B-94 division still differs by about 1.7 m between its fitted station and the drawing. Neither a precise room depth nor an exact hinge station follows from this registration.

## Reconstruction and limits

Keep the three 2.40 m bays of [study 43](sprint43.md). The first wall remains at |x| 8.66 m. At station 131.40 m the next wall steps to |x| 8.96 m. The modeled clear distance from the inner bulkhead face at 7.414 m therefore widens from 1.196 to 1.496 m, excluding hardware. Only the transverse return and middle partitions change shape. No through opening or new compartment was introduced.

Set the four side leaves 0.94 m from their forward divisions, 0.26 m forward of the previous midpoints. The drawing suggests a stronger forward bias. This is a compromise to retain walking clearance past the desks in the shortened bays. Flip the physical panels, grips, hinges and swing together. X1394 and X1397 now sit at station 129.94 m. X1395 and X1398 sit at 132.34 m. Retain the end entries X1396 and X1399 at 133.80 m. The berth counts are legible. Bed orientation, folded uppers, desk positions and the presence and placement of individual basins remain separate inferences. No change to the exterior lights.

After regenerating geometry, navigation and the door atlas, run `node viewer/check-206.mjs`. It checks six room and entrance records, casts rays at both sides of the walls and at the returns, samples corridor floor and overhead, compares four moving leaves against fitting footprints and walks out and back at 1×, 3× and 6×. Also run checks 42, 43 and 194 for the larger hall network, furnishings, jambs and windows.

![B Deck alley step](views/review209/209-STEP206.jpg)
