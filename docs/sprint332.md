# Study 332 · Fitting the D Deck tandem cabins

The 24 first-class rooms D-14 through D-37 now have 48 lower beds,
24 folded upper berths, 24 washstands, 24 dressing tables, 48 wardrobes
and 12 chests of drawers. Each outer room has a short partition behind
the basin. The fitted furniture keeps the six side passages and all
24 opening doors from [study 331](sprint331.md).

## What the print establishes

The [Steamship Historical Society of America, Vincent M. Love Collection,
L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/)
holds a White Star Line first-class plan dated about 1912.

* In [photo 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg),
  at 6000 × 4000, bow right and port up, inspect columns 1530–3130
  and rows 1140–1650 and 2360–2885. In each room the paired 1 and 2
  rectangle lies inboard of 3. The Deck D key at columns 3910–5790,
  rows 2520–3060 identifies number 2 as a folding Pullman upper.
  Actual occupancy and pillow direction remain unknown.
* [Photo 2](https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg),
  lower left index, columns 602–1162 and rows 3140–3400, distinguishes
  wardrobe (W), wash basin (W.B.), dressing table (D.T.), chest of
  drawers (D) and writing table (W.T.). It specifies hot and cold water
  for staterooms through D Deck. Each washstand gets two taps.
* In the inner rooms the wardrobe and dressing table share the wall of
  berth 1. Outer rooms have two wardrobes at the end of the paired berth,
  another beside berth 3 and a chest beyond the partition. The dressing
  table switches sides of the entrance in D-20, 21, 28 and 29. D-26 and
  D-28 cross a fold. D-36 and D-37 rely partly on the room sequence.
  The small trapezoid beside berth 3 remains unidentified.
* The C-9 illustration on photo 6, columns 3830–5880 and rows 975–2405,
  shows spindle ends, raised corner posts, a folded panel and a mirror
  with side shelves. These guide the forms here by analogy. The exact
  profiles, tap locations, shelf count and drawer fronts remain open.

## Registration and fit

[The 96 centre marks](spaces/d332.csv) use the same pixel axes as
[study 291](sprint291.md). The W.B. mark is the centre of the printed
fitting. For each [291 box](spaces/d291.csv) map the left and right
pixel limits to the aft and forward clear faces respectively, and the
top and bottom to the port and starboard clear faces. Compare these
local points with the fitted centres in metres.

| Footprint | Largest displacement |
| --- | ---: |
| Paired berths | 0.248 m |
| Berth 3 | 0.273 m |
| Dressing table | 0.267 m |
| Washstand | 0.334 m |

This comparison measures placement within each room. It cannot establish
the position of the room on the ship. Study 331 fits divisions to existing
openings. In particular the reception bulkhead shortens D-34 through D-37
to 2.925 m clear. Retain the 1.974 × 0.741 m lower frames and 1.906 m
mattresses, turn the two inner wardrobes in D-36 and D-37 toward the aisle
and reduce the rear passage from 0.832 to 0.464 m clear. Omitting those
two returns placed the basins more than 0.6 m off their printed positions.
The narrower recess is a working compromise. All furniture sizes,
the 2.189 m partition height, cupboard facing and heads toward the
basin wall are provisional. A yard joinery plan could change these fits.

## Checks

Run `node viewer/check-332.mjs` after the exterior export. It checks the
96 marks, all 168 footprints, and every degree of each leaf swing including
handle projection at handle height. The tightest door clears the conservative
40 mm leaf envelope by 8 mm. Keep the 1.21 m offset from the shell lining
in the eight shell-side entries. The earlier 1.14 m trial struck berth 3.

The walk starts at each tested 331 entry point. All 156 approaches run both
ways, on foot and guided, at 1×, 3× and 6× with the room door open.
Maximum distance from the endpoint to the target footprint is 0.605 m.
These tests measure access to furniture. Wardrobes, drawers and upper
berths remain static. Repeat the light and headroom checks in 291, 320
and 331 after changes. The 36,720 new triangles belong in the regional
bridge cabin stream. Check 332 inspects those vertices, the two lower
sleeping surfaces, pillow ends, folded panels, fittings and the 24 mirror
faces. No textures.
