# Study 301 · The two missing alleys behind the second-class dining saloon

The next practical repair is the **pair of returns beside the after second-class stair on D Deck**. Both X1132 and X1133 are marked open in the atlas. Both meet a solid stair enclosure in the export. The larger job includes missing floors, side branches and the narrow crossing between hatches 5 and 6.

This is a diagnostic. The routes below remain closed. Run `node viewer/check-301.mjs` after exporting and rebuilding the walking graph. Preserve these baseline measurements when turning the diagnostic into an acceptance test.

## What the graph missed

Begin at the starboard after landing near x +1.85, station 181.72 m, walking level j. Its connected component reaches D048, the dining saloon, and D053, the staircase. It has no D-floor samples inside D049 or D050, nor in the adjoining D051 or D052 cabin reservations. **D054 is a false positive for access to the sanitary and hatch area.** Its only D-labelled samples belong to the intermediate stair turn on level o. The broad reservation begins at 185 m while the landing extends to 187.15 m. Check walking levels, not just the atlas deck. Keep the hatch trunks out of the future room-completion count.

Ray probes from either side of the landing at station 180.515 m reach wall faces 2.79 and 3.01 m off centreline. The implied atlas passage at 5.15 m is already well beyond this wall. Shifting a marker or suppressing collisions would leave a visible obstruction and missing floors.

## Reproduce the comparison

The [1912 British inquiry, D Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes 38 second-class rooms and sanitary accommodation over 88 ft beyond the saloon. The [Swiss Titanic Society](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) identifies its early publications as comparative, with later Titanic changes. Use the [D plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) rendered 6,600 pixels wide, bow right. Inspect columns 780–1390, rows 130–790. Positive x is starboard and station increases aft from the forecastle break. Apply the independent [study 270 frame fit](sprint270.md) of 0.9144 m per 22.08461 pixels about column 3405.69 at station 92.06 m.

* Between the saloon partition near column 1329 and stair front near 1250 the print opens sideways to both longitudinal alleys. That interval projects to 178.04–181.32 m. The current saloon end is 176.03 m and the model has fixed stair walls from 179.65 m. The overlapping interval permits a reversible trial at **178.85 m**, with a 1.2 m clear opening on each side. This cuts only the thin return in [second_class.py](../exterior/second_class.py) at x ±2.9, retaining the stair sides in [lower.py](../exterior/lower.py) and the moving saloon doors. Existing faces at that trial station are at 2.85 and 2.95 m off centre.
* Read the centreline near row 462. Rows 394 and 534 suggest inner walls near 2.82 and 2.98 m off centre, with a local widening at the stair. Outer lining steps at 362–366 and 565–572 suggest offsets of 3.97–4.55 m. Use a trial outer wall near 4.25 m and a walking axis at 3.65 m. Carry the trunk-side face clear of the stair and the nominal 2.7432 m half-width of each hatch. A width of 1.35 m is provisional. The current atlas puts both walking axes at 5.8 m.
* The slim transverse passage at columns 980–1000 projects to 191.67–192.49 m. X822 and X823 at 191.98 m fall within it. They are placeholders for service doors. Test the open connection through this strip first, then place cabin doors on the sides of the strip. The adjacent hatches limit where this can go. The [model hatch projections](sprint11.md) span 187.29–190.95 and 195.91–198.96 m. Shifting the print to match the mean of their centres, using columns 1148–1060 and 920–848, moves the transverse axis from 192.08 to 193.44 m. Both trials clear both projections. Keep the location adjustable.
* The plate suggests two rooms by the No. 4 return, two groups of seven and a final outboard room beside the baths on each side. A further four appear beside the inboard crossing. This gives a candidate 34 + 4 grouping consistent with the inquiry. Some starboard outlines and berth symbols are faint. Treat the grouping as a tracing hypothesis. No individual number, occupancy, hinge or furniture direction follows from the count.

## Where the outboard passages could meet the hull

Compare the three narrow branch axes against the nearest [model side lights](spaces/windows28.csv). The two scales agree closely enough to constrain the passage centres. This cannot prove that every side light served an open passage.

| D column | Projected station, m | Port and starboard lights, m | Provisional port and starboard margins, mm |
| --- | ---: | --- | --- |
| 1290 | 179.659 | 179.80 and 179.80 | 53 and 53 |
| 1092 | 187.857 | 188.00 and 188.05 | 55 and 1 |
| 901 | 195.765 | 196.00 and 196.00 | −37 and −37 |

Assume 20 px between partition centres, 100 mm partitions and the [study 244](sprint244.md) small-light lip radius of 1.14 × 0.383 times the profile diameter. One pixel shifts the margin by 41 mm. The last apparent overlap is sensitive to that uncertainty. Centre the candidate branches on the shell marks for the next trial. X820 and X821 near 187.50 m should be reviewed against the middle branch. A branch into the room bank is insufficient evidence for entering a particular cabin.

## Limits of the trial

The diagnostic follows both approaches, six side branches and the crossing. It tests 17,577 body columns and 156 horizontal rays. At each opening trial it expects both faces of the 100 mm return. All other test sweeps clear the current export. Stop branch probes at 10.5 m off centre. Extending the last one to 11.4 m risks running into the rising hull. All 108 two-way rays through the six lights meet transparent glazing.

Along the two longitudinal axes, 54 of 780 floor probes find a matching deck. Those are the existing E cross-passage overhead between 180.76 and 182.08 m. Reuse it. Fill the remaining 726 unsupported positions and check the undersides separately, including E services. The overlap of future outboard branches with the E longitudinal ceilings also needs clipping. There is no walkable trial in this study.

Stop the first repair short of the third-class entrance near the existing 198.96 m boundary. The plate suggests a different end around column 790, or 200.36 m. The [study 283 length test](sprint283.md) reaches 202.85 m and has just 10 mm of margin against a light. Reconcile that end and the partly stepped sanitary rooms before opening any route into D055–D059. No unrestricted second-to-third-class access is assumed.
