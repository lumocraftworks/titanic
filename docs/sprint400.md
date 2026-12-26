# The paired entrances beside the After Grand Staircase

Start in [C-125](https://rmstitanic.app/explore/?start=C125) and step into the starboard passage. The entrance to [C-123](https://rmstitanic.app/explore/?start=C123) is just forward. The two doors now open beside their common partition. Walk aft to [C-127](https://rmstitanic.app/explore/?start=C127) and look across the passage for [C-91](https://rmstitanic.app/explore/?start=C91).

![Four inboard rooms on C Deck with previous entrance centres, revised door swings and a test walk between C-125 and C-91](plan-400.svg)

## The Graham family

[The Cave List](https://www.encyclopedia-titanica.org/cave-list.html) assigns Margaret Graham and her governess Elizabeth Shutes to C-125 and her mother to C-91. The list was printed ahead of the voyage. [Graham’s biography](https://www.encyclopedia-titanica.org/titanic-survivor/margaret-edith-graham.html) also records these assignments. [Shutes’s account](https://www.encyclopedia-titanica.org/titanic-survivor/elizabeth-weed-shutes.html) describes a knock, a passing officer and a visit to another cabin. A friend reported seeing the iceberg pass a window. That account gives no reason to cut a window in C-125, which lies inboard across the passage from the outer cabins.

[Steward Andrew Cunningham’s evidence](https://www.titanicinquiry.org/USInq2/AmInq09Cunningham01.php) in answer 12107 places Miss Graham with her mother in C-91 and Shutes in C-125. See [study 404](sprint404.md) for the conflicting assignments. The green line tests the connection between these two cabins. The exact route anyone took that night remains unknown.

## Reading the four door swings

On [exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [NARA 5722336](https://catalog.archives.gov/id/5722336), look at rows 9766–9934 of the 13,249 × 11,481 scan, bow right and starboard below. Three cabins each carry a 3. The last bay has a steward abbreviation and occupies about two thirds the width of C-123. The suffix is indistinct, so the steward’s duties and the number of staff assigned here remain open. The [Swiss shelter deck drawing](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) shows the same sequence of door swings. The [publisher’s notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) describe the limitations of early Olympic and Titanic plans. The drawings may share a source.

| Space | Wall columns | Opening | Estimated centre column | Model stations, m | Door station, m | Hinge |
| --- | --- | --- | ---: | --- | ---: | --- |
| C-123 | 5046–4905 | X657 | 4946 | 136.20–139.94 | 138.85 | Forward |
| C-125 | 4905–4778 | X658 | 4867 | 139.94–143.31 | 140.95 | Aft |
| C-127 | 4778–4649 | X659 | 4678 | 143.31–146.73 | 145.96 | Forward |
| [Steward](https://rmstitanic.app/explore/?start=CSTARBOARDSTEWARD) | 4649–4556 | X660 | 4592 | 146.73–149.20 | 148.24 | Forward |

The model distributes 13 m from the stair hall to the existing baths over 490 pixels. Each pixel represents 26.53 mm locally. Several pixels of ink contribute to each estimate. The doors retain the 860 mm openings at x +7.03 m. The forward and aft ends of each doorway are better supported than the hinge details.

A second fit from the hall at column 5046 to the after crossing at column 4352, station 153.18 m, gives 24.47 mm per pixel. It puts the forward face of the baths at 148.19 m, **1.01 m forward** of the current boundary. Keep that discrepancy open for the two baths, apparent access passage and linen space. Across the alley, the marks for C-87 and C-89 appear near their aft ends. [Study 404](sprint404.md) revisits both openings.

## Fittings and checks

[The Shipbuilder, June 1911, figures 109–111](https://www.encyclopedia-titanica.org/passenger-accommodation.html) shows three-berth C Deck examples from the Olympic comparison. The text describes two bedsteads and a hinged upper. The pictures identify the C-9, C-117 and C-15 types. Placement here remains an inference. All three rooms retain two 1.97 m beds and an upper. The wardrobe in C-125 conflicted with the revised door swing, so it moves forward and one lower bed runs athwartships aft. The steward’s shortened bay retains a full-length bed, washstand, desk, wardrobe and seat.

Run `node viewer/check-400.mjs` for the registered partitions, four door sweeps, 24 entrance walks and six walks between C-125 and C-91. [The fitting register](spaces/returns106.csv) records the approaches. Check 106 covers 111 fixture approaches and 138 threshold trials in 22 cabins. One additional sample column falls in the jamb exclusion band at five heights, leaving 24,547 rays.
