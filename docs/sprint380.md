# D Deck third class · the six-berth discrepancy

Compare the [inner pair](https://rmstitanic.app/explore/?start=PAIR374PF) with the [stern cabin](https://rmstitanic.app/explore/?start=PEAK370P). **Keep the existing fit provisional.** Moving the inner divider to the apparent position on the drawing cuts through four bed frames. A third pair in each stern cabin would take the place of both washstands. Neither change accounts for all the accommodation.

![Port side comparison of the projected partitions and hull sections with the proposed third stack at the stern](plan-380.svg)

## Which rooms are missing?

[The Shipbuilder, Table VI and Third-class Staterooms](https://www.encyclopedia-titanica.org/passenger-accommodation.html) puts D Deck third class aft. Its D row gives four doubles, seven sixes and no fours. The [1912 inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) supports the general location. Neither source assigns each bed to a particular partition. This count is separate from the [second-class comparison](sprint371.md).

| Scenario | Doubles | Fours | Sixes | Places | Short of 50 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Inner pairs](sprint374.md) and [stern cabins](sprint370.md) as fitted | 4 | 2 | 0 | 16 | 34 |
| Add the [four outer trials](sprint378.md) | 4 | 2 | 4 | 40 | 10 |
| Also convert both stern cabins | 4 | 0 | 6 | 44 | 6 |
| Published D row | 4 | 0 | 7 | 50 | 0 |

Two port marks resemble 6 on the [comparison drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf). The very after port numeral overlaps a diagonal. Mirrored doors alone cannot establish starboard occupancy. Even the most generous reading leaves **one six-place room unlocated**. Look for an asymmetric partition or a revision to the schedule before assigning that room. The [publisher](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) cautions that early arrangements could change. The enclosed centre and the [afterpeak ladder](sprint372.md) remain separate.

## Registering the walls again

Use the [349 crop and longitudinal controls](sprint349.md). Read the lines through the two port doubles at columns 525, 432 and 334. The 51.48 px/m conversion gives **212.56, 214.37 and 216.27 m**. The fitted walls at 212.10, 213.925 and 215.75 m are approximately half a metre farther forward. Shifting only the last wall aft would narrow the turn into the stern cabins. With the existing front wall at 217 m and two 40 mm half-thicknesses, clear fore-and-aft space falls from 1.17 to 0.65 m.

For a second scale, render the same sheet 13,000 px wide and inspect full-sheet column 6,000. The side strokes at rows about 259 and 1594 span 1,335 px. Taking the [registered breadth of 92.5 ft](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) as the span gives 47.35 px/m. This tests sensitivity to scale. The deck width at that section and the scan distortion remain uncertain.

| Line in the stern crop | Rows across both sides | Half-span at 51.48 px/m | At 47.35 px/m | Model |
| --- | --- | ---: | ---: | ---: |
| Passage | 524 and 668 | 1.40 m | 1.52 m | 1.78 m |
| Inner and outer cabin division | 445 and 742 | 2.88 m | 3.14 m | 4.40 m |

The amber lines use the beam estimate. Even that wider reading gives the inner pair only 1.54 m clear across. Each existing transverse frame extends to 4.055 m off centre. Turning the frame lengthwise needs 1.95 m. The remeasured bays give 1.73 and 1.82 m after lining. Allowing three pixels at each end changes either length by about 0.12 m. Millimetre comparisons with this scan cannot establish a historical bed size.

## What the shell permits

The [check](../viewer/check-380.mjs) casts to both sides of the exported hull every 25 mm or less along the **existing** bays. At each station it iterates camber to within 0.1 mm at the hit. The heights follow the [two-tier frame](../exterior/berths59.py). Values below are minimum half-breadths in metres, port / starboard. These are reconstruction measurements.

| Bay | Slab underside −115 mm | Lower frame +330 mm | Upper frame +1,230 mm |
| --- | --- | --- | --- |
| Forward | 6.768 / 6.761 | 7.770 / 7.763 | 9.274 / 9.283 |
| Aft | 5.882 / 5.877 | 6.904 / 6.902 | 8.657 / 8.664 |

* **Outer rooms.** One longitudinal stack and two transverse ones in a U need 2.59 m across and 1.98 m along with a trial 700 mm aisle. At the beam-derived divider the tightest slab still has 111 mm to spare across before outer lining. Each built bay is 235 mm short along. A [1911 steerage report](https://www.ggarchives.com/OT/Steerage/USImmigrationReportOnSteerageConditions-1911.html) gives 6 × 2 ft in a different service. Even these smaller rectangles require 1.92 m along in the U. Three transverse rows alone need 1.83 m. The test leaves the actual bed dimensions unchanged.
* **Stern cabins.** Placing a third transverse stack at 219.32–219.96 m between the existing feet and rear wall requires shifting the stepped lining from 3.02 to at least 3.11 m off centre. At that minimum the slab still clears the model hull by at least 175 mm. The stack consumes the whole basin reservation. Moving the basin forward in line with a longitudinal stack needs 0.48 + 1.95 + 0.64 = 3.07 m inside 2.92 m even before allowing for the swing. This rules out that specific relocation.

A transverse yard section through the counter and a dimensioned berth arrangement could distinguish deck edge, overhead projection and usable lining. The dashed diagonal remains unassigned. No floor, furniture, doorway or walking boundary changed in this trial.

Run `node viewer/check-380.mjs` from the repository root after export. It checks both sides, the bed and basin reservations, the counts and the diagram. Use `--write` to regenerate the SVG.
