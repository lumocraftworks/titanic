# Study 136 · Instruments on the electrical gallery

[The Shipbuilder, June 1911, Main Switch Gear, fig. 125](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) describes an electrician facing the engines at the gallery edge. The account specifies four ammeters up to 5,000 A, four integrating wattmeters recording the generated units and four revolving voltmeters on a common stand between dynamo pillars. The voltmeters let the operator compare generator and bus-bar voltages before switching.

## Reconstruction

The [existing gallery](sprint64.md) has twenty levers at the aft edge and a separate 25-panel feeder board against the forward bulkhead. Fit the main instruments to the lever side. One circular ammeter and one register case sit above each lever group. A two-by-two bank of voltmeters stands between the inner pairs on vertical pivots. The electrician can read them looking aft over the [four direct-coupled sets](sprint123.md). The 400 kW rating divided by 100 V gives 4,000 A per set, within the recorded scale range.

The exact instrument shapes, stand height, grouping of register cases, dial divisions, pivot axes and mounting brackets are inferred. No numeric readings are assigned. The machinery is static and the signal, interlock and measuring circuits have not been traced. This Olympic-class description does not settle Titanic’s exact as-fitted arrangement.

## Inspection

Use METERS136 looking aft and SWITCH64 looking across the gallery. Run `node viewer/check-136.mjs` on the rebuilt after hold to check four dial faces of each diameter, four register windows, instrument bounds inside the existing desks, two 6.15 m traversals and the return stair. Repeat `node viewer/check-64.mjs` to check the original levers and feeder panel count.

The rebuilt export passed all twelve instrument checks, two 6.15 m gallery walks and the stair return. The original 25 feeder panels and 20 controls also passed inspection.

[Instrument bank on the gallery](views/review137/137-METERS136.jpg)
