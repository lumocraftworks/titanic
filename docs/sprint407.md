# Two private baths between C-89 and C-91

The two doors formerly on the starboard passage are gone. From [C-89](https://rmstitanic.app/explore/?start=C89), pass the end of the settee and enter the outboard bath through the aft wall. From [C-91](https://rmstitanic.app/explore/?start=C91), go forward into the inboard bath. A diagonal partition separates the two routes.

![C Deck with the passage above, starboard shell below, bath entrances from adjacent cabins, diagonal partition and inferred WC door swings](plan-407.svg)

## Reading the plan

On [exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [NARA 5722336](https://catalog.archives.gov/id/5722336), inspect columns 4610–4765, rows 9986–10199 of the 13,249 × 11,481 scan. The bow points right in the source and left in the drawing above. Each bath has a label and a swing drawn through the adjacent cabin wall. The wall beside the passage is continuous. The two WC labels occupy opposite corners.

Compare the similar arrangements between C-83 and C-85 and on the port side between C-96 and C-98. The [Swiss shelter deck drawing](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) also shows the diagonal. The [publisher’s notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) caution that related plans may predate changes. [The Shipbuilder, June 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes rooms with a private bath and lavatory on B and C Decks. Its Olympic comparisons support the arrangement in general. They do not establish fixture positions in either room. [Study 404](sprint404.md) explains why passenger assignments remain disputed.

## Setting out the partition

Map columns 4742–4630 to stations 142.76–145.50 m and rows 9986–10199 to x +8.33–13.57 m. Both local scales are about 24.5 mm per pixel. The end of the first WC lies near column 4706, row 10063. The second corner lies near 4663, 10129. Join them with a straight, 100 mm thick partition from station 143.64 m at x +10.22 m to 144.69 m at x +11.85 m. The station limits and thickness are adjustable model settings. The atlas uses the full cross sections to draw the diagonal and the rectangular ends for sampling.

| Space | Entry from | Opening | Station, m | x, m | Width, m | Evidence |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [C256 · Outboard bath](https://rmstitanic.app/explore/?start=CSTARBOARDBATH89) | C-89 | X570 | 142.76 | 11.75 | 0.86 | Cabin swing drawn |
| [C255 · Outboard WC](https://rmstitanic.app/explore/?start=CSTARBOARDWC89) | Outboard bath | X569 | 144.69 | 12.42 | 0.66 | Door inferred |
| [C373 · Inboard bath](https://rmstitanic.app/explore/?start=CSTARBOARDBATH91) | C-91 | X1745 | 145.50 | 9.95 | 0.86 | Cabin swing drawn |
| [C374 · Inboard WC](https://rmstitanic.app/explore/?start=CSTARBOARDWC91) | Inboard bath | X1746 | 143.64 | 9.65 | 0.66 | Door inferred |

The two existing sidelights remain glazed. The light at 143.25 m now serves the outboard bath and the one at 145.05 m serves its WC. Each bath has a 1.55 × 0.73 m tub. The [C-91 settee](spaces/returns94.csv) moved 580 mm outboard to free the forward doorway.

## What the drawing leaves open

The WC labels are clear, but the inner door marks are not legible. We placed each door in the long wall shared with the adjacent bath. The short ends measure about 810 and 880 mm. The proposed 660 mm opening and current trim require 1.00 m. The doors swing into the baths so someone standing in a WC can shut the door.

The first trial left too little space to turn inside either WC. Moving the outer door 50 mm toward the hull and the inner door 50 mm toward the passage gives room to step 300 mm sideways and back after crossing each threshold. The test supports usability. The WC pairings, hands, trim and fixture positions remain inferred.

## Verification

Run `node viewer/check-407.mjs` to check both private routes at 1×, 3× and 6×, eight door operating positions, the two WC returns and light ownership. It also casts 54 rays across the exported diagonal and six at the former alley openings. Checks 28 and 70 cover the cabin lights, thresholds and doors. Check 94 tests the private bath openings from C-89 and C-91 alongside the connecting cabin door in [study 410](sprint410.md).
