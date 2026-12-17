# Study 144 · Machine tools in the G Deck workshop

## Evidence

The [British inquiry, K–L compartment](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) and [G Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) support the workshop beside the engine casing. [The Shipbuilder, electrical equipment](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) includes machine tools among electrically powered loads.

[Cal Haines quoting Scott Andrews, post 9, April 2007](https://www.encyclopedia-titanica.org/community/threads/machine-tools.17374/) reports a lathe, milling machine, drill press and grinding equipment for **Olympic**, with an electric motor and overhead belt transmission. The account combines contemporary records with later sale material. It does not establish Titanic’s individual tools or show that all equipment was present in 1912. Post 11 also mentions a shaper. A dated Titanic inventory or workshop drawing would outrank this comparison.

## Reconstruction

[Study 64](sprint64.md) repeated one bench drill three times. Keep the forward drill, fit a lathe to the middle position and put two abrasive wheels on an arbor at the aft bench. Remove the vise under the lathe. The lathe has twin ways, a three-jaw chuck, tailstock, leadscrew and tool slide. Equal pulleys carry two belt runs to an overhead drive shared by the new machines. Bench uprights support the shaft.

The fitted 2.45 m ways, tool order, common arbor, frame supports, transmission and retained forward drill drive are provisional. The drive stops short of the drill. A milling machine, shaper and complete line shaft require more layout evidence. Retain the [existing workshop approaches](sprint49.md). The separate emergency generating flat at D Deck remains a reservation pending an evidenced boundary and route into the casing.

## Inspection

Use LATHE144 facing aft and outboard. Run `node viewer/check-144.mjs` against the after hold for shaft alignment at the pulleys, chuck and tail wheel, both grinding diameters, equipment bounds and a 12.10 m aisle walk each way. Repeat `node viewer/check-39.mjs` for workshop access from E.

The exported model passed both aisle walks, checks of four pulleys and two grinding wheels, and the study 39 regression covering 24 approaches from E Deck and four atlas routes.

[Workshop lathe](views/review145/145-LATHE144.jpg)

[Twin grinding wheels](views/review145/145-WHEEL144.jpg)
