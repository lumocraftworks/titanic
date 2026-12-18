# Study 345 · Doors beside the third berth on D Deck

Start at [the third starboard passage](https://rmstitanic.app/explore/?start=LANE320S3). D-17 is on the forward side by the shell light. Inside the room the outer lining now narrows as you go forward. The door opens inward on the jamb nearer the centre of the ship. The straight third bed keeps its full 1.974 m frame and the wardrobe stays beside the entrance.

![Plan of D-17 with the old and new lining and the door displacements in four rooms](plan-345.svg)

## What the print says

Use the [White Star Line plan, circa 1912, Love Collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/). On [photo 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg), 6,000 × 4,000 px, the bow points right. The four gaps are in the transverse walls at the forward side of the second and third passages counted from reception. The outer berths follow a narrowing ship side. The W nearest each entrance is on the outboard side of the gap.

The [study 331 placement](sprint331.md) held one lining width for each passage and both banks of bedrooms. Three outer door centres missed the [study 291 transverse fit](spaces/d291.csv) by more than 380 mm. D-16 remained within that limit but shares the narrowing port side. The new trial treats the port and starboard rooms as pairs.

| Cabin | Entry | Column | Clear rows | Target x, m | Earlier x, m | New x, m | Miss, mm |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: |
| D-16 | X1629 | 2842 | 1288–1312 | −11.838 | −11.510 | −11.780 | 328 → 58 |
| D-17 | X1641 | 2841 | 2733–2761 | +12.067 | +11.510 | +11.780 | 557 → 287 |
| D-24 | X1625 | 2347 | 1245–1288 | −12.401 | −11.935 | −12.170 | 466 → 231 |
| D-25 | X1637 | 2348 | 2748–2780 | +12.348 | +11.935 | +12.170 | 413 → 178 |

Columns and rows start at the top left of the full photograph. Inspect the darkest green channel value in a strip five pixels either side of each column. The table gives the gap in the dark line at a cutoff of 90 out of 255, using the crops from [study 332](sprint332.md). Varying the cutoff from 70 to 110 keeps these centres within roughly a pixel of the 291 readings. Use those original centres for x = (row − 2015) / 60.40 on port or / 60.66 on starboard. The ink width varies enough that the printed gaps do not justify different clear widths.

The calculation depends on how the illustration is registered. If each opening keeps its fraction of the width of its own printed room, D-17 projects to +11.837 and D-16 to −11.647 m. That puts the port door 133 mm from this alternative estimate, although it is only 58 mm from the shipwide fit. Retain the disagreement. The drawing does not establish the actual door centres or the hinge hands.

## How the fit works

* The [comparative D plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) and the shell station sequence in [study 320](sprint320.md) still control passage position. No porthole or transverse bulkhead moved. Stations are metres aft of the forecastle break.
* From 24.00 to 27.685 m the lining widens from 12.72 to 12.90 m either side of centre. From 32.20 to 35.935 m it widens from 13.145 to 13.29 m. Each wider section continues across its passage and through the rooms aft of it. The forward widths follow the existing hull at the underside of the D slab. Carrying the wider faces straight forward would project through the hull.
* The 800 mm leaves on the four tapered rooms have centres 1.12 m inboard of the widest face. Reusing the outboard hinges at these centres sends the moving leaves through the third berths. Hanging them on the inboard jamb instead gives at least 77 mm of calculated clearance on these four swings, including projecting handles. The narrowest margin across the full set of 24 remains 8 mm elsewhere.
* Floors, overheads and light rings follow the taper. Straight furniture clears the narrow end of each footprint. The dressing recess and its return remain accessible. The printed placement of berth 3, the paired beds, table and basin is checked both in the rectangular envelope and against the lining at each centre. Furniture approaches now end relative to the actual drawer or bed face.

## Repeating the checks

The adjustable widths are in `exterior/branches320.py` and the leaf centres in `exterior/tandem331.py`. Rebuild the geometry, room register and walking survey together.

* `node viewer/check-345.mjs` compares both hinges and the four printed gaps. It samples 664 sections on the two sides from 24.00 to 40.45 m. Minimum measured margin to the hull at the slab underside is 52 mm. The closest furniture footprint is 20 mm inside the lining.
* `node viewer/check-331.mjs` now uses one 380 mm limit for all 24 doors. The largest remaining miss is D-21 at 372 mm. The check exercises 144 directed cabin walks and 96 sightlines through cabin lights.
* `node viewer/check-332.mjs` checks 168 fittings and 936 guided and manual approaches. `node viewer/check-320.mjs` exercises all six passages and 216 two-way rays from seated and standing heights.
