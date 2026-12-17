# Study 188 · G Deck workshop, oil stores and the two descents

## What the drawings show

The [British inquiry compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) assigns the engineers’ stores and workshop to K–L. On the [comparative G plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) render at 8,000 pixels wide, bow right, and crop 748 × 886 from (2480, 28). K and L fall at local columns 688 and 54. Use 120.0172 + (688 − column) × 21.0312 / 634 for station in metres, following [study 166](sprint166.md).

* At column 514 each side shows a store partition at about 125.79 m, within a tenth of a metre of the modeled forward store ends. The outboard jogs around column 528 appear to carry internal swings. The model has four separate entries from inspection alleys into R36-223, 224, 236 and 237. A swing in a transverse partition cannot validate a longitudinal alley door. Resolve the shared boundary and the equipment beside it before changing these routes.
* On the port side the paint store runs approximately from columns 389 to 245, or 129.94–134.71 m. The brine return tank room reaches forward to about 135.61 m. The single model room and after rack do not establish either enclosure. The three oil groups remain the [paired symbol trial](sprint166.md).
* On the [comparative F plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) at 6,500 pixels wide, crop 640 × 690 from (2110, 35). Compare the stair marks near L with the long straight casing edges at mid-bay. Neither sheet confirms paired stairways at 130.00–132.60 m. Keep X194 and X283 inferred. X195 remains proposed. No crossing at L, access into machinery or new working route was added.

## Physical corrections

The old G069 and G070 rectangles spanned 9.07–10.49 m from centreline. Their actual slabs span 9.08–10.51 m. Read the landing boundaries directly from the modeled areas on each side. Keep the 9.78 m stair axis and 1.08 m width. The ceiling and side lining on F extended forward past the stair cheek above an already roofed G landing. This left a blind box open toward the casing. Stop the upper lining at the existing cheek, station 129.96 m. Align its intermediate side strip with the 74 mm walls.

At the after end of the working bay the G shell bridged the change of sheer at 140 m. Before correction 48 of 60 local floor and overhead probes differed by more than 1 mm. Split the slabs and walls at the actual change in grade.

Against the previous export, the three bench bases ranged from 8.4 mm buried to 6.6 mm clear of the floor. Across seven racks between K and M the largest errors reached 33.5 mm buried and 33.8 mm clear. Keep the machine beds and shelves level. Fit each upright to the local deck with a small bolted shoe, a nominal 1.5 mm seat and transverse shelf supports. Limit rack spans to 1.4 m. Add runner pairs under the suspended drawer bottoms and sliding bars to the two vise screws. These are construction choices within the old footprints. [Study 144](sprint144.md) explains the Olympic tool comparison and the [electrical account](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) supports machine-tool loads. Neither identifies Titanic’s shop hardware or stock inventory.

## Inspect

At level i, x 12.13 m, station 130.57 m, yaw 2.80 and pitch −0.77, inspect the forward end of the lathe bench. Start at SHOPSTAIR or OILSTAIR to walk the approaches.

Run `node viewer/check-188.mjs` on the new export. The test compares the two plan boxes with the landing slabs, probes both faces of each tread and landing, samples both rails and the intermediate casing lining, and measures nine points per foot on 72 rack, 18 bench and 12 oil supports. It checks shelf bearers, runners, vise bars and all four door returns via F at 1×, 3× and 6×. Repeat 39, 49, 143, 144 and 166 for surrounding rooms, through routes and tools. Successful model walks cannot confirm the historical access arrangement.

![Workshop bench foot](views/review189/189-BENCH188.jpg)
