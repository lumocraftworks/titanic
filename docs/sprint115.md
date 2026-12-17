# Study 115 · C-115 and the starboard linen press

Use [exhibit 14b, US National Archives 5722336](https://catalog.archives.gov/id/5722336) and [the full-size scan, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg). The 13,249 × 11,481 image shows bow right and starboard below. Crop 300 × 224 pixels from (6565, 9770). This is the opposite side of the crossing examined in [study 111](sprint111.md).

## Registering the thresholds

Keep the local crossing limits at 92.21 and 97.36 m. Columns about 247 and 36 give 24.4 mm per pixel. The division at column 107 agrees with station 95.76 within two pixels. C-115 extends across the forward part of the block. The starboard alley door stroke hinges at the forward end. Its centre near column 209.5 gives 93.13 m, moving X646 aft 300 mm. Retain the model opening width of 860 mm. Several pixels of uncertainty remain in both registration and width.

The after bay shows a bath inboard and linen outboard. Map rows 17 and 179 onto offsets +3.05 and +7.03 m. The intervening rule near row 107 gives x +5.26 m. The old fit placed both linen cabinets in the bath. Separate the bays and shift the press and shelf outboard. Retain C309 as the parent service envelope and record the inboard volume explicitly as `bathReserve115`. Its independent atlas ID, equipment and access are outstanding. The scan has no legible entrance strokes for these two spaces. X647 remains an estimated linen door at 96.55 m. No new bath door or connection to C-115 is asserted.

## Beds and basin

The numeral 3 in C-115 supports three berths. Retain the two lower beds and one hinged upper as a fit trial. Both lower beds run fore and aft. The outboard bed has its head forward, the inboard one aft. The washstand at the after inboard corner is a separate comparative assumption from [study 67](sprint67.md). The neighbouring bath label does not establish a basin in the cabin.

Run `node viewer/check-115.mjs` after rebuilding the atlas for X646 and X647, six door returns at 1×, 3× and 6×, the separating wall and linen furniture bounds. [Study 98](sprint98.md) tests the C-115 enclosure and the cabin fixture approaches with its door closed. These checks establish no historical access rights.

The refreshed [journey survey](spaces/journeys101.csv) also changes the port approach from CPORT to C-76 from 155 to 154 graph edges. Its endpoints and deck remain unchanged. Edge counts describe the current sample graph and do not measure historical distance. All 338 connections pass in both directions.

[C-115 facing X646](views/review117/117-CABIN115.jpg)
