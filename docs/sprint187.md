# Study 187 · Opposed doors and fittings in C-113 and C-120

## Reading the door symbols

Use [US National Archives 5722336](https://catalog.archives.gov/id/5722336) and the [full exhibit 14b scan](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg). Reuse the [study 120 crop](sprint120.md) at x 6565, y 9430, 325 × 440 pixels. Bow is right, port is up. Enlarge to 886 × 1200 for this reading.

The common fore wall is near column 675. The diagonal C-120 door stroke meets it near row 400 and the arc returns near row 514. Across the centreline at row 640, the C-113 diagonal meets the wall near row 854 and its arc returns near 744. The two diagonal strokes have their fixed ends farther from the centreline. Both leaves move into the bedrooms. Preserve C-120 and move the C-113 hinge from its inboard jamb to the outboard one. The handle pair now faces the centreline on both doors.

The model retains two 3.05 × 3.55 m compartments, stations 92.21–95.76 m, and 860 mm openings centred at x ±1.62 m. The 828 mm leaves now pivot at x ±2.034 m. The symbol midpoints would scale to approximately 1.64 m port and 1.46 m starboard using the respective partition spans of 340 and 334 pixels. The gap between those estimates and the existing fit needs a dimensioned drawing. The broad drawn arcs support the handing more clearly than the exact opening width or offset. No change to the [after bath openings](sprint120.md) follows from these fore door symbols.

## Heating and joinery

[The Shipbuilder on heating](https://www.encyclopedia-titanica.org/passenger-accommodation.html) specifies electric heat for first-class rooms. Its [electrical chapter](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) and [figure 128, p. 113](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/113b-ElectricHeater-500.jpg) support the cabinet type. The [study 183 proportions](sprint183.md) are retained. The size and placement remain comparative.

The two trial cabinets stand at x ±0.175 m and station 94.575 m on opposite faces of the 100 mm centre partition. Each front faces its own aisle. The 154 × 300 mm collision boxes leave 48 mm behind each unit to the wall face, 25 mm to the projecting skirting and 145 mm to the bed frame. The after gap is 145 mm to the press in C-113 and 205 mm to the basin stand in C-120. These are geometric checks only. No period installation clearance, wiring or connection through the partition is established.

The fore and aft skirtings stop at each jamb. The stepped cornice follows both sheer and camber, with mitres at the returns. The three shallow fields over each sofa borrow the [plain C-41 profile](sprint103.md). The sofa centres and spans set their pitch. Individual panels and room finishes are conjectural. The bedside walls retain their existing reading fittings.

## Accommodation still open

* **Berths.** A numeral 2 appears in each compartment on the exhibit, matching the [two-place schedule](spaces/cabins28.csv). The actual geometry has one lower bed and a sofa per room. It does not establish how the second place was supplied. The [C Deck key](https://www.encyclopedia-titanica.org/deck-plan-key.html) distinguishes extra berths from the ordinary complement. Neither of these rooms appears in its optional Pullman list. Do not assume a sleeping sofa, second lower bed or upper on that basis. Retain the inferred [pillow directions](sprint117.md), aft in C-113 and forward in C-120.
* **Basins.** Keep the two comparative [washstands](sprint67.md). The neighbouring baths do not establish separate bedroom basins or individual plumbing runs.
* **Next comparison.** The same key specifically allows an additional sofa berth in C-40, C-42, C-44 and C-46. Reconcile that provision with the smaller rooms in study 183 before extending those fits.

## Checks

After export run `node viewer/check-98.mjs --write98` to refresh the five C-113 approach distances, then checks 106, 117, 120, 183 and 187. Check 187 examines the centre wall and returns from both sides, avoiding the buried exterior faces at T junctions. It checks the paired door handles, entrance direction, clearances, mouldings, heater bases and grilles, and a standing view in each room. Walk from the crossing at station 91.71 m, enter each bedroom, inspect the heater, open both wardrobe leaves and continue into the bath and back at 1×, 3× and 6×. Camera for C-113 is x 1.25 m, station 94.575 m looking port and down. Reverse hand and direction for C-120.

![C-113 heater](views/review189/189-CENTRE187.jpg)
