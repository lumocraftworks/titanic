# Seventeen sidelights around the firemen’s third watch

[Look through light 49](https://rmstitanic.app/explore/?start=FWATCH453) from the aisle between the bunks. Farther aft, beside No. 1 hatch, try the lower eye height. The two largest openings here sit about 30 cm below the neighbouring row. On the port side, look between the berth tiers to see through light 75.

![Matched-scale port and starboard elevations with the two lower openings and a depth bar for every sleeve](plan-453.svg)

## Where the model changed

All seventeen panes already had transparent glass. An unbroken inner wall hid each one. The new openings join that wall to the glass with a sleeve, retaining lip and fasteners. Both sides retain their own profile marks. Starboard has an extra light at −13.85 m and the last marks on the two sides differ by 0.75 m in station.

| Model space | Port lights | Starboard lights | Lining to glass |
| --- | --- | --- | --- |
| [Third watch, forward](sprint452.md) | 32, 46, 54 | 35, 49, 57 | 1.108–2.158 m |
| Third watch beside hatch | 64, 75, 82 | — | 1.869–2.395 m |
| Crew annex beside hatch | — | 70, 73, 76, 85 | 1.881–2.395 m |
| [Trial sanitary spaces](sprint454.md) | 91, 103 | 94, 99 | 2.742–3.091 m |

The [room lookup](../plan/ports237.py) now follows the third watch’s port extension by the hatch. Lights 22 and 25 remain outside this work, forward of the model’s [lower collision bulkhead](sprint445.md).

## What the sources resolve

The [British inquiry’s F Deck description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places 53 third-watch firemen forward. The [comparative F drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) shows the sleeping area extending alongside the hatch to port and a distinct enclosure to starboard. The identity of that enclosure remains open. The [crew layout study](sprint452.md) documents how the drawing fits the hatch and where it disagrees with the bulkhead position.

The glass centres and nominal diameters follow [Bob Read’s modern profile sheets](https://titanic-cad-plans.website/titanic-plans/) using the [project registration](skin.md). The [transcription](../exterior/ports244.json) gives 360 and 350 mm at lights 75 and 76, compared with 220–230 mm at the other fifteen. These are modelling estimates. The stepped wall, sleeve lengths, hardware and bunk clearances still need confirmation from yard sections or photographs. Additional berths could change which views are possible.

## What passed

The [sightline register](spaces/sightlines453.csv) records a clear view through each opening in the assembled bow. Fifteen use standing height. Lights 75 and 76 use seated height. The new bunks rule out some positions that worked in an empty room. At 46 and 49 the test now uses the standing aisle 1.30 m off centre. At 103 the eye is 90 mm forward of the mark to clear the aft wall. These are tested positions, without a claim that both heights work everywhere.

The [original 223 observations](spaces/lining433.csv) include six of these lights against the old room rectangle and five at previously unassigned walls. Six more fell beyond the 2.25 m search depth. After [433](sprint433.md), [449](sprint449.md) and these eleven closures, 195 observations remained at that stage. Of those, 42 on E, 50 on F and 43 on G align with room walls. The other 60 need individual inspection. The original ledger keeps the old room associations for comparison.

[Study 457](sprint457.md) subsequently cleared twelve G Deck flags, leaving 183 observations.

Run the checks after export.

* `node viewer/check-453.mjs` tests 1,258 rays through the bores in both directions, 612 samples at the rims and both wall faces, and seventeen eye paths. It also checks the visitor’s clearance at each eye position with the four nearby doors opened individually. Use `--write453` to refresh the register.
* `node viewer/check-433.mjs` repeats the deep scan and compares the remaining observations with the original ledger.
* `node viewer/check-244.mjs` extends the two-way grid to the inner faces at 3.843 and 4.633 m off centre and retains the wider 530-light check.
