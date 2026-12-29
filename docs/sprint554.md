# Is the forward shoulder too narrow?

**Probably near G level. Keep the shell unchanged until the adjacent sections can be fitted together.** Two forward sections sit inside both the 1911 G outline and a modern body diagram. By C the model reaches slightly beyond the plan. Simply adding the missing width at G would make the side turn inward going up to F.

![Comparison of both sections from C to G, showing the increasing difference towards the lower decks](plan-554.svg)

## Where the evidence agrees

Use [study 548](sprint548.md) for section numbering, 10.795 m spacing and waterplane checks. Sections 18 and 19 lie at 37.8818 and 27.0868 m aft of the project origin. At 32 ft 3 in above keel the model falls short of [Samuel Halpern’s Appendix B, page 10](https://titanicology.com/Titanica/Stability%26Trim.pdf#page=10) by 0.73 and 0.78 m **per side**. Move each reading ten pixels either way and sample the shell half a metre forward and aft. The gaps span 0.55–0.91 and 0.59–0.98 m. This tests reading precision only. The secondary figure’s registration and which hull surface each print represents remain uncertain.

At G the [1911 Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) suggests a smaller increase of 0.42 and 0.54 m. The [comparative G plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) gives 0.49 and 0.47 m. The two plans may share a drawing. The G reference height cuts through the wing bunkers and boiler casing of No. 6 (G016–018). It does not indicate a continuous walk.

| Deck | Section 18 shell / 1911 / diagram, m | Section 19 shell / 1911 / diagram, m |
| --- | --- | --- |
| C | 13.88 / 13.76 / — | 13.60 / 13.46 / — |
| D | 13.43 / 13.62 / 13.83 | 12.96 / 13.27 / 13.49 |
| E | 13.40 / 13.43 / 13.87 | 12.83 / 13.11 / 13.40 |
| F | 13.23 / 13.37 / 13.83 | 12.58 / 12.87 / 13.21 |
| G | 13.04 / 13.46 / 13.76 | 12.22 / 12.76 / 13.00 |

The F and G ranking depends on the scale. At 18, G projects 0.09 m beyond F using the 54 ft divisions. Calibrate each drawing transversely to the 92 ft beam instead and G falls 0.05 m inside F. The comparative F and G prints put G 0.43 m farther out at 18 and 0.11 m at 19. These outlines alone cannot establish the local slope of the hull.

## Why a local correction fails

Apply the 32 ft 3 in differences to test values only. Hold the current geometry elsewhere.

* Widen G alone and it projects 0.55 and 0.42 m beyond F. Carry the full increase through D and D projects 0.28 and 0.15 m beyond C.
* Fade linearly from full increase at 34 ft 7 in to zero at the [19.1 m loft line](../exterior/loft.py). Between heights 14.63 and 17.25 m the side moves inboard by 0.20 and 0.14 m. The diagram gives little support for that turn.
* At the lower waterline the adjusted section 18 reaches 13.76 m, past the existing 13.59 m of section 17 closer to midships. The neighbouring sections need review too.

[Hahn’s catalogue, item 8](https://www.titanic-plan.de/HW_plans_e.html) identifies an Olympic and Titanic lines drawing at 1:48. The [public overview](https://www.titanic-plan.de/i_HW_plans_e-Dateien/image065.jpg) gives about 65 pixels per half beam, roughly 0.22 m per pixel. The [deck and waterline detail](https://www.titanic-plan.de/i_HW_plans_e-Dateien/image067.jpg) lacks a complete forward body plan. Seek readable yard offsets for sections 16–21, with deck heights, perpendiculars and moulded surface identified. Compare the [1926 Olympic redraw, HOYFM.2010.73.12](https://cms.nationalmuseumsni.org/sites/default/files/2022-09/Digitised-Olympic-and-Titanic-Ship-Plans.pdf#page=6) separately. Before moving the shell, repeat the displacement checks and inspect deck joins, cabins, bunker edges and the 106 [D–G marks](../exterior/ports244.json) between sections 17 and 20. That count describes the model inventory.

## Reproduce the readings

Run [the check](../viewer/check-554.mjs) with `node viewer/check-554.mjs` from the project root after Blender export. It iterates the port edge against deck height, including camber and sheer, and checks the opposite side. All coordinates below use top left origins, with the bow pointing right on plans.

* Use the forward crop in study 548. At D, E, F and G read row/column pairs 341/972, 525/975, 707/972, 841/967 at 18 and 312/949, 496/942.5, 668/929.5, 822/915.5 at 19. Bridge gaps in the ink across labels. At row 854 use columns 967 and 910. The keel is row 1513. Columns 26–985 represent 46 ft.
* Use [Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) at 11120 × 5600 and Plate V at 10940 × 5600. Subtract 6850 from page columns and the row origin below from page rows. On V the [54 ft interval between bulkheads E and D](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) spans columns 641–1286.5 on F and 641–1278 on G. On IV borrow [the 639 pixel N–O pitch](sprint542.md). Estimate zero at the forecastle break at column 2349 on C, and station 2.69 at [No. 2 hatch](sprint546.md) at columns 2236 and 2082 on D and E. Allow roughly a metre or more for the weaker IV placement. The lower hatch centres may differ.
* For the alternate beam scale use the span at full page column 5210. Each half breadth is half the row span times the chosen metres per pixel.

| Deck | Row origin | Section 18 column and rows | Section 19 column and rows | Midship span, px |
| --- | ---: | --- | --- | ---: |
| C | 1650 | 878, 107–1175.5 | 1297, 117–1162 | 1082.5 |
| D | 2920 | 870, 43–1100.5 | 1289, 55–1085.5 | 1082 |
| E | 4250 | 716, 22.5–1065.5 | 1135, 36–1054 | 1071.5 |
| F | 408 | 671, 79–1127.5 | 1094, 93–1102.5 | 1090 |
| G | 1740 | 670, 57.5–1099.5 | 1088, 80–1068 | 1087 |

For the comparative plans use full page coordinates at width 6600. Register [D](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) by the [frame fit in study 270](sprint270.md) and read rows 148–801 at column 4714 and 157–794.5 at 4975. Use bulkheads E and D at 4666–5069.5 on [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and 4641–5046 on G. F gives 68.5–711 at 4684 and 83.5–700.5 at 4949. G gives 78.5–744.5 at 4660 and 99.5–724 at 4925.
