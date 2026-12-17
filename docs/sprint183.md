# Study 183 · C-40, C-42, C-44 and C-46

## A documented fitting with an unresolved location

The 1911 [Shipbuilder account of passenger accommodation](https://www.encyclopedia-titanica.org/passenger-accommodation.html), in the discussion of ventilation and heating, assigns electric heaters to first-class rooms. Its companion [electrical chapter, figure 128](https://www.encyclopedia-titanica.org/the-electrical-equipment.html), reports 520 heaters per vessel across the installation. That fleet comparison supports the type of fitting. It cannot assign a particular heater to a wall in a numbered Titanic room.

The [figure 128 reproduction, p. 113](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/113b-ElectricHeater-500.jpg) shows a cabinet with a rounded base, moulded perimeter, central upright dividing the upper bank, continuous lower grille and raised top screen. On the 500 × 706 pixel reproduction the overhanging cap spans approximately x 52–424 and the cabinet runs from y 101 to 612. The divider ends at about y 427. This gives a projected height to width ratio near 1.37. The two trials use a 296 mm cap, roughly 400 mm height and a horizontal divider 154 mm from the base. Eleven paired upper slats, four lower bars and the beaded returns approximate the visible rhythm. Depth, scale, ornament, top rods, mounting and internal parts remain estimates. The source supplies no scale bar or room reference. No wiring or thermal behaviour is modeled.

## Four distinct checks

Retain the [exhibit 14b](https://catalog.archives.gov/id/5722336) registration from [study 28](sprint28.md). Distances below are measured in the model to the after lining, not taken from the exhibit.

| Rooms | Existing berth | After clearance | Heater trial |
| --- | --- | --- | --- |
| C-40, C-42 | 1.90 m, pillow aft | 410 mm | One per room at station 56.415 m, x −10.905 and −12.835 m respectively |
| C-44, C-46 | 1.81 m, pillow aft | 60 mm | Location unresolved, no heater placed |

The two cabinets face the aisle. Their collision boxes leave 65 mm to the beds and 45 mm to the after wall face. Those clearances establish a physical fit only. There is no evidence for this precise location or its operational suitability. Keep these as separate `heaters183` records pending installation details. Do not treat the absence of a model in either shorter room as evidence of an unheated cabin.

* **Beds.** All four fore-and-aft alignments and pillow ends remain inferred. Retain the [partition mounts](sprint117.md) and [headboard arrangements clear of the port lights](sprint121.md). One modeled bed does not settle occupancy.
* **Basins.** The one stand per room remains a [comparative sanitary fit](sprint67.md). No individual water connection or wall cupboard is established by the heater evidence.
* **Room finish.** Extend the [plain C-41 trial](sprint103.md) to the skirting and stepped cornices of the four rooms. Follow the deck grade and camber, stop the low returns at the jamb plinths and keep the crown above both moving doors and lights. The section sizes remain provisional. Figure 128 shows a panelled backdrop but does not identify its location or establish an ornate suite scheme here.

## Physical verification

Run `node viewer/check-183.mjs`. The rebuilt export passed 6,524 deck, ceiling and partition probes and 2,284 further door, trim and heater rays. The latter include 60 sight lines from standing eye height toward the grilles with the local cabin details loaded. For a close view in C-42, close the door and stand at x −11.78, station 56.34 m, facing port and slightly aft. Repeat checks 86, 117 and 121 for the door returns, earlier bedside groups and clear glazing. These tests cannot determine the original furniture arrangement.

![Electric heater trial](views/review185/185-HEAT183.jpg)
