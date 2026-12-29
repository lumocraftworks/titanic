# Study 519 · Across the Orlop provision stores

**Subsequent finding.** [Study 520](sprint520.md) adds a separate low door to No. 5 from this passage. Both vestibule doors remain independent.

[Start at the refrigerated store](https://rmstitanic.app/explore/?start=COLD519). Open the door, walk aft into the vestibule and turn to port. Open the second door. Bear forward around the central enclosure, then turn aft again to reach the port aisle. Follow the aisle forward to the [stair to G Deck](https://rmstitanic.app/explore/?start=RETURN516). In the other direction, [face the vestibule from the passage](https://rmstitanic.app/explore/?start=CROSS519).

![Fitted return around both generator heads and two reserved areas, showing door positions against the 1911 comparison](plan-519.svg)

## Reading the passage

[Plate V of The Shipbuilder, June 1911](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) shows the air space above the dynamos ending forward of bulkhead N. The stewards’ stores and empties leave space aft for a transverse passage. The bulk store opens onto this area to port. Two swing symbols lead through a short vestibule to the starboard refrigerated space. The dashed hatch outline gives no evidence of a walkable opening through the deck.

The plate covers Olympic and Titanic before Titanic entered service. The [refrigeration account](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-05-Refrigeration.html) reproduces the same drawing. The [inquiry compartment schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives the 63 ft between M and N. The [refrigerator door through N](sprint520.md) is a separate crossing. This walk stays forward of N throughout.

## From scan to model

Use the [10,940 × 5,600 scan](https://archive.org/download/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) and the [Orlop registration from study 516](sprint516.md). Crop 1,580 × 1,120 at (1380, 3020), bow right, port up. Coordinates below are relative to the crop. With 41.04 pixels per metre, subtract the column offset from 770 divided by that scale from station 177.6244. Divide the row offset from 583 by the same scale for the starboard coordinate. A five-pixel reading difference amounts to 12 cm. Transverse scale is approximate.

| Feature | Crop columns and rows | Estimate from plan in metres | Fitted in metres |
| --- | --- | --- | --- |
| Aft ends of central stores | columns 916–922 | Station 173.92–174.07 | Front wall at 174.07–174.14 |
| X1856 into vestibule | 805–853, row 751 | Station 176.19, 4.09 starboard | 176.85, 4.00 starboard |
| X1857 into cold store | column 881, 815–859 | Station 174.92, 6.19 starboard | 174.52, 5.46 starboard |
| Central unlabelled outline | 798–855, 577–652 | Stations 175.55–176.94 | Reserved 175.48–176.99 |
| Port unlabelled outline | 778–809, 462–495 | Stations 176.67–177.43 | Reserved 176.99–177.49 |

The generator heads rise 144 mm above the model floor and extend aft to station 176.123. Keep the floor within 2.80 m of centre until 176.22, then widen to both aisles. X1856 moves aft to clear the generator. X1857 moves forward and inboard to meet the inspection aisle and keep the view under the cover. Its partition meets the existing machinery lining at 8.71 m starboard. The 920 mm leaves, their height and their detailed swings are fitted. Both enclosures reserve unknown uses. Shortening the smaller one leaves a practical turn around the port generator.

## Checks

Run `node viewer/check-519.mjs` after regenerating the model and route graph. The exported passage passed 54 manual and 54 guided walks in both directions, with the guided walks starting at closed doors. At 2,788 samples the smallest measured overhead clearance above the walking surface was 1.965 m. The regenerated graph links Orlop024 to X1855 via Orlop022. The test also checks the leaf geometry and targeting at both eye heights. The forward approach to X174 is accessible. Before study 520 all 135 rays in the [No. 5 test](sprint321.md) met the closed lining on its aft side. The test now checks both skins around the opening. The doors are independent. All seven [cargo covers](sprint318.md) stay closed.
