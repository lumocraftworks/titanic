# C-87 and C-89 on the starboard side

Start in [C-87](https://rmstitanic.app/explore/?start=C87), step into the passage and walk aft about 3.2 m to [C-89](https://rmstitanic.app/explore/?start=C89). Both cabins now open near their aft ends. The four sidelights, two wardrobe positions and three main transverse partitions stay in place.

![The shifted outer doors, proposed furnishing positions and the two baths still to be reconstructed](plan-404.svg)

## Measuring the door positions

On [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [NARA 5722336](https://catalog.archives.gov/id/5722336), inspect columns 4580–5050 and rows 9960–10255 of the 13,249 × 11,481 image. The bow points right. In the diagram above it points left. Follow the two outer door arcs from the passage into the cabins marked 2. The [Swiss comparative plan](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) agrees on the entrance ends and the staggered baths. The plans may share a source. See the [publisher’s warning about changes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/).

| Cabin | Opening | Wall columns | Arc centre | Model limits, m | Projected, m | Previous, m | Fitted, m |
| --- | --- | --- | ---: | --- | ---: | ---: | ---: |
| C-87 | X567 | 5017–4881 | 4906 | 136.20–139.54 | 138.93 | 136.88 | 138.90 |
| C-89 | X568 | 4881–4742 | 4773 | 139.54–142.76 | 142.04 | 140.22 | 142.14 |

Interpolate within each bay at 24.56 and 23.17 mm per pixel respectively. The door marks span several pixels. Keep the existing 860 mm apertures at x +8.33 m and the forward hinges. Fitting C-89’s door about 100 mm aft of the projected centre leaves 116 mm between the hinge station and the end of the inboard bed. The evidence for the entrance ends is stronger than for the precise centres or hinge positions.

## Why the beds moved

Moving the entrances alone left beds across likely connecting doors. Each cabin now has a 1.97 m bed along the passage wall and another across the forward wall. The wardrobe stays between the sidelights. A 1.44 m settee in C-89 leaves 510 mm beside the inboard bed. A longer trial left only 405 mm and blocked the walk. The bed arrangement, wardrobe, desk, washstand, chair and settee positions remain provisional. No photograph of either specific interior was identified.

[The Shipbuilder, June 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes communicating doors in first class. Its illustrations largely show Olympic. The case for these specific openings comes from the plan. The green areas reserve approaches 1.02 m wide and 980 mm deep at three positions.

| Wall | Station, m | Trial x, m | Approach tested |
| --- | ---: | ---: | --- |
| C-85 / C-87 | 136.20 | 9.82 | C-87 only |
| C-87 / C-89 | 139.54 | 10.21 | Both sides |
| C-89 / outer bath | 142.76 | 11.75 | C-89 only |

At study 404 these connections remained uncut. C-85 still has a bed against the first wall. Reserving an approach does not establish who could pass through a connecting door.

## The baths identified for follow-up

Between C-89 and [C-91](https://rmstitanic.app/explore/?start=C91), columns 4742–4630 show two bath labels, two WC corners and a diagonal partition. One door leads from C-89 to the outboard bath. Another leads from C-91 to the inboard bath at about x +9.95 m. At study 404 the model had a WC and bath entered from the passage through X569 and X570. [Study 407](sprint407.md) replaces them with the paired private layout. The shaded part of the diagram shows the plan reading for a later correction.

The projected diagonal runs from station 143.64 m at x +10.22 m to 144.69 m at x +11.85 m. Interior WC access remains uncertain. Reconcile the two small lights at 143.25 and 145.05 m, C-91’s settee, the cabin doors, service routes and room register before closing the passage openings. This pair is distinct from the [inboard baths aft of the steward](sprint400.md).

## Who occupied these rooms?

[Andrew Cunningham’s Senate testimony, questions 12104–12107](https://www.titanicinquiry.org/USInq2/AmInq09Cunningham01.php) places C-85, C-87, C-89, C-91 and C-125 in his section. He recalled the Clarks in C-87, W. T. Stead in C-89, Miss Graham with her mother in C-91 and Shutes in C-125. The [Cave List](https://www.encyclopedia-titanica.org/cave-list.html) places the Clarks in C-89 and Miss Graham with Shutes in C-125. The [allocation discussion](https://www.encyclopedia-titanica.org/cabins.html) weighs the conflicting evidence. Keep the cabin numbers for navigation.

## Verification

Run `node viewer/check-404.mjs` for both swings, four sidelights, four interior approaches and 12 walks between the stair hall passage and cabin entrances. Check 94 covers 34 lights, 144 threshold trials and [146 furniture approaches](spaces/returns94.csv) across the wider group. One more sample column falls in the jamb tolerance band at five heights, leaving 22,963 enclosure rays.

Moving both washstands to interior partitions at 10.77 and 11.10 m to starboard allows full mirror cabinets without covering the hull lights. This raises the [cabin register](spaces/cabins67.csv) from 178 to 180 mirror backs across 220 washstands. This is a model fit decision. The exhibit does not locate those mirrors.
