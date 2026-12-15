# Sprint 26 · From a numbered cabin to the tank top

## C Deck port pilot

Start at **C74** in the port alley. Walk through the open door. Before the beds turn aft through the short passage to C-76. The wardrobe doors are inboard of the passage. The bath and WC open off its outboard wall. Continue aft through C-78 and C-80 and turn inboard to rejoin the alley. **CBATH** looks into the bath. All inner openings are available for inspection. Private arrangements and locked doors in service would have restricted that route.

The decisive source is [US National Archives 5722336](https://catalog.archives.gov/id/5722336), [exhibit 14b, full scan](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg). Read the port side of Shelter Deck C with the bow right, starting at pixel (6110,9000) on the 13249 × 11481 scan. The exhibit is labeled Titanic. Its revision and as-fitted status are unknown. [Dobbyn’s annotations](https://www.encyclopedia-titanica.org/rare-titanic-deck-plan-hints-at-astor-cabin-location.html) independently associate the pair and intervening bathroom with a planned booking. No occupancy claim follows.

| Port partition | Approximate scan column | Model station m |
| --- | ---: | ---: |
| C-74 forward | 6805 | 89.00 |
| Bath group forward | 6673 | 92.23 |
| C-76 forward | 6569 | 94.81 |
| C-78 forward | 6434 | 98.15 |
| C-80 forward | 6296 | 101.50 |
| C-80 aft | 6167 | 104.67 |

Use 0.0246 m per pixel longitudinally from [the exhibit study](exterior.md). Fit the first partition to the existing 89 m band boundary. The far end differs by 0.025 m from the resulting 15.695 m run. Cross passages opposite at u ≈ 6837 and 6587 project to 88.21 and 94.36 m versus 88.4 and 95.5 in the model. That 1.14 m disagreement matters. Keep absolute stations adjustable. The outboard strip between approximately v 9096 and 9325 suggests 5.61 m at 40.8 pixels/m. The current lining and alley give 5.24 m. The hull gap and cross-passage fit need a further check before repeating this pattern elsewhere.

Four two-berth rooms, two wardrobe rooms, WC, bath and short passage replace part of C026. The atlas uses generated IDs C076–C084. Search by the hyphenated historical name. X419–422 replace four speculative leaves and X1021–1028 cover internal thresholds. The plate supports adjacency. The sanitary subdivision, fixture positions, inner opening widths and some swings are inferred. The fore boundary toward C-72 remains closed pending that room.

[The Shipbuilder, 1911, figs 98–104](https://www.encyclopedia-titanica.org/passenger-accommodation.html) supports separate beds, dressing furniture, sofas, table and chair, wardrobe rooms and paired 22 × 17 in lights. The study repeats a common furniture family. The inserts are opaque with provisional centres. The inner doors have cased openings. An initial lengthwise bath obstructed entry. A shorter transverse tub now leaves the opening clear. Adjust cabinBounds and cabinWidths in [controls](../exterior/controls.json).
