# Which E Deck rooms could change class?

On the [starboard passenger alley](https://rmstitanic.app/explore/?start=EBRANCH436), look outboard toward the four doors of E-9, E-10, E-16 and E-17. Turn around for E-12, almost directly opposite. The [next branch](https://rmstitanic.app/explore/?start=EBRANCH436B), 8.20 m aft in the model, serves E-18 through E-21. The stewardess enters separately from the alley.

![E Deck, two starboard branches and five direct entrances. Harry Anderson and P. D. Daly appear on opposite sides of the alley.](plan-438.svg)

## Two assignments, eight unresolved allocations

The [White Star first-class plan](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) shows numbered cabins on both sides of this passage. Read the E Deck strip of [photograph 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) right to left. The sequence skips E-13. The key allows extra berths in E-11, E-12, E-14 and E-15. That concerns sleeping capacity. Eligibility to sell a room in another class is a separate question.

The [first-class list found with steward Herbert Cave](https://www.encyclopedia-titanica.org/cave-list.html), dated 10 April 1912, pairs Harry Anderson with E-12 and P. D. Daly with E-17. Those entries support assignments on both sides of the alley. The list also includes cancellations, so a printed allocation alone cannot establish occupancy. The [cabin compilation](https://www.encyclopedia-titanica.org/cabins.html) draws on the same list and identifies E-10's proposed occupant as speculative.

The [British inquiry account of E Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives passage totals of four first-class rooms, eight usable for either first or second class and nineteen second-class rooms. It supplies no room numbers. Twenty printed cabin numbers already appear forward of 48.70 m, exceeding the twelve implied first-class and alternate rooms combined. A [proposed correction to the count](https://www.encyclopedia-titanica.org/community/threads/edeck.9375/page-2) needs independent confirmation. The next useful record would be a dated tariff or second-class plan identifying the alternate rooms by number. The atlas leaves all eight assignments open.

## From five provisional doors to two branches and five direct rooms

The [previous arrangement](sprint427.md) grouped five direct rooms under X848. Its identifier now follows the first open branch. The former five door centres are solid wall. The [comparative plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) and [004 registration](sprint424.md) inform the layout. The registration has a 155 mm root mean square residual. Exact stations, hinge hands, widths and the short diagonal partitions remain fitted estimates.

| Approach from E016 | Station aft in metres | Thresholds | Atlas spaces | Fitted rooms |
| --- | --- | --- | --- | --- |
| X848 to E043 | 36.35 | X1770–1773 | E100–103 | R36-132–135 |
| X1769 to E099 | 44.55 | X1774–1777 | E104–107 | R36-136, 324–326 |
| Inboard direct | 33.30, 36.40, 39.50, 42.60 | X1778–1781 | E108–111 | R36-327–330 |
| Stewardess | 45.48 | X1782 | E112 | R36-331 |

Each branch clears 726 mm. The five direct openings in the model span 725 mm for 690 mm leaves. [Four tandem cabins](sprint436.md) extend beyond their neighbours to the shell. The atlas follows the diagonal and the short returns at 32.97, 39.73, 41.17 and 47.93 m. See [study 439](sprint439.md) for the distinction between room adjacency and usable views.

The [inboard rooms](sprint437.md) replace part of the E053 service reserve. Its four rectangles preserve the forward corner, the core, the stair reserve and a short aft return. X290 at 30 m remains a stair proposal. X1094 at 34.71 m marks a closed wall beside E-12 for review. Enter E-12 via X1779. The next provisional outboard group E044 starts at 48.70 m and keeps its door at 51.91 m.

## Verification

Run `node viewer/check-438.mjs` to test 42,375 one-millimetre sections across the two bands, eleven shell adjacencies, thirteen route endpoints and fifteen entrance markers. The [five old enclosure approvals](spaces/retired438.csv) remain archived against the earlier subdivision. None carries over to a new cabin. The stewardess room still needs an inventory.

`check-145.mjs` tests both branch mouths with the cabin doors shut, at three speeds in each direction, and casts rays through the former door centres. `check-89.mjs` separates the open branch from 53 direct entrances. `check-97.mjs` checks operating-door returns, and `check-101.mjs` connects the local routes to the Boat Deck survey. Those tests measure movement in the model. They leave historical passenger restrictions unresolved.
