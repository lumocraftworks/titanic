# Three starboard cabins and the postal and Marconi dining saloon

Start [inside the dining saloon](https://rmstitanic.app/explore/?start=CSTARBOARDMARCONIANDPOSTALSTAFF), turn outboard and open the door into the recess. The first cabin forward is [C-121](https://rmstitanic.app/explore/?start=C121). Continue past C-119 to [C-117](https://rmstitanic.app/explore/?start=C117) and the two narrow service rooms beside the crossing.

![Starboard C Deck from the crossing to the staff saloons, with enlarged fitted plans of the dining room and C-117](plan-396.svg)

## One shared bay

The previous model divided this row into six equal spaces. On [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [NARA 5722336](https://catalog.archives.gov/id/5722336), the pantry and service room together occupy approximately one cabin bay. Follow columns 6570 to 5924 in rows 9775–9950 of the 13,249 × 11,481 image, with bow right and starboard below. The following three compartments each bear a 3. The next room is identified as a saloon for postal staff and Marconi operators. Its entrance steps in beside C-121.

The [comparative shelter deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) shows the same division and recess. The [publisher’s notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) caution that Olympic and Titanic plans can predate changes. The two drawings may share an earlier source.

The [Smithsonian National Postal Museum](https://postalmuseum.si.edu/exhibition/fire-ice-hindenburg-and-titanic-exhibition-ice-the-titanic-disaster/titanic%E2%80%99s-mail-clerks) describes private dining for the five postal clerks. [Parks Stephenson, AWA Review 15](https://www.antiquewireless.org/wp-content/uploads/2002-AWA-Review-Vol.-15.pdf#page=101) describes the shared C Deck dining arrangements. The [wireless equipment and operators’ berths](sprint32.md) remain on Boat Deck. The table, two settees and end chair here are a proposal. The evidence leaves the seating pattern and simultaneous occupancy open.

## Fit and door positions

Register the crossing end at column 6570, station 98.36 m, and the [working stair](sprint390.md) at column 5838, station 115.8344 m. Interpolate at 23.87 mm per pixel. The starboard controls give 113.78 m for the end of the dining saloon. The [port interpolation](sprint391.md) gives 113.79 m and the older bath control gives 114.17 m. All put the division forward of the former 115 m wall. Keep the room identifiers and extend the adjoining maids’ and valets’ saloon 1.22 m forward along the casing.

| Space | Columns | Station range, m | Opening | Door centre, m |
| --- | --- | --- | --- | ---: |
| Pantry | 6570–6503 | 98.36–99.96 | X649 | 99.27 |
| Service | 6503–6438 | 99.96–101.51 | X650 | 100.89 |
| C-117 | 6438–6311 | 101.51–104.54 | X651 | 103.53 |
| C-119 | 6311–6184 | 104.54–107.57 | X652 | 106.64 |
| C-121 | 6184–6057 | 107.57–110.61 | X653 | 108.54 |
| Dining saloon | 6057–5924 | 110.61–113.78 | X654 | 111.06 |

These stations are model settings. The lines cover several pixels. To clear the seats, fit C-117’s door 110 mm aft of the estimated swing centre and C-121’s 90 mm forward. Keep the existing 860 mm apertures for X649–653. The three cabins each have two 1.97 m lower beds and a hinged upper along the inner wall. Bed positions and individual fittings remain inferred. Compare the [revised washstand approach](https://rmstitanic.app/explore/?start=CABIN106) with the [fixture register](spaces/returns106.csv).

X654 moves 3.32 m forward of its previous position. Project the inset at row 9899 between the linings at 9779 and 9941 to get x +6.08 m, 950 mm inboard of the alley. The interval between columns 6057 and 6025 suggests a mouth about 760 mm wide. Allow 900 mm for the recess and 660 mm for the door, leaving 120 mm at each jamb for the trim and handle. The hand of this leaf is tentative. It opens into the recess, keeping the alley clear. Ink overlaps the lettering on the shared saloon wall, so a possible serving opening remains unresolved.

## Verification

Run `node viewer/check-396.mjs` after export for registration, nine berths, two-sided door targeting, 36 walks and 42 mesh probes. Checks 28 and 29 cover fixture bounds and moving doors. Check 106 retains all 111 fixture approaches and 138 threshold trials across the 22-room group. Two more sampled columns fall into jamb bands at five heights, reducing the ray count to 24,552. Checks 390, 391 and 394 cover the adjoining stair and saloon routes.
