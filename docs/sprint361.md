# D-1 through D-8 on the forward crossway

See [study 362](sprint362.md) for the later promenade fit and reassignment of the two lights at 15.30 m.

Enter [D-8](https://rmstitanic.app/explore/?start=D08) and face the washstand. The folded upper is on your right. Compare [D-1](https://rmstitanic.app/explore/?start=D01), where the print omits berth 2. Use D01 through D08 for these cabins. Older links D1 through D4 still open public spaces.

![Eight cabins looking forward, showing the berth numbers, door swings and two side lights](plan-361.svg)

## What the plan supports

The [White Star first-class plan](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) is in the Steamship Historical Society of America’s Vincent M. Love Collection, L2021.003.002. On [sheet 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg), inspect columns 3332–3496 and rows 1246–2779 of the 6000 × 4000 scan. The bow points right. The deck key identifies the folding upper. See also the [fitting key on sheet 2](https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg).

* The six inner cabins show 3 inboard and 1 outboard. Only D-7 and D-8 show 1 and 2 together inboard, opposite 3. The model therefore has 16 lower berths and two folded uppers.
* Each W.B. faces the entrance from the forward wall. W sits at the inboard foot and D at the outboard foot. The sheet 2 index (columns 602–1162, rows 3140–3400) explicitly identifies D as a chest of drawers and specifies hot and cold water through D Deck, supporting the paired taps. The small trapezoids beside the beds are unresolved. No loose chairs were added on that evidence.
* The two existing shell openings at station 18.05 serve D-7 and D-8. Their reveals meet the lining without moving the glass. The next lights at 15.30 are forward of the fitted row. Their room ownership remains unresolved.

## Scale and fit

Use the [scan measurements](spaces/d291.csv) from study 291. Subtract row 2015 and divide by 60.40 pixels per metre to port or 60.66 to starboard. Station increases aft. The printed depth spans 160–164 pixels, roughly 2.7 m. The fitted wall centres are 16.68 and 19.44 m, leaving 2.68 m clear. We leave the strip forward to 15.24 m unassigned pending evidence of the boundary.

| Port and starboard | Printed entrance distance from centre, m | Fitted distance, m | Clear width, m |
| --- | --- | --- | --- |
| D-2 and D-1 | 1.159 and 1.286 | 1.22 | 3.02 |
| D-4 and D-3 | 4.288 and 4.435 | 4.36 | 3.06 |
| D-6 and D-5 | 7.401 and 7.385 | 7.47 | 3.06 |
| D-8 and D-7 | 10.580 and 10.748 | 10.68 | 2.74 |

Red cabin numbers obscure the doorway edges. The offsets of up to 101 mm describe agreement with the estimated marks, not survey precision. The printed outer limits project to roughly 12.6–12.7 m from centre, beyond the current hull near the forward floor. We used 12.16 m on both sides. Check this compromise against a yard section before treating the outer widths as final.

The 700 mm inward leaves, hinge hands, pillow ends, 1.974 × 0.741 m lower berths, joinery, mirrors and taps are fitted estimates. D065 now identifies D-4, which contains the old X1086 review point. That point would cut through a berth and stays closed. X1678 through X1685 are the working crossway doors.

## Reproduce the checks

Run `node viewer/check-331.mjs` for two-sided door use, manual and guided returns at 1×, 3× and 6×, overhead clearance and two-way glass probes. Run `node viewer/check-361.mjs` for the eight routes into the graph, fixtures, sweeps and 360 hull sections. Minimum sampled clearance was 16 mm around the swing envelope and 104 mm between the lining and shell at the underside of the slab. Regenerate the drawing with `python3 plan/diagram361.py` after export.
