# Wash places beside the E Deck crew stairs

[Visit the port basin](https://rmstitanic.app/explore/?start=EWASH450) or [the starboard basin](https://rmstitanic.app/explore/?start=EWASH450S). Both rooms open off the cross landing between the paired spiral stairs and No. 1 hatch. The [trimmers’ sleeping spaces](sprint448.md) have their own entrances farther forward.

![Plan of the spiral landing and two provisional wash places](plan-450.svg)

## Why reserve these spaces?

On the [comparative E Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf), render the page 6500 pixels wide and take a 1000 × 460 crop at (5500, 170). The bow points right and port is above the centreline. The small blocks alongside the spiral symbols have sanitary labels. Compare crop columns 198–274 on port with 174–274 on starboard. The port lettering suggests a wash place and the starboard block carries a WC marking. The divisions differ, and we cannot establish exact users or fixture counts from this reproduction.

The [British inquiry’s description of E Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places three watches of 24 trimmers forward. Its discussion of crew and third-class lavatories concerns the area around the seamen’s quarters farther aft, covered by [study 163](sprint163.md). We therefore keep the two new room assignments provisional. [Hendrickson’s testimony, questions 4859–4869](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php), supports access by the crew stairs. It leaves the washroom entrances unresolved.

## Where the dimensions came from

Using [study 163’s registration](sprint163.md), the after edge of No. 1 hatch at page column 5790 falls near station −11.96 m. The model casing ends at −11.73 m. Reading the short sanitary blocks with that same scale puts their after edges near −8.18 and −7.20 m. These fall across [bulkhead B’s estimated position](sprint445.md) at −8.9132 m. We kept the existing end wall at −9.12 m and reserved two equal bays, each 2.61 by 2.10 m between partition centres. That choice preserves the [spiral approaches](sprint37.md) and the [side lights](sprint449.md). The original bay boundaries are still uncertain.

| Landing E117 to | Fitted room | Opening | Trial centre |
| --- | --- | --- | --- |
| Port E118 | R36-332 | X1788 | x −3.69 m, station −11.14 m |
| Starboard E119 | R36-333 | X1789 | x +3.69 m, station −11.14 m |

Each 860 mm opening has an 825 mm leaf hinged at its forward edge. One suspended basin faces aft in each room. The model uses the bowl, two brackets and waste from [the earlier mounting study](sprint167.md) with a single outlet. The [1935 Olympic sale catalogue, lot 269](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=12), describes basins with taps elsewhere aboard the sister ship. It provides a comparison for the type of fitting only. Basin placement, tap count and supply arrangements aboard Titanic remain uncertain.

A screened WC could fit in the corner between a spiral trunk and an entrance. The trial footprint cleared the walking routes, but the plan does not resolve a privacy screen, a door or the relationship to the adjacent bay. Those positions remain unbuilt.

## Export checks

Run `node viewer/check-450.mjs`. Sixty probes check mounting plates, waste pipes, taps, sill supports, floors and headroom. We sampled each door at half-degree intervals from closed to fully open. The smallest lateral gap between a moving vertex and the reserved basin footprint was 337 mm. Both rooms passed 24 walks covering two destinations in each room, both directions and speeds of 1×, 3× and 6×. The [earlier spiral tests](sprint37.md) still pass all 48 traversals.
