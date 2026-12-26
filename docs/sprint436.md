# Eight E Deck cabins off two passages

[Enter the first passage](https://rmstitanic.app/explore/?start=EBRANCH436), [look across E-10](https://rmstitanic.app/explore/?start=EBED436) or [walk into the second passage](https://rmstitanic.app/explore/?start=EBRANCH436B). Four rooms open off each. In E-9, turn around the foot of the bed beside the alley to reach the ship’s side. The narrow strip behind E-10 belongs to E-9.

![Plan of the two passages, eight cabins, staggered lower beds and ten side lights](plan-436.svg)

## Reading the plan

The [White Star plan in the Love collection](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) shows the arrangement on [sheet 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg). On the 6,000 × 4,000 photograph, inspect columns 2,300–3,330 and rows 3,220–3,510. The bow points right on the sheet and left in our diagram. The numbers E-11, E-12, E-14 and E-15 lie [across the alley](sprint437.md). The [comparative E Deck drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) also shows the branches. The [1911 accommodation account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes the arrangement in which inner cabins reach the side.

The [study 424 registration](spaces/registration424.csv) puts the passage lights at 36.330 and 44.509 m from the forecastle break. The existing [profile](https://titanic-cad-plans.website/titanic-plans/) centres used here differ by 20 and 41 mm. The end partitions sit between paired lights at 32.225, 40.45 and 48.70 m. The new after limit moves the start of the next room 700 mm aft. Its door stays at 51.91 m.

| Passage centre (m) | Forward rooms, inner then outer | Aft rooms, inner then outer | Lights served by rooms in that order (m) |
| ---: | --- | --- | --- |
| 36.35 | E-9, E-10 | E-16, E-17 | 32.70, 34.50, 40.00, 38.15 |
| 44.55 | E-18, E-19 | E-20, E-21 | 40.90, 42.75, 48.25, 46.40 |

Five former direct doorways are now solid. Two openings from the alley lead to the eight transverse doors. In the [room schedule](spaces/rooms36.csv) the main rectangles use R36-132 through R36-136 and R36-324 through R36-326 in the table order. The angled extensions need the [atlas outlines](sprint438.md). The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives eight interchangeable cabins along the passage. It does not identify those eight by number. We leave the individual class assignments open.

## Fittings and confidence

Each room shows positions 1 and 2 together and a separate 3. We model sixteen lower frames measuring 1.974 × 0.741 m, with eight folded upper positions. The stagger follows the marks. Frame sizes, folded mechanisms, pillow ends, door hands and exact bends are working estimates. The short passages are 800 mm between wall axes and 726 mm clear. Five bands of skirting and cornice follow the outer sides and the solid transverse walls. Wardrobes, dressing tables and paired fittings still need individual placement. The [side-light checks](sprint439.md) distinguish standing views from what a seated visitor can actually see.

## Checks

Run `node viewer/check-436.mjs` after export. It compares the diagram with the geometry schedule, samples 7,982 rays through floors, ceilings, diagonal returns, jambs, closed leaves, mouldings and berths, keeps the alley rail out of the cabin and checks both approaches to all eight leaves. Across 91 swing angles, the sampled leaf faces remain at least 76 mm from the bed rectangles. That measurement excludes the handles. Trial door centres at x = 8.45 and 10.80 m left just 26 mm at the closest sample. We kept the [preceding branch](sprint428.md) centres of 8.40 and 11.10 m.

All 384 paths passed from four starts in both directions at 1×, 3× and 6× with one or all eight doors open. Checks 36, 138, 150 and 429 cover the larger route network, adjoining rooms, retained entrance and earlier fit.

The position of bed 3 in E-17 and E-19 needs a second look alongside the W marks. The current fit leaves the free space on the entrance side. A wardrobe against the far wall may require shifting that bed toward the entrance and checking the leaf again.
