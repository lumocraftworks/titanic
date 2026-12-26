# Two possible wash places on G Deck

[Visit the port bay](https://rmstitanic.app/explore/?start=GWASH458) or [the starboard bay](https://rmstitanic.app/explore/?start=GWASH458S). Each opens from the landing at the paired crew stairs. Across the landing are the doors to the [leading firemen and greasers](sprint456.md).

![G Deck compartments beside the paired crew stairs and the tested approaches to each basin](plan-458.svg)

## What the drawings show

On the [comparative G Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf), render the page 6500 pixels wide with the bow right. Inspect a 205 × 355 pixel crop starting at (5630, 250). Short divisions appear on both sides of the spiral stairs. The lettering is too indistinct to identify every space or count the fittings.

A clearer comparison comes from C. C. Pounder, director and chief technical engineer at Harland and Wolff. In [Human Problems in Marine Engineering, Figure 14](https://library.imarest.org/record/246/files/233.pdf#page=15), printed page 99, the upper sketch shows **Olympic**. The arrow marked “Wash places” points to the port compartment beside the spirals. The corresponding starboard compartment has no separate label. The lower sketch shows how the stairs lead to the firemen’s passage.

Pounder describes a typical arrangement across four decks. His G Deck sketch shows 54 firemen. The [British inquiry’s description of Titanic](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places 15 leading firemen and 30 greasers on G. [Charles Hendrickson’s testimony, questions 4926–4929](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php), places the greasers to starboard. Neither the report nor his answers identify the fittings in these bays.

We have kept **both wash places provisional**. The comparison is stronger for port. One suspended basin per side lets us test the space while leaving appliance numbers, tap type, pipe connections, users and privacy divisions open.

## Fitting the rooms

On the G plate, the sides of No. 1 hatch near page columns 5772 and 5864 give about 25 pixels per metre when aligned with the projected 3.66 m opening. At that scale the apparent after limit of the small compartments falls near station −8.1 m, across [bulkhead B’s estimated position](sprint445.md). The model keeps the existing wall at −9.12 m. The cross partition at −10.49 m leaves the landing clear for the doors on both sides. Door locations, handing and room outlines are estimates.

| From landing G072 | Fitted room | Door | Basin centre |
| --- | --- | --- | --- |
| Port G073 | R36-337 | X1796 | x −3.945 m, station −10.178 m |
| Starboard G074 | R36-338 | X1797 | x +3.945 m, station −10.178 m |

The [E Deck basin design](sprint450.md) places two mounting plates and the waste against the aft face of the partition. Each 700 × 550 mm footprint leaves 746 mm between its front and the after lining. The [side light checks](sprint457.md) cover lights 92 and 93 on the landing and 98 and 104 inside the bays.

## Checks on the exported model

Run `node viewer/check-458.mjs` after the model and atlas exports. Sixty probes check the basin supports, wastes, taps, sill backing, floor and overhead. Across 181 angles per door, the smallest sampled gap to the basin footprint or adjacent fixed boundaries was about 139 mm. Both routes passed 72 walks at 1×, 3× and 6×, in both directions, with the opposite crew doors open and closed, at 20, 30 and 60 Hz. [The spiral test](sprint37.md) passed 48 traversals and [study 451](sprint451.md) passed 24 returns from F Deck and the lower passage.
