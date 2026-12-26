# The low sliding door in bulkhead C

[Face the door on F Deck](https://rmstitanic.app/explore/?start=CPORT488). Open the iron plate and follow it with your eye as it moves towards the centre of the ship. Step through and the view lowers briefly under the lintel. Turn left immediately after crossing for the starboard cabins and the stair down to the post office. Continue along the port side for the after landing.

![Plan of C bulkhead and the transverse passage to starboard, with a section through the low sliding door](plan-488.svg)

## One crossing, on the port side

The original register put X147 inside a cabin wall at 5.78 m to port. There was no door there, and both side passages ran straight through the division. The [British inquiry’s table, printed page 9](https://dai.mun.ca/PDFs/cns_tools/ShippingCasualtiesLossOfTheSteamshipTitanic.pdf#page=13) and the [US printing, page 14](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=14) count just one opening at C between F and E. The [inquiry’s account of the doors](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) describes hand-operated horizontal slides outside the boiler and engine rooms.

The [lateral door table](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) lists C as the third bulkhead from forward. Its F Deck door shares the port offset and width of [the next door at D](sprint333.md), but is **one foot lower**. The table cites reconstructed bulkhead drawings for the offsets and MT9-920-A-1 for dimensions. We have not verified those original records. It also places a second operating station on D Deck. We modelled local operation and left the remote shaft and deck plate unresolved.

| Measurement | Printed value | Model |
| --- | ---: | ---: |
| Port offset to centre | 12 ft 5 in | 3.7846 m |
| Clear width | 3 ft | 0.9144 m |
| Clear height | 5 ft 6 in | 1.6764 m |
| Clear height at D for comparison | 6 ft 6 in | 1.9812 m |

The model’s C plane is at station 6.6316 m. The blade centre is 115 mm forward of it. Trying the same outward travel as at D put the blade through the port cabin partition. The working version slides **1.0464 m inboard** into the space behind No. 2 hatch. At full travel it clears the jamb by 96 mm. The hand, parking face, 18 mm sill, rib spacing and local drive dimensions are fitted estimates. The spindle terminates at the lining.

## Getting around the closed division

The [comparative F Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) shows a transverse passage immediately ahead of the bunker hatch. Use the [study 464 crop](sprint464.md), bow right. The strip near columns 644–664 projects to stations 7.01–7.83 m using 24.35 pixels per metre and the after edge of No. 2 at column 708. The after part of that interval overlaps the model’s projected No. 3 hatch. The comparison is stronger evidence for the connection than for its precise end walls.

We fitted the passage between C and the casing axis at station 7.41 m. The walls leave **704 mm clear** and the after face ends 24 mm ahead of the projected hatch. The port casing steps in to 3.165 m off centre as far as station 8.55 m. This lets visitors walk straight out of the door before turning. The starboard side of C is now solid. With the plate shut, visitors approaching from the after port landing can still reach the mail stair without crossing a watertight division.

The register preserves X147 and ties it to F003 and F007. X1161 and X1162 now enter the transverse passage F093 at its port and starboard ends. X1812 serves the recess F092 on the forward side. Assembly 1605 follows the older doors in the register.

## Verification

* `node viewer/check-488.mjs` checks the exported plate through 54 positions, including both stops, and rejects the outward parking test. It tests 24 rays against the solid starboard faces, 273 floor and headroom positions across the passage, 4,095 clearance samples at the opening and 126 directed walks. The lowest measured height above the sill is 1.6764 m.
* A standing visitor’s eye drops from 1.65 m to 1.41 m at the opening, leaving room for a 170 mm allowance above the eyes. The adjustment follows position at all three walking speeds. It leaves seated eye height unchanged. Guided walks wait for the plate to clear. Manual visitors can open and close it from either side.
* `node viewer/check-464.mjs` tests the earlier crossing ahead of No. 2 to the approach at C. `node viewer/check-139.mjs` checks the twelve adjoining cabin approaches. `node viewer/check-333.mjs` repeats the taller D door’s stroke and height test independently.
* At 6× speed the desktop and compact browser runs sampled minimum eye heights of 1.41 and 1.43 m respectively. The samples fall at different points along the same curve. Both walks resumed normal standing height. The seven cabin returns in study 466 now start from the transverse lane on the cabin’s side of the bulkhead.
