# Firemen’s WCs beside the F Deck landing

[Enter the port WC](https://rmstitanic.app/explore/?start=FWC454) or [the starboard WC](https://rmstitanic.app/explore/?start=FWC454S). From the cross landing, use the door on the side wall and turn aft. The WC is around the corner on the short partition. The doors facing forward serve the [watch and adjoining compartment](sprint452.md).

![The tested paths turn into two inboard recesses beside the spirals](plan-454.svg)

## What the drawing resolves

Render the [comparative F Deck drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) at 6500 pixels wide, bow right, port above. Inspect the port crop at (5632, 198), 146 × 139 pixels, then the starboard crop at (5662, 446), 200 × 180. Both show firemen and WC lettering beside the paired spiral symbols. The lettering appears in a different order on each side. Curved marks indicate entrances toward the forward ends of the inboard walls. Short marks at the ship’s side could be dividers. We cannot read a reliable fixture count.

The [British inquiry report on F Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places a third watch of 53 firemen forward. [Charles Hendrickson, questions 4859–4869 and 4883–4886](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php), describes the spiral stairs and crew passage. The accommodation report and testimony support the circulation and crew context. The WC assignments come from the comparative plate.

## Fitting the partitions

At page columns 5767 and 5857 the edges of No. 1 hatch span approximately 90 pixels. Aligning them with the projected opening at stations −11.92 and −15.58 m gives about 24.6 pixels per metre. The apparent WC ends at columns 5673 and 5751 then project near −8.10 and −11.27 m. The former crosses the [estimated position of bulkhead B](sprint445.md) at −8.91 m. We retained the model’s −9.12 m end wall and −11.73 m forward partition.

An early test put each door across the ship. The inboard entrances shown on the plate also worked when the space extended around the end of each stair casing. Moving the short partition 40 mm aft gave a visitor facing the adjacent watch door 43 mm beyond the viewer’s collision allowance.

| Room | Landing F085 to | Door centre | Side lights |
| --- | --- | --- | --- |
| Port R36-335 | F087 via X1792 | x −3.42 m, station −11.14 m | 91 and 103 |
| Starboard R36-336 | F088 via X1793 | x +3.42 m, station −11.14 m | 94 and 99 |

The main rectangle covers the approach. Each room also includes an inboard recess extending from 2.20 to 3.42 m off the centreline and from station −10.49 to −9.12 m. The pan faces aft, leaving 513 mm from its reserved footprint to the end lining. The [side light checks](sprint453.md) use separate eye positions on each side.

Each room has one trial WC based on the [study 163 model](sprint163.md). The bowl, seat, high cistern, short pipe, wall clips, door swing and matching room outlines are provisional. The available sources leave the actual equipment, supply, drains and interior screens uncertain.

## Export checks

Run `node viewer/check-454.mjs` for the atlas links, recesses, sightline positions, sill supports and fittings. Thirty-six probes check the exported surfaces. Both leaves cleared the three surrounding partition planes by at least 48 mm over 181 samples each. The two routes to the pans passed 36 walks in both directions at 1×, 3× and 6×, at 20, 30 and 60 Hz. The [spiral checks](sprint37.md) passed all 48 traversals.
