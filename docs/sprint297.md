# Study 297 · The divided reception stair on D Deck

From D Deck reception, walk forward on either side of the lamp. The first step now projects **740 mm farther aft at the centre**. Climb thirteen steps and turn outboard for six more to C Deck. The centre rail, lamp, step edges, side castings and walking surface follow the revised flight. The piano and its stool stay in place. The route from starboard passes in front of the stool and the cross route passes aft of the lamp.

## What the print supports

The [Love Collection, L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) preserves a White Star Line first-class plan. Use the [study 292 controls](spaces/grand292.csv), particularly the D crop from (1660, 1480), 840 × 475 in the 6,000 × 4,000 detail. The bow points right. The long dark line splitting the broad flight ends at the centre post. Compare the tread marks to either side of this line. The upper landing turns out to both sides of the shaft block.

* At local rows 196, 205 and 235 read thirteen successive dark lines. At row 205 their columns are 244, 255, 266, 280, 292, 304, 318, 332, 344, 356, 369, 381 and 391. On the side returns at column 411 read rows 154, 143, 132, 119, 105, 91 and 274, 286, 300, 314, 328, 342. The stray dark mark near 308 coincides with the drawn direction arrow. Compare with the port return. The repeated spacing supports **13 + 6** as a trial count. A passenger plan can simplify the ends of flights.
* For local column x, take s = 53.40 + (gate − x) × 4.36 / (gate − turn). These are the [modeled shaft and landing controls](sprint274.md). The detail gate 569, turn 402 and centre foot 244 give 61.885 m. The side post axis around 282 gives 60.893 m. The overview crop at (2940, 2490), 510 × 260, gives 62.008 m from 404, 326 and 250. Both photographs show the same print.
* Keep the existing side posts at 60.90 m. Take the central going as 320 mm over thirteen steps, giving 61.92 m and a 1.02 m central projection beyond the posts. This falls between the two estimates. Using 13 equally spaced lines at the centre, the three rows have 66 mm RMS residual versus 424 mm with the former 280 mm projection. That comparison holds the new count fixed. A three-pixel error at one endpoint corresponds to about 78 mm in the detail and 168 mm in the overview. Registration of the lift gates and turn adds uncertainty.
* The [comparative D plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) gives a different result. At 6,600 px width enlarge the rectangle (4080, 298)–(4420, 652) three times. Return to the [study 270 frame fit](sprint270.md) with full column = 4080 + local column / 3. The local turn at 462 projects to 57.76 m. The aft stroke near 247 projects to 60.73 m, close to the earlier 60.62 reading. This symbol has few tread lines and lacks the long centre division. Retain it as conflicting evidence. The White Star print carries more information on this particular flight.

## Fit and remaining uncertainty

The fitted rise from D to C is 3.2004 m. Equal rises of about 168.4 mm put the turn 2.190 m above D at local model level −3.75385 m before sheer and camber. This lifts the turn by 269.5 mm. Other landings keep their existing fractions. The D room and C floor opening stay fixed. The projected centre length depends on a curved interpolation. The [width question](sprint232.md) remains open. No new evidence fixes the flare width or the profiles of individual treads.

[Encyclopedia Titanica](https://www.encyclopedia-titanica.org/titanic/grand-staircase/) describes the 21-light candelabrum at this landing. Its two rings and upper light move with the centre newel. The precise heights, radii and fittings remain interpretations. The [Steinway position](sprint275.md) is adjustable.

[X052](spaces/access.csv) retains its flight ID, D015 and D013 reservations, and nominal width. Its former markers were on the centre axis. The updated bottom landing would put that reference within the stair and the upper one directly in the rail. Mark both walks at x ±0.79 m at s 62.04 on D and s 57.54 on the turn. The two-dimensional position of either lane is an inspection sample. The underlying axis remains in the stair schedule. This supersedes the [study 81](sprint81.md) offset workaround for X052 only. X053 and X054 still represent the returns.

## Repeat the checks

After rebuilding the atlas and survey, run [check 297](../viewer/check-297.mjs) with `node viewer/check-297.mjs`. It compares the three source rows, checks all four markers and walks the piano approach and stair in both directions at 1×, 3× and 6×. It probes every tread for support and tests a 420 mm diameter envelope overhead. It also checks the open C well and all 21 lamp positions. Repeat checks 81, 232, 269, 274c, 278 and 292 and the through routes before accepting a change to any of these control points.

## Integrated checks

The production shell and detail files returned at least 2.292 m of headroom in 954 measurements. The 21 lamp casts, 36 directed walks and all four X052 approach markers passed. The whole-ship stair test starts beyond the curved foot on D. Starting 0.32 m behind the straight side datum would put the visitor on the first step. The casing check passes the lamp before looking for the partition.
