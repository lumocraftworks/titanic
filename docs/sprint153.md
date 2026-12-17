# Study 153 · G Deck cold stores alley

## Registering the comparison

The [1911 account of refrigeration](https://www.encyclopedia-titanica.org/refrigerating-installation.html) describes distinct temperature-controlled chambers on the lower and Orlop decks, including separate provisions for flowers, fish, vegetables, and poultry and game. It does not locate each door.

Read the [G Deck comparison](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) at 6500 × 775 pixels. Crop 670 × 480 from (1060, 72), bow right and port above. The following columns refer to that crop. Use the [inquiry compartment sequence](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) and the [provisions stair study](sprint37.md) to identify the run between M and N. [Study 68](sprint68.md) locates the modeled ice machinery at the forward end.

Near crop columns 596 and 101 the transverse boundaries correspond approximately to model stations 158.422 and 177.6244 m. This gives 38.8 mm per pixel increasing aft to the left. Read the small opening symbols as approximate centres. The comparison supports the sequence of stores and which side of the alley they occupy. The fitted partitions still differ from the drawing.

| Link and room | Use and wall of alley | Crop column | Approximate plan station | Old marker | Fitted door |
| --- | --- | ---: | ---: | ---: | ---: |
| X892 · R36-233 | Vegetables, starboard | 478 | 163.0 | 160.711 | 162.405 |
| X897 · R36-222 | Fruit, port | 211 | 173.4 | 174.8122 | 173.73 |
| X898 · R36-235 | Bacon and cheese, starboard | 198 | 173.9 | 174.8122 | 172.94 |

All stations are metres aft of the forecastle break. Move the markers to the existing doors on the same boundaries. The nominal width is 860 mm, with an 825 mm moving leaf. The pass corrects navigation. In particular, the drawing appears to put bacon and cheese slightly **aft** of fruit, whereas the working model places its door 790 mm forward. The discrepancy at X898 alone is about 920 mm. Revisit both walls with the adjacent divisions before treating these as historic locations.

## Unsettled divisions

* X892 represents the vegetable door only. The plate shows poultry and game farther inboard, beyond another division. The old group label does not establish direct access to poultry.
* X893 combines ice and eggs. The drawing places eggs against the alley with ice farther outboard. The current fit gives R36-219 and R36-220 separate alley doors. Retain both [inspection alternatives](spaces/entrances89.csv) until the arrangement is resolved.
* X894 faces a bay that appears to carry fruit and flower lettering around column 329. Fish occupies a separate space behind it, and poultry lies farther forward. Keep R36-234 available for inspection without crediting its provisional fish and poultry label as a direct opening.
* X896 combines several stores across the divisions. There is no matching separate threshold at station 170. The partial meat, fish and poultry compartments still need their own boundaries and approaches.

## Inspection

From the alley at x −3.95 m, station 172.30 m, look aft to port for the fruit door. The inboard side of this port-of-centre alley is still at negative x. Run `node viewer/check-153.mjs` after regenerating the door and marker registers. It checks each retained threshold in the closed and open positions and returns to the alley at 1×, 3× and 6×. Check 89 retains the original entrance tests, including the two distinct doors under X893.

The exported shell passed the 18 directed transfers. All 12 rays at the three previous marker centres hit lining and all 36 rays across the fitted approaches cleared it. No historical location has been certified.

Three more atlas markers match the survey, reducing the unmatched count from 516 to 513. X893 and X894 remain among the [tested alternatives](spaces/entrances89.csv). Study 89 still checks all 61 original entrances.

[Fruit store entrance](views/review153/153-FRUIT153.jpg)
