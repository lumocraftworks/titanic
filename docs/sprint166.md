# Study 166 · Oil tank symbols beside the engine casing

The [inquiry compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) supports engineers’ stores and a workshop alongside the reciprocating engine room. The [comparative G plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) places the workshop to starboard, the paint store against the port shell and the oil tanks against the casing. The previous four outboard drums occupied the side indicated for paint.

## Measuring the stations

Render the G plate at 8,000 pixels across. Crop 1280 × 815 pixels from x 1960, y 70. The bow points right. K and L fall near columns 1208 and 574 in the crop. Use the modeled stations of 120.0172 and 141.0484 m, giving 33.17 mm per pixel. The formula is 120.0172 + (1208 − column) × 21.0312 / 634. Treat a three-pixel shift as roughly 0.10 m.

| Paired symbol | Crop column | Metres aft |
| --- | ---: | ---: |
| Forward | 924 | 129.44 |
| Middle | 861 | 131.53 |
| After | 776 | 134.35 |

The plate shows three rectangular groups with two marks apiece. Represent the marks as removable top covers. They might indicate separate vessels. Cross-section, volume, fastening pattern, elevation and plumbing cannot be read from this plan. The tank bank now lies on the casing side of the inspection bay. The existing inboard passage reduces the available breadth, so the transverse offsets remain provisional. The after rack leaves the aisle clear. A separate paint enclosure and the brine return tank room still need a wider reconstruction of this part of G Deck.

## Walk and inspect

Start at OIL166. Walk aft outboard of the three groups. Step inboard at station 135.69 to pass the rack. Return to the service alley through the same leaf. The dogleg uses the existing room, with no new opening into the engine room. See [study 39](sprint39.md) for the unresolved casing entrances and the provisional dry and flour store division.

Run `node viewer/check-166.mjs` on a fresh export to inspect the eight stores and workshop enclosures, check the rack, tank and bench footprints, probe the covers and feet and walk the return at three speeds. The inventory now records fittings that previously appeared only in geometry and collision data.

![Paired oil tank groups along the casing](views/review169/169-OIL166.jpg)
