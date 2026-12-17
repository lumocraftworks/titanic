# Study 169 · Aft E Deck centreline

## What the evidence supports

The [British inquiry, accommodation and escape](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the after third-class stair on E Deck and movement forward from it. Its account does not identify the two small rooms the model had labelled lavatories immediately aft of the stair. The [comparative E Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) shows a narrow, subdivided strip astride the centreline with passages on both sides. No clear legend establishes its purpose. A numbered accommodation plan or a sanitary arrangement drawing is needed before fitting this area.

Render page one at 13,000 pixels wide, bow right, port above. Crop the leftmost 1,450 pixels from y 320 to 1,370. The centreline runs through row 474 of that crop. The strip between about rows 439 and 509 measures approximately 1.44 m using the [K–L registration](sprint151.md) of 48.69 pixels/m. Using station 141.0484 m at column 4206 gives these approximate positions.

| Print column | Station aft in m | Reading |
| --- | ---: | --- |
| 880 | 209.36 | Forward end of strip |
| 828 | 210.43 | Division |
| 754 | 211.95 | Division |
| 652 | 214.04 | Division beyond modeled bays |

Five pixels here represent about 0.10 m. The K–L scale is extrapolated. The four-flight stair itself is offset on this print relative to the built model, so the agreement near 209.32 m is local. Recheck against a Titanic-specific plan before moving stairs, other rooms or openings.

## Reversible fit

Reserve the central 1.44 m of the modeled interval 209.32–212.66 m. Apply two transverse divisions and mark their positions on the lining. The forward end shares the landing wall. There is no new opening. Height, finish, joint form and the modeled cutoff at 212.66 m are estimates. The printed strip continues aft beyond that cutoff.

Use “After compartment” for R36-282 and R36-285 pending identification. Each retains its existing door and an interior width between partition axes of 1.60 m. The two flanking passages on the comparative plan do not establish that these rooms or their doors existed as placed. The four nearby “Linen locker” labels in R36-283, 284, 286 and 287 remain estimates. Some adjacent bays on the print carry occupancy figures. The shallow locker envelopes are insufficient evidence for inserting berths. Resolve the stair and outboard hull registration together before reassigning them.

## Review

CENTRE169 looks toward the port face of the reserved strip. Run `node viewer/check-169.mjs` after export to verify the partition faces, floor and ceiling, sealed ends and exclusion from the walkable area. The test targets the six doors from both sides, opens and closes each and checks return walks at 1×, 3× and 6×. Run the full lower route survey as well to test onward connections.

![Centreline lining at the aft landing](views/review169/169-CENTRE169.jpg)
