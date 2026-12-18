# Study 334 · The last two lights before the D Deck entrance

The White Star plan puts the last two dark marks **on the cabin side of the wall**. In the explorer [light 540 and light 543](sprint250.md) look into the gangway entrances. Both transmit light. The question is which rooms they serve.

Try **48.69 m aft of the forecastle break** for the ends of D-34 through D-37 in a separate build. This gives the two outer rooms a second light each, leaves the four cabin doors in place and keeps the lift and stair fixed. The wall position is a fit to the present model. Two ways of registering the same print disagree by almost a metre. This study leaves the live geometry unchanged.

![Trial wall in plan and enlarged gaps at the dressing partitions](plan-334.svg)

## Reading the original

Use the [Steamship Historical Society of America, Love Collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), White Star Line, circa 1912. Open [photograph 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg) at 6,000 × 4,000 px. The bow points right and port is above. Count columns u from the left and rows v from the top. The diagram above turns the bow up.

* Crop 956 × 727 from (930, 1150) and (930, 2150). Follow the after walls of D-34 and D-35 out to the shell. In the [room tracing](spaces/d291.csv) they continue past D-36 and D-37 at columns 1567 and 1560. The two outer numbers are partly read in sequence. The marks at columns 1582–1611 and 1584–1612 lie entirely forward of these walls. The identification with [survey rows 540 and 543](spaces/windows28.csv) depends on the [study 291 sequence](spaces/d291-lights.csv) and the [Read profiles](https://titanic-cad-plans.website/titanic-plans/).
* Crop 780 × 440 from (840, 1790). The lift gates at local column 416, rear of the bank near 279 and stair turn at 165 give full columns 1256, 1119 and 1005. Using [study 297](sprint297.md), assign station 53.40 to the gate and 57.76 to the turn. Apply 53.40 + (1256 − u) × 4.36 / 251. Extending this short baseline to the cabin wall puts both marks in the entrance if we also keep the current shell stations.
* Compare column 4454 of the [D Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) at 6,600 px width. The [study 270 frame scale](sprint270.md) gives 92.06 + (3405.69 − 4454) × 0.9144 / 22.08461. The [collection description](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) limits how confidently this can be applied to Titanic.

| Registration | Port wall, m | Starboard wall, m |
| --- | ---: | ---: |
| Current model | 48.000 | 48.000 |
| Lift gate to stair turn | 47.998 | 48.119 |
| Last two printed light centres per side, fitted to the shell | 48.650 | 48.910 |
| Comparative plate, one common column | 48.655 | 48.655 |
| All 18 port and 19 starboard ink spans, least squares | 48.920 | 48.980 |

These are sensitivity checks. Several use the same print. A three-pixel reading difference is about 50 mm, while [study 291](sprint291.md) gives 195–216 mm RMS residuals for the full shell fits. The decimal places allow the calculations to be repeated.

## Why test 48.69 m first?

The [331 cabin frame](sprint331.md) projects 337 mm each way from its centre along the lining. With a 100 mm end wall, starboard needs an axis beyond 48.25 + 0.337 + 0.050 = **48.637 m**. At the comparative plate position only 18 mm remain.

The [332 dressing partition](sprint332.md) behind the basin also moves. In the longer layout its after face is 882 mm forward of the wall axis. To keep it forward of the port frame, the axis must stay below 48.20 − 0.337 + 0.882 = **48.745 m**. At 48.90 m the two partition ends project across the frames by 155 and 105 mm. This is a sightline warning. The partition stops 20 mm short of the lining and the moulding projects 18 mm, so those figures alone cannot establish solid contact.

The midpoint of the common interval rounds to 48.69 m. Each room grows from 2.925 to 3.615 m clear. The smallest projected frame gap is 53 mm. That margin is smaller than the registration uncertainty. A better dimension tying the landing to the shell could change the recommendation.

## What would have to move together?

1. Replace the transverse walls at 48.00 m outboard of X1226 and X699, including the short caps at the shell. Extend the cabin partitions. Trim the two entrance screens at |x| = 7.60 and the old linings at 13.29–13.39 m. A simple extension overlaps 3.961 m² of each gangway floor plus 0.593 m² port and 0.635 m² starboard of the central floor. Split D012–D014 along the new outline. Keep both alley widths, 1.15 and 1.18 m. Test the resulting stagger against the printed arch and sanitary partitions before accepting it.
2. Keep the existing supporting slab where possible. The 70 inboard probes found at least 2.983 m overhead. All ten probes at |x| = 13.44 missed the floor. Fill the 110 mm strip from 13.34 to 13.45 and close its soffit. Check the E Deck light below on starboard at 48.25.
3. Retire the two splayed entrance mouths at 48.275 m from the study 250 lining. Carry the existing shell holes at 48.20 and 48.25 into D-36 and D-37 through the cabin lining. Retain the two lights at 46.40. Recheck both directions through the glass, the PORT250 viewpoint and views over the drawers. Fit the longer 332 furniture set and check the full-height returns again.
4. Hold X950/X984 at 51.50, X951/X985 at 55.10 and X350/X353 at 56.95. The trial wall's after face is 2.050 m forward of the nearest shell door edge, 7.085 m forward of the screen opening, 4.660 m forward of the lifts and 6.860 m forward of the X050/X051 stair edge. These are longitudinal separations. Rewalk both alleys, the gangway approaches and the divided stair after meshing.

## Reproduce the trial

Run `node viewer/check-334.mjs --mesh` on the 331/332 export. Omit `--mesh` for the plan checks alone. The script calls Python 3 to lay out the four cabins in memory and checks the [14 registration cases](spaces/return334.csv) and diagram. Blank return margins indicate a case without a separate furniture trial. Use `--write` to regenerate both files. On the 48.69 m trial the four swept leaves clear the proposed fittings by at least 8 mm under the 332 handle and berth assumptions. The 26 approaches from just inside the doors keep at least 265 mm from walls and furniture at 10 mm sampling. The mesh option tests the existing entrance, so proposed floors, sightlines and walking routes still need a build.
