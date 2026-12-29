# Study 557 · Closing the floors between No. 5 and O

[Stand in the E passage at O](https://rmstitanic.app/explore/?start=EO551). Beneath the passage the F and G floors now extend inward from the two alleys over the [refrigerated hold](https://rmstitanic.app/explore/?start=BRINE165). They meet a closed square enclosure on the port side. Its outline preserves the small marks on the plans. Its purpose remains uncertain.

![The two measurements of the passage behind No. 5, the fitted floor return and a section through the closed decks](plan-557.svg)

## Why two plans disagreed with the model

The [inquiry compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives 54 ft between N and O. Using that interval as the local scale, the hatch lands a little forward of our [earlier placement](sprint11.md). Stations increase aft in metres from the forecastle break.

| Drawing | O / N columns | No. 5 aft / forward columns | Forward edge | Aft edge |
|---|---|---|---:|---:|
| [Plate IV, E](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) | 345 / 984 | 487 / 627 | 186.82 | 190.43 |
| [Plate V, F](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) | 210 / 845 | 346 / 484 | 186.98 | 190.56 |
| Plate V, G | 223 / 852 | 364 / 501 | 186.81 | 190.39 |
| [Comparative E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) | 412 / 1,218 | 589 / 766 | 186.85 | 190.47 |
| [Comparative F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) | 558 / 1,350 | 742 / 913 | 186.71 | 190.26 |
| [Comparative G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) | 318 / 1,124 | 493 / 674 | 186.81 | 190.51 |
| Model | | | 187.29 | 190.95 |

For Plate IV use a crop starting at 1,350 / 4,300. Use the [study 540 origins](sprint540.md) for Plate V. Render the comparative PDFs at 13,000 pixels on the long edge and crop from 1,200 / 410. Bow right. Subtract the distance right of O multiplied by 16.4592 divided by the N–O column difference from station 194.0836. Line thickness and reading error can amount to several pixels, about 100–170 mm. The [collection](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) warns of changes after publication. Similar drawings may share a source.

The [court section](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) offers another check. In the [O crop](sprint540.md) the upper gap from columns 390 to 546 projects to 186.81–190.64 m. The lower refrigeration outline is wider. Insulation and the opening can have different boundaries.

## A local fit for G

Moving No. 5 alone to those readings would overlap the [stair enclosure](../exterior/afterwell.py) ending at 187.29 m. The [D rooms](sprint368.md) also depend on the facing edges of Nos. 5 and 6. This study retains the full 18 by 12 ft hatch projection. Its absolute station needs a joint refit from C downwards.

On Plate V the G room’s forward partition is near column 326. The passage to the hatch measures nearly a metre. Transferring that partition alone would leave only 441 mm. Instead measure the fraction of the hatch-to-O interval occupied by the passage.

* Plate V gives (364 − 326) / (364 − 223). Applied to the model’s 3.136 m interval this places the partition at 191.793 m.
* The comparative G plan gives (493 − 447) / (493 − 318), placing it at 191.772 m.

The fitted reference is 191.782 m. With a 60 mm hatch return and half a 74 mm partition, about 737 mm would remain clear. The partition and its door are still under review. The two estimates share the same model anchors.

## What remains closed

Each deck gains 18.19 square metres of floor and matching overhead across a width of 5.80 m. The lower surface of the floor is 85 mm below the top. The 40 mm overhead sits at the neighbouring passage height, 2.32 m above F and 2.21 m above G. The square at 1.88–2.58 m port and 193.27–193.97 m aft has four closed sides at each level. Neither floor has a hole in it.

The F overhead is within 300 mm of E. All 1,681 probes in [study 540](sprint540.md) now find structure there, including the 587 that meet the earlier geometry. The [trial ladder](sprint552.md) now meets the F floor at rung 30. Its escape route remains unproved. The [watertight tunnel roof](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) and [cargo lining](sprint549.md) below remain intact. No new cabin, berth, walk or exit is counted.

Run `node viewer/check-557.mjs` after export. It checks 3,596 floor and overhead positions, 232 seam samples, 336 enclosure faces and 961 sets of tunnel and hold boundaries. Repeat checks 540, 549 and 552 for the trial descent.
