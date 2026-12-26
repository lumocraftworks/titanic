# 429 · What happened to the locker in R36-128?

The former locker would project into berth 1 in E-5. Both old bunk stacks and the old washstand also intersect the new sleeping arrangements. The [second E Deck branch](sprint428.md) retires all four fittings together with the provisional third-class room that generated them.

![E-3 to E-8, four obsolete footprints over the longitudinal frames, the two narrow projections and the retained R36-132 door](plan-429.svg)

## Reading the passenger plan

In the [Love collection](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), open [White Star photograph 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) at full resolution. With the bow to the right, inspect columns 3124–3458 around rows 3220–3550. The second branch separates E-5 and E-6 from E-7 and E-8. Read the berth numbers against the caption near (1540, 3550), as in [study 416](sprint416.md). For these four cabins the reconstruction uses eight lower frames and four folded upper positions. The 1.974 × 0.741 m frame envelope, pillow ends and upper hardware remain comparative choices.

The [1911 account following figures 109–111](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes how inner rooms reach daylight at the side of the ship. [Study 424](sprint424.md) compares the [E plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) with the White Star print. The paired side lights anchor the transverse divisions at 24.000 and 32.225 m. The narrow ends of E-5 and E-7 have 646 and 671 mm of clear width between the modelled wall faces. These widths depend on the estimated wall thickness and station fit. A dresser, basin or closet here would need independent evidence for its footprint and access. Removing the old washstand leaves the actual washing arrangements open.

## What the old template would obstruct

The table preserves the [study 138](sprint138.md) baseline for R36-128. Coordinates are metres to starboard and metres aft of the model datum. Overlap means a positive common area in plan, including one very small corner at E-6. No voyage allocation follows from that geometry.

| Former fitting | Centre x, station | Athwart × along | Conflicting lower frame |
| --- | --- | --- | --- |
| Forward bunk stack | 10.700, 21.984 | 1.95 × 0.64 | E-4 positions 1 and 3 |
| After bunk stack | 10.700, 24.556 | 1.95 × 0.64 | E-6 position 3 |
| Washstand | 11.490, 23.270 | 0.50 × 0.66 | E-4 position 3 |
| Locker | 7.890, 24.540 | 0.49 × 0.56 | E-5 position 1 |

The [room ledger](spaces/rooms36.csv) reuses R36-128 through R36-131 for E-5 through E-8. Four alley doors at 23.270, 26.4325, 29.2975 and 32.1625 m give way to one branch and four transverse entrances. The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) reports eight interchangeable rooms. Five direct rooms still carry this provisional label, R36-132 through R36-136. Three assignments remain unresolved. R36-137 through R36-140 retain their provisional first-class grouping. The inquiry count cannot identify the rooms by itself.

R36-132 begins at 32.225 m instead of 33.595 m and ends at 36.460 m. Its existing door at 35.0275 m now lies 685 mm aft of the midpoint. Keeping that opening avoids shifting the route on the strength of a boundary correction alone. The door and the plain mouldings in this bank still need room-specific confirmation.

## Repeat the checks

After export, run `node viewer/check-429.mjs`. It compares the retired footprints with the new frames, scans for surviving template geometry and makes 3,212 ray checks across the four closed wall positions, cabin casings, narrow ends, floor, lintels and overhead. The [branch generator](../exterior/branch413.py) supplies the two angled returns. [Check 138](../viewer/check-138.mjs) retests the old pull location and walks both ways to the E-5 light at three speeds. [Check 150](../viewer/check-150.mjs) samples 135 sections of moulding and walks 27 round trips through the nine retained direct rooms, using each actual entrance. [Check 63](../viewer/check-63.mjs) still matches the remaining 134 generic rooms to their swinging doors and exported fittings.
