# C-136 and the port route to the pantry stair

Start in the [port pantry passage](https://rmstitanic.app/explore/?start=CPORTPANTRYPASSAGE). Go inboard, open the door and turn forward for the climb to B Deck. For D Deck, walk behind the flight to the starboard side and turn forward to descend. The passage opens directly onto the port alley between [C-136](https://rmstitanic.app/explore/?start=C136) and [C-138](https://rmstitanic.app/explore/?start=C138). The [barber shop](https://rmstitanic.app/explore/?start=CPORTBARBERSHOP) now opens off the After Grand landing.

![C Deck port alley, the branch to the working stair and the opposed C-136 and C-134 cabin layouts](plan-391.svg)

## Why the old station disappeared

On the [court plan, exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) in [NARA 5722336](https://catalog.archives.gov/id/5722336), follow the port row from C-126 aft to the barber shop. On the 13,249 × 11,481 image inspect columns 5130–6820 and rows 9350–9540. Bow right, port above. Count six rooms, a slim passage, then two more rooms. The alley lining stops at the passage. The door arc is at the pantry end. The eight cabins each carry a 3.

The [comparative shelter deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) repeats the passage and the barber’s aft door. The [publisher describes the limitations](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) of shared Olympic and Titanic drawings. These plans may have a common source.

[Bedroom steward Henry Etches, US Senate day 9](https://www.titanicinquiry.org/USInq/AmInq09Etches01.php), describes descending from B to C with Thomas Andrews by the pantry stair and continuing along C. See his account of their last meeting. His testimony supports a working connection. The drawing supplies the side and the door arrangement. Compare [the starboard pantry exit](sprint390.md) and [the revised saloon approach](sprint394.md).

## Registration

The [bath control](sprint28.md) puts C-136 at stations 114.25–117.44 m. Holding the stair instead gives 113.79–116.99 m. In both cases C-136 occupies most of the old furnished station at 115.00–117.36 m. Retain its identifier C282 for the narrow passage, remove the desk, chair and press, and move X608 to the inner end. X1743 records the open alley mouth.

Hold column 6573 at the end of the crossing, 98.36 m. Tie column 5838 to the working stair, 115.8344 m, and column 5299 to the after hall, 129.00 m. Interpolate between those three controls at 23.775 and 24.426 mm per pixel. The walls span several pixels. Stations below are input values for the model. The original image cannot establish centimetre accuracy.

| Room | Fore to aft columns | Fitted stations, m | Door centre, m | Hinge reading |
| --- | --- | --- | ---: | --- |
| C-126 | 6573–6442 | 98.36–101.47 | 99.24 | aft |
| C-128 | 6442–6310 | 101.47–104.61 | 103.88 | forward |
| C-130 | 6310–6177 | 104.61–107.77 | 105.37 | aft |
| C-132 | 6177–6048 | 107.77–110.84 | 109.96 | forward |
| C-134 | 6048–5921 | 110.84–113.86 | 111.51 | aft |
| C-136 | 5921–5791 | 113.86–116.98 | 116.25 | forward |
| Pantry passage | 5791–5752 | 116.98–117.94 | 117.46 | forward, provisional |
| C-138 | 5752–5619 | 117.94–121.18 | 120.26 | forward |
| C-140 | 5619–5489 | 121.18–124.36 | 122.06 | aft |
| Barber | 5489–5299 | 124.36–129.00 | 129.00 | inboard, provisional |

The passenger alley lining remains at x −7.03 m. The 0.96 m passage is measured between partition centres. The 0.76 m opening at x −2.80 m and the 0.86 m cabin and barber openings are fitted widths. Extend the C return to station 118.05 m so its aft wall clears the pantry door. The corresponding engine trunk limit is approximate. On the shared barber and hall wall use one opening at x −4.26 m. The old C282 alley doorway now falls within the C-136 opening.

## Furniture and walking checks

The original fitting routine placed the newly widened C-128, C-132 and C-136 second beds across their basins. C-126’s chair intersected the door sweep. Reflect the furniture arrangement with the entrances and move the chair away from the swing. All eight rooms fit two 1.97 m lower beds and an upper over the longitudinal bed. The three places are marked. The bed orientations, upper mechanism and individual fixtures remain inferred. See the [cabin readings](spaces/cabins28.csv) and [walks to the furniture](spaces/returns106.csv).

After export, run `node viewer/check-391.mjs` for registration, berths, closed leaves, 18 walks and 27 static probes. Run `node viewer/check-106.mjs` for the larger 22-room group. All 111 fixture approaches and 138 threshold trials pass. Moving the jambs puts seven additional grid samples inside the excluded trim bands at five heights, changing the enclosure count from 24,597 to 24,562 rays. Check 44 covers the passage graph after the route survey.
