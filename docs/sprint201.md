# Study 201 · Return the pumps to the engine room wings

[Study 590](sprint590.md) revises the starboard equipment and [study 595](sprint595.md) moves four pump beds, tracing the walk behind the ladder to L.

## Fixing the conflict with the central aisle

The [1911 machinery description](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) assigns the main feed pumps, hotwell pumps and auxiliary condenser to the wings. The [study 185](sprint185.md) trial put the pumps at ±1.84 m to make the working faces inspectable. The [general plan of the engine rooms, Plate VIII](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/Plate8-PlanOfEngineRooms.jpg) resolves two corresponding rows close to the shell. It shows four main feed cylinders followed by two hotwell cylinders on each side. On starboard it shows the auxiliary air and circulating pumps inboard of the auxiliary condenser, aft of that row. This is a joint Olympic and Titanic drawing from 1911. It does not establish Titanic’s individual connections or her final arrangement in 1912.

## Registration

Read the 1,000 × 771 scan with bow right and port up. The diagram skews slightly. Interpolate separately along each row between the faces of K and L, using the [project bulkhead stations](sprint48.md) 120.0172 and 141.0484 m. For image column c use 120.0172 + (K column − c) × 21.0312 / (K column − L column). Locate circular centres visually within about two or three pixels, roughly 80 to 120 mm before any original drawing or datum error.

| Row | K, L columns | Main feed centres | Hotwell centres |
| --- | --- | --- | --- |
| Port, row 108 | 970, 447 | 950, 909, 863, 823 | 791, 750 |
| Starboard, row 710 | 961, 442 | 940, 900, 856, 815 | 783, 742 |
| Fitted stations in metres | | 120.85, 122.48, 124.30, 125.93 | 127.22, 128.87 |

Using the longitudinal scale across the drawing from row 406 gives about 11.98 m port and 12.32 m starboard. Use ±12.10 m for both rows. The shared stations lie within 29 mm of the digitized centres. That number measures agreement with a low-resolution scan, not shipyard accuracy. The previous 980 mm separation in each [paired feed unit](sprint177.md) becomes 1.63 m. Carry the front plate, tie bars, steam lead and return loop across the new separation. Keep bores, strokes and steam controls. Mirror both main feed manifolds outboard and raise the lower pipe clear of its bed. The central aisle is open again.

The drawn auxiliary condenser falls near column 674 at the bottom of the plate, about station 131.65 m. Move the [three-piece group](sprint193.md) 4.30 m outboard and 10.40 m aft. Its shell now centres at x +11.72 m, station 131.98 m. The controls face the inboard inspection lane. The group retains its trial transverse axis and the spacing needed for the air pump cover and 12-inch bend. Its orientation, exact footprint, connection to the main exhaust and individual pump positions still require a larger drawing.

## Inspecting the result

Extend the raised engine room plating and the tank top beneath both groups. Support the extension on webs and stools. Retain the upper casing clear of the G Deck stores. The lower enclosure, service platform height, rails, frame sections and passages are fitted to the current engines. The trial ends at 130.10 m on port and 134.25 m on starboard. No opening through a watertight division is implied. Walk across the existing forward flat at 122.65 m, then follow the pump controls aft. On starboard step inboard before the condenser. The wing limits and prompts describe this model route.

The port refrigerating engines still occupy the forward flat instead of the after part of the port wing shown on the plan. Moving them requires registering their upper equipment, the evaporators and the [return room](sprint196.md). The feed filters, hotwell tanks, remaining auxiliary pumps and several pipes also require separate registration. Do not infer that every machine visible from this platform has its final position.

Run `node viewer/check-201.mjs` for independent plate residuals, 48 pump bed contacts, 15,834 clear platform samples and six returns at 1×, 3× and 6×. An initial pass found a main feed pipe traversable between the two pairs. The blocked strip now includes the low suction line. Repeat studies 49, 50, 64, 100, 148, 152, 177, 185 and 193. Use WING201, PAIR177, HOT185 and NECK193 for complementary views.

![Feed pumps in the port wing](views/review201/201-WING201.jpg)
