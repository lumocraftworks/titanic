# Second-class accommodation beyond the second branch on D Deck

Walk into [port 2B](https://rmstitanic.app/explore/?start=P2B365) and turn outboard beyond the two pairs of berths. A private passage leads to a light behind 2C. Compare the [alley cabin](https://rmstitanic.app/explore/?start=PM365), [starboard bath](https://rmstitanic.app/explore/?start=S3D365) and [last outer cabin](https://rmstitanic.app/explore/?start=P3F365). These are local model codes. Historical room numbers remain unresolved.

[Study 371](sprint371.md) supersedes the initial berth count below. Port 2C now has two stacked pairs. The updated diagram shows 42 sleeping places in this bank. The identification of starboard 3D as a bath remains provisional.

![Second-class cabins and provisional baths](plan-365.svg)

## From the plate to the model

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) records 38 second-class rooms and sanitary facilities in 88 feet aft of the saloon. The [comparative D drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) guides the subdivisions. The [collection notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) caution that drawings can predate changes. The [count discrepancy](sprint308.md) remains open.

Reproduce the crop with `pdftoppm -singlefile -png -scale-to 13200 -x 1350 -y 280 -W 990 -H 1330 research-local/planddeck.pdf output/365plate`. Bow right, port up. Use the [station register](sprint307.md) with 44.16922 pixels per 0.9144 m at this resolution. Stations increase aft from the forecastle break.

| Crop columns | Reading | Model fit in metres |
| --- | --- | --- |
| 814 to 470 | Facing walls of branches 2 and 3 | Stations 188.505 port or 188.555 starboard to 195.495 |
| Near 708 and 590 | Two cuts divide three inboard rooms | 190.85 and 193.11, with the middle room entered from the longitudinal alley at 191.98 |
| Near 690, 646 and 600 | Outer cabins with returns behind them | 191.03, 191.98 and 193.05, outer lining 10.96 off centre |
| 430 to 306 | Two short bath-like outlines and an outer room per side | 196.505 to the existing boundary at 198.96, lining 10.39 off centre |

The last band is compressed against the third-class boundary. The comparative end near 200.36 m conflicts with this fit. The model provides no passage through that boundary. Rooms 3D and 3E are provisional baths. Either might be a lavatory. The tub shapes, taps, washstands, partition thicknesses and door swings are estimates. D095 and D096 retain the middle positions. D097 and D098 now identify the inner baths. The four former review points X1605–1608 become working entrances alongside sixteen additional doors.

## Berths and daylight

Sixteen candidate cabins and four baths contain twenty stacked pairs, twenty washstands with mirrors and four tubs. [Olympic E-89](https://www.rmg.co.uk/collections/objects/rmgc-object-20503) and [Olympic E-90](https://www.rmg.co.uk/collections/objects/rmgc-object-20504) show the inner and outer arrangements on another ship and deck. They guide the open tiers, raised end boards, curtain rods, drawers, glass and shelves. The [Shipbuilder account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes tandem daylight. Bed frames measure 1.944 × 0.654 m here. Orientation and exact fittings are inferred. Loose furniture and textiles remain open.

2B and 3B each carry two stacks. The port 2C mark appears to indicate four places. Only one pair is fitted pending a layout that preserves access to the light. Starboard marks are faint and 3F capacity remains provisional. The forty modeled sleeping places describe the fit only.

The ten splayed openings follow existing shell lights at 189.85, 191.65 port or 191.70 starboard, 192.60, 194.30 and 197.65 m. The side passage retains its own light at 196 m. The port floor shares the E passage roof from 4.86 to 6.70 m off centre.

Run `node viewer/check-365.mjs` after rebuilding the model, atlas and route graph. The geometry checks cover 120 walks at three speeds, 40 two-way light probes at two eye heights and 798 paired floor and overhead samples. Minimum measured headroom was 2.679 m. The narrowest door sweep reserve against the fixture footprints was 23 mm. These checks establish clearance in the model only.

## Reconciliation across the three passages

Studies [364](sprint364.md) and 365 together fit 30 candidate cabins with 84 sleeping places and four provisional sanitary rooms. The inquiry count leaves eight cabins to explain. Two apparent rooms on each side of No. 4 and four inboard around Nos. 5 and 6 would account for eight, but that arithmetic cannot establish a cabin, door or berth. Keep D093, D094, D054 and D086 reserved pending a closer registration. The [earlier tally](sprint308.md) also records a conflicting 39-room total.

Run `python3 plan/diagram366.py` after export to redraw the plans for studies 364–366 from the room bounds, furniture footprints, doors and ladder schedule.
