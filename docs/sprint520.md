# Study 520 · The low refrigerator door at N

[Look aft from the Orlop provision passage](https://rmstitanic.app/explore/?start=NSTORE520). Open the door and watch the plate slide inboard. Walk straight ahead. The standing view lowers briefly as you pass under the frame. Continue into No. 5 or [look forward from inside the refrigerated cargo chamber](https://rmstitanic.app/explore/?start=COLD321). To return to G Deck, go through the door, turn to port and follow the provision aisle forward to the [stair](sprint516.md).

![Plan of the door, parking pocket and insulation return with a section of the low opening](plan-520.svg)

## Why a lateral door

The [British inquiry description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) identifies the refrigerator access as the sole Orlop door through a watertight bulkhead. It places the door at N and distinguishes the hand-operated horizontal slides from the vertical gates below. Compare the N row in the [US printing, p. 14](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=14). The machinery gate X173, this door X174 and the [F Deck crossing X175](sprint500.md) are independent. The [compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) places refrigerated cargo between N and O.

The [lateral-door analysis](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) describes ribbed cast-iron plates on F and Orlop. Its table lists Orlop, N, number 13 at 4 ft to port, 5 ft 3 in high by 3 ft wide. The table includes estimates. We use the dimensions as the trial clear opening from [study 321](sprint321.md). The article supports the ribbed construction. The exact rib spacing and plate overlap remain fitted. The earlier model reserved this whole area for the dynamo casing. [Study 519](sprint519.md) established room to approach the forward face without cutting into the generators.

Use the [joint 1911 drawing, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) to check the approach. In the [full image](https://archive.org/download/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) crop 1040 × 970 at (1390, 3110). Bow points right. Port is up. At column 760 near N, allow about 41 pixels per metre from centre row 493. The trial projects to rows 424–462 between a small port return and an unlabelled central rectangle. The heavy line through N does not resolve the door or its travel. The hatch symbol further aft supplies no new stair location.

## How the opening fits

X174 connects Orlop022 and Orlop025 at 1.2192 m to port. The model puts N at station 177.6244 m. The plate sits 115 mm aft of that datum. Its 986.4 mm width includes 36 mm of overlap on each side of the 914.4 mm opening. Travelling 1.0464 m inboard leaves 96 mm beyond the clear edge. The parked plate lies in the space ahead of No. 5. The drive arrangement, direction of travel, overlap and closing speed are reconstruction choices.

The lintel stands 1.6002 m above a fitted 18 mm covered sill. The recess extends through the structure at station 178.00 m and the two [insulation skins](sprint208.md). The outer skin begins at 178.02 m. The grooved inner face ends at 178.2104 m. Both skins return around the opening. The [brine coils at O](sprint165.md), cargo cover and shaft tunnel stay separate.

## Inspection

The exported model passed 126 manual and 126 guided walks. Seven tracks span 420 mm across the opening. Each runs both ways at 1×, 3× and 6×, with 20, 30 or 60 updates per second. The guided walks start with the door closed. Another 36 end-to-end walks connect the brine panel to G Deck by the port stair or to the starboard refrigerated store through the vestibule. Each opens only the doors along that route. The standing camera lowers to 1.33 m through the frame. The seated view stays at 1.15 m.

| Check | What it verifies |
| --- | --- |
| [520](../viewer/check-520.mjs) | Assembly 1624 stays clear of the stationary structure at 54 positions. The pinions intentionally engage the racks. The minimum of 8,253 overhead samples is 1.6002 m. With the slide parked, 50 rays pass through the entire opening and 20 more meet the sides. |
| [321](../viewer/check-321.mjs) | Six aisle returns still reach COLD321. All 135 rays through the cut are clear. At 405 adjacent points the head and cheeks retain both insulation skins. |
| [519](../viewer/check-519.mjs) | The provision passage stays open when X174 is shut. The plate stops a visitor at N. |
| [165](../viewer/check-165.mjs) | The route from the brine panel to the provision passage goes through N. There is no passage through O. |

Run each check with Node from the repository root after exporting and regenerating the walking graph. These tests establish the clearances in the model. They cannot validate a watertight seal or confirm the historical position of the drive.
