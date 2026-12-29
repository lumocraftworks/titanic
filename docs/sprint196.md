# Study 196 · Port brine return room on G Deck

[Study 600](sprint600.md) moves the G Deck lining and its door 550 mm inboard to make room alongside both tanks. Their mountings stay in place.

## Comparing the plan and the machinery account

The [British inquiry compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) places engineers’ stores beside the reciprocating machinery. The [comparative G plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) resolves a brine return tank room against the port shell just forward of L. Its forward inboard corner is clipped. A door mark faces the oil tank space at the after end. This is an internal opening within G038. It does not cross L or open into the engine room.

Render the whole plate at 20,000 pixels across, bow right. Crop 1,020 × 500 from (6280, 115). The K and L lines from [study 188](sprint188.md) scale to local columns 1640 and 55. Read station as 120.0172 + (1640 − column) × 21.0312 / 1585 metres.

| Feature | Local column | Approximate station |
| --- | --- | --- |
| Forward wall of brine room | 465 | 135.61 m |
| End of chamfer | 410 | 136.34 m |
| Internal door | 132 | 140.03 m |
| L bulkhead | 55 | 141.05 m |

Eight enlarged pixels represent about 106 mm. Neither the print nor the scaling establishes Titanic’s final dimensions. Keep the existing after lining at 140.70 m. Fit the chamber within the narrow working bay, between x −13.44 and −12.47 m. The angled end reaches x −12.75 m. Retain a 760 mm passage between wall centres. Offset the turn between the last oil group and the room to station 135.31 m. Fit a level sill and an aft pivot at the new 825 mm leaf centred at station 140.02 m. The hand, width, offsets and individual clearances remain adjustable choices.

## Why the tank position is unresolved

[The Shipbuilder’s refrigeration account](https://www.encyclopedia-titanica.org/refrigerating-installation.html) places the return tanks immediately over the evaporators. The current [refrigeration stack](sprint60.md) is at K + 1.24 m, about 14.35 m forward of the room’s leading edge. Moving the tanks alone would break this relationship. Duplicating them would imply another installation without evidence. Remove the unrelated after stock rack and keep a provisional equipment allowance at stations 136.65–138.86 m, x −13.28 to −12.62 m. This allowance is recorded in the layout data. The space remains visibly empty pending evidence that locates the entire stack.

The next comparison is [The Shipbuilder, plate V, GG Archives image 10e1febffd](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-10-Design-SpecialPlates.html). Its index lists G, Orlop and tank top on the same sheet. The machinery labels still need a legible registration against K and L.

The paint store appears farther forward, roughly columns 900–540 or stations 129.84–134.61 m. Only 860 mm separates the modeled outboard face of the [oil groups](sprint166.md) and the shell-side wall centre here, before allowing for the walking path. Fitting the printed outline requires revisiting the inboard inspection alley, the casing width and the F descent together. Keep that enclosure open in the research register.

## Walk and inspect

Use OIL166. Walk aft outboard of the tanks, turn inboard behind the last pair and continue aft alongside the chamfer. The new door is on the port side of the passage. Inspect from level i, x −12.13 m, station 138.24 m, yaw −2.96 and pitch −0.22. From just inside, face forward at x −12.94 m, station 139.18 m.

Run `node viewer/check-196.mjs` for both faces of the new partition, diagonal return, upper and lower surfaces, old rack removal, sill contact, door targeting and round trips at 1×, 3× and 6×. Close the oil entrance before entering the brine room. The nested door has its own atlas record while R36-224 remains the parent bay. Repeat checks 29, 36, 39, 97, 166, 188 and 192. The [study 192 engineer store](sprint192.md) still opens at the other end of the oil space.

![Brine room approach](views/review197/197-BRINE196.jpg)
