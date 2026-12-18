# Study 262 · Fitting the ends of the first-class dining saloon

From the [starboard dining aisle](https://rmstitanic.app/explore/?start=FAN258), walk forward to the reception partition. Turn outboard to find the two-place table between the wall seats and the last bay. Its forward chair used to project through the partition. At the opposite end of the room the panel rails beside the two pantry doors faced into the pantry. Both sides now have the same corrections.

## Chairs and trim

Use the [1911 Shipbuilder figure 76](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/73-PlanOfFirstClassDiningSaloon.jpg) with [study 25](sprint25.md). The [inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives the 112 ft room length. The plate predates the voyage. Its seating pattern and the [1911 description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) support a comparative arrangement of 532 seats. The April 1912 count remains open.

The [table register](spaces/seating25.csv) preserves the original approximate image readings. Use station = 107.436 − (fitted column − 34) × 34.1376/640. Each adjustment moves the table, chairs, settings and collision bounds together. The shifts below are model clearances. Neither the plate nor the inquiry gives chair-back distances.

| Port and starboard group | Source column | Fitted column | Shift per group | Reason |
|---|---:|---:|---|---|
| outer-15 | 661 | 654 | 373 mm aft | Both forward chair backs reached station 73.137, through the 73.248–73.348 m wall. |
| outer-01 | 52 | 55 | 160 mm forward | Four after chair backs ended at 107.367, only 19 mm from the bare wall. |

The saloon face of the after wall is at 107.386 m. Turn the mouldings forward from this face and stop them at the sides of the No. 3 casing. Leave the 1.38 m openings at 4.48 m either side of centreline clear. The profile and its repetition remain interpretations, informed by the period account of Jacobean ornament. The most prominent moulding stands 78.5 mm proud of the wall. Even treating that projection as continuous from floor to ceiling leaves over 80 mm to the closest chair. This is a static fit with chairs tucked in. It makes no claim of a walking aisle behind them.

## Four lights at 107.55 m

[Study 254](sprint254.md) matches the last pair of dining stacks to the plate. [Study 258](sprint258.md) checks the reception wing against the [D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) and [Read profile](https://titanic-cad-plans.website/titanic-plans/). There are 22 candidate dining and eight reception stacks per side. The account describes groups of four and six lights. The number of separate inner screens remains a reconstruction.

A forward splay would have to move the lower light centre over 0.4 m just to clear the current wall and collar. A 760 mm screen moved forward of that wall would overlap its neighbour at 106.65 m. The plate gives no clear support for a local recess. Keep the four lights backed.

A trial saloon end at 108.32 m puts the front at 74.1824 and the pantry and galley ends at 125.3888 and 139.1048 m. Its aft wall would cover the forward edge of both outboard serving passages. Their current model spans are 108.32–109.68 m. These 1.36 m widths are estimates, distinct from the saloon doors. Test centres at 109.30 m with the first worktables moved aft 300 mm before changing the wall. The proposed galley end would also cross the existing spiral stair footprint. Keeping the second-class saloon fixed at 154.69 m leaves only 51.13 ft for the approximately 54 ft service group. Require a registration that reconciles the fixed stair, uptakes, servicing routes, entrance wing and seating before changing those boundaries.

## Reproduction

Regenerate the seating plan with `python3 plan/seating.py`. After the model and walk data are rebuilt, run `node viewer/check-262.mjs` for the four register entries, 532 exported chair bounds, 12 moved chairs against neighbouring groups, 72 panel probes, both pairs of approaches, four held lights and two pantry openings. Run studies 25, 254 and 258 for the place settings, walking routes, comparison fits and sideboards. No textures were added.
