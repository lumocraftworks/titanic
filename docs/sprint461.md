# Clearing fourteen E Deck sidelights beside No. 2 hatch

[Stand in the seamen’s aisle looking to port](https://rmstitanic.app/explore/?start=ESEALIGHT461). Light 166 sits between two berth stacks. Across the ship and farther aft, light 202 revealed a different problem. The old divider ran across part of the opening.

![Plan of the 105 mm divider change beside light 202 and the standing and seated results for fourteen lights](plan-461.svg)

## Why the divider moved

The starboard pane is at station 7.100 m. A 74 mm partition centred at 7.215 m left 78 mm between the axis of the light and the near wall face. The inner opening extends about 106 mm either side of centre, with the rim extending farther. The corresponding port mark is 50 mm farther forward. A check on the port opening alone would have missed the starboard conflict.

[The sanitary room trial](sprint462.md) moves the divider aft by 105 mm to station 7.320 m. That leaves 183 mm to the starboard axis while retaining the door centres at 6.2825 and 8.1475 m. These numbers reproduce the fit in the model. The precise position aboard Titanic remains unknown.

| Location | Port IDs | Starboard IDs | Inner lining from centreline |
| --- | --- | --- | --- |
| [Forward extension of the seamen’s room](sprint460.md) | 136, 139, 153 | — | 8.363 m |
| Seamen’s room and opposite sanitary bank | 166, 180, 189 | 167, 178, 186, 192 | 8.643 m |
| Forward WC banks | 201 | 202 | 9.903 m |
| Washbasin rooms | 210 | 211 | 9.903 m |

Eleven marks previously had a solid wall behind transparent glass. Three more needed openings in the new forward extension. Each fitted cut now has a connecting sleeve and a retaining rim. All fourteen retain their individual centres and nominal 300 mm diameter from the [registered profile](skin.md), based on [Bob Read’s modern drawings](https://titanic-cad-plans.website/titanic-plans/).

## Limits of the room assignments

The [British inquiry’s E Deck description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places 44 seamen to port and sanitary accommodation aft and to starboard. [Study 171](sprint171.md) and [study 163](sprint163.md) register the [comparative E drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) against No. 2 hatch. The drawing supports the general layout. The positions of bunks relative to individual panes and the room-side sleeve lengths are provisional.

Lights 125 and 144 remain on the review list. The first wall behind them belongs to the stair enclosure, now identified as E121. In the comparative drawing at 6,500 pixels wide, crop columns 4,880–6,200, bow right. A small space marked 4 appears outboard of the stair near crop columns 640–717, approximately stations −0.87 to −4.04 m. The assignment and boundaries of that space need checking before cutting across it. Light 157 lies along the same stair enclosure beyond the old survey depth. The second stair group near the bunker hatch also needs separate review.

## Checks on the combined export

The [register](spaces/sightlines461.csv) records the standing eye and aim for each light. All 201 samples on the vertical line from 100 mm below centre to 100 mm above centre were clear at each standing position. From seated height the same lines yielded 80, 78, 60 and 60 clear samples at lights 201, 202, 210 and 211 respectively. For those four, aim 70 mm above centre. No seated ray cleared the other ten slices. These observations apply to the listed locations with the fitted furniture in place.

Run the following checks after export.

* `node viewer/check-461.mjs` tests 1,036 rays through the openings in both directions, 504 rim and wall samples, 18 eye paths and 5,628 vertical samples. It also checks body clearance at the fourteen positions with each of six doors opened individually. Use `--write461` to refresh the register.
* `node viewer/check-163.mjs` and `node viewer/check-171.mjs` test the surrounding walls, equipment and access. The [lining check](../viewer/bank116.mjs) requires glass behind each sampled opening and solid wall above and below it.
* `node viewer/check-244.mjs` verifies the full depth to the inner walls. `node viewer/check-433.mjs` repeats the original [survey](spaces/lining433.csv). After [457](sprint457.md) and the eleven original flags cleared here, **172 observations remained**. Of these, 31 on E, 50 on F and 37 on G coincide with room walls. Another 54 needed individual assessment. [Study 465](sprint465.md) follows the F Deck observations.
