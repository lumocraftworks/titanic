# Twenty sidelights in the trimmers’ quarters

[Stand in the forward watch](https://rmstitanic.app/explore/?start=EWATCH449). Look to starboard through light 20. For a seated view, move across the centreline to 2.60 m on the port side and look toward the top of the same pane. The long tube makes the view sensitive to eye position.

![Measured plan of the twenty E Deck lights, showing eleven earlier flags, three deeper obstructions and six new lining openings](plan-449.svg)

## What changed

Fourteen panes had an unbroken wall behind them. Another six needed openings where the [forward compartment](sprint448.md) now reaches farther into the bow. Each lining has a physical cut, a sleeve extending out to the existing glass, a retaining lip, hinge and fasteners. The exterior marks stay fixed. The [register](spaces/sightlines449.csv) records the glass and lining coordinates and tested views independently for both sides.

| Location | Light IDs, port / starboard | Inner face from centreline | Depth to glass |
| --- | --- | --- | --- |
| Forward watch | 15/16, 19/20, 27/28 | 3.163 m | 0.950–1.731 m |
| Side watches beside passage | 37/38, 43/44, 59/60 | 4.073 m | 1.407–2.325 m |
| Side watches beside hatch | 63/71, 81/86 | 5.753 m | 1.169–1.730 m |
| [Provisional wash places](sprint450.md) | 90/96, 100/101 | 5.753 m | 2.103–2.476 m |

The passage now separates the two side watches. A sightline across that division would pass through a wall. Use the nearer aisle instead. The [room ranking](../plan/ports237.py) now includes the forward extension of each side watch, so those six lights belong to E003 and E004 instead of the centre passage.

## Evidence and limits

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the three trimmer compartments. [Hendrickson’s evidence](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php) relates crew quarters to the hatch and spiral stairs. The [comparative E drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) guides the room arrangement. [Study 445](sprint445.md) explains the forward boundary and its unresolved 1.73 m discrepancy. Lights 9 and 10 lie forward of that boundary and remain under separate review.

The 250 mm profile marks come from [Bob Read’s modern elevations](https://titanic-cad-plans.website/titanic-plans/) using the [profile registration](skin.md). The two sides differ by 50 mm in station at three pairs. Keep those observations separate even though the survey precision is uncertain. The stepped 74 mm walls and the resulting long sleeves are model fits. Their exact shape, depth and hardware need a yard section or interior photograph. Additional berths could affect the views.

## How the checks count openings

The [original survey](spaces/lining433.csv) stopped 2.25 m from the glass. The outer face of the old wall behind light 59 was 2.248 m away. Behind 60 it was 2.251 m away. That 3 mm difference explains why only one appeared in the list. Lights 100 and 101 were also beyond the limit at 2.402 m. These distances use rounded model coordinates.

Of 223 observations, [study 433](sprint433.md) cleared six and this study clears eleven. 206 candidates remained at this stage. Of those, 42 on E, 56 on F and 43 on G align with room walls. Another 65 need individual inspection. Neither the three deeper finds nor the six openings in new walls count against that earlier list.

[Study 453](sprint453.md) later resolved eleven more observations on F, leaving 195.

After export, run the following checks from the project root.

* `node viewer/check-449.mjs` casts 1,480 rays in both directions through the assembled bow, checks the lip and both wall faces at 720 positions, then checks all twenty standing views and the two seated views at 19 and 20. The other eighteen seats remain unverified. Use `--write449` to regenerate the register.
* `node viewer/check-433.mjs` compares every remaining observation with the original survey, preserving the previous room assignments for the eleven resolved observations.
* `node viewer/check-244.mjs` checks 530 ports and extends the probes to the new room faces here.
