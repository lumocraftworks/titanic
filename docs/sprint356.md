# Study 356 · First-class cross passage aft of the second casing

Open [the C Deck comparison](https://rmstitanic.app/research/c-deck-323/) and choose **Cross passage · aft of casing**. Walk across from port to starboard. Try **Ladies’ lavatory · five stalls**, **Central bath · passage side** and the cabin jumps for C-105, C-107 and C-114. This is a separate layout to compare with the ship.

## Read the two plans together

Use [Titanic inquiry exhibit 14b, NARA 5722336](https://catalog.archives.gov/id/5722336), [page 2 at 13,249 × 11,481](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), and the [White Star first-class passenger plan, Love Collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/). The two photographs of the White Star plan are views of one print. Coordinates in the table give the top left corner in pixels followed by width and height. The bow points right.

| Area | Exhibit 14b | Passenger plan |
| --- | --- | --- |
| Cross passage, ladies’ lavatory and station | (6480,9286) 780 × 796 and (6910,9408) 483 × 528 | C, D and E photo at 6000 × 4000, (853,0) 481 × 544 |
| Three baths, C-107 and C-114 | Same crops | Same photo, (618,1) 391 × 635 for the baths and C-107. Use the 5085 × 3934 photo at (2576,1844) 352 × 300 for C-114 |
| Port C-68 and C-70 | (6537,9090) 675 × 250 | 5085 × 3934 photo, (2483,1735) 299 × 183 |
| Starboard C-61 and C-63 | (6540,9983) 679 × 263 | C, D and E photo, (660,593) 390 × 254 |

- Both plans show five WC compartments beside the casing. Count the five bowls on the passenger print. Keep the four existing IDs and add T19 for the stall nearest the bath. The print supports the two washbasins. The separate mark toward starboard is tested as a third basin. The exact fixture type and cubicle door swings need confirmation.
- The exhibit marks a steward space opposite C-114. The passenger print reads stewardess. Both put the opening on the transverse passage. Move X594 there, leaving the alley wall continuous. Keep the short branch to the adjacent bath at X621 and test a linen store facing the passage at T20. Station furniture, shelves and the store entrance are provisional.
- On the after side, the exhibit repeats BATH three times. The fine centreline cuts through the middle compartment. The passenger print shows three tubs and openings on the transverse passage. Try X620 and X635 from the passage instead of the two direct private connections in the main register. T22 tests the middle bath. This does not determine who could use the baths or whether staff kept them locked.
- C-105, C-107 and C-114 each bear a 2 in the exhibit and beds 1 and 3 on the passenger print. Use two fore-and-aft lower beds with no optional upper. The washstands face each other across the passage in C-105 and C-107. C-114 also has its washstand forward. Place the dressing tables opposite. Loose seats, cupboard profiles and precise clearances are estimates.
- In the outer rows, fit the two wardrobes, separate WC, tub and stepped lobby between each pair of bedrooms. Keep the two small lights per side with the sanitary spaces. The model centres at 82.95 m fall in the WCs and the ones at 83.85 m port and 83.90 m starboard fall in the bathrooms. Put the C-70 and C-63 entrances near the forward end and the beds against the after partition. The indicated further connections to C-72 and C-65 lie on the study cut and remain unresolved.

## Dimensions and fit

Use the [earlier C Deck controls](sprint336.md). Distances increase aft in metres, measured from the same forward origin as the main model. Keep the [352](sprint352.md) cabin bank ending at 81.65 m and the outboard bedroom ends at 82.50 m. Preserve the alley between 7.03 and 8.33 m off centre. The sanitary block ends at 85.05 m, between the two smaller lights and the first larger one. The after cut is 88.45 m.

An initial fit retained the 84.82 m passage face but forced the alley beds of C-107 and C-114 over 0.8 m inboard. The print puts them against the alley. Move the passage 270 mm forward in the trial. The two 2.90 m bays flank a 1 m crossing between 84.55 and 85.55 m. Test 710 mm structural openings with 658 mm leaves in all three short cabins, keeping the 1.97 × 0.84 m bed frames. The narrower doors match the tested WC opening width. This is a clearance solution. The actual cabin widths, leaf sizes, hinge hands and station offsets need a dimensioned drawing. The 520 mm visitor can turn through these openings in both directions.

## Before transferring the fit

Run the [comparison checks](sprint323.md#reproduce) and `node viewer/register344.mjs`. Inspect `output/c-deck-323/register344.json` for each old and proposed centre and its neighbours.

- There are 159 matched IDs and 27 trial openings. Of the matched centres, 158 move more than 1 mm and 89 move at least a metre. X595 and X642 are open alley junctions. Leave the main X1140 route in place until the branch, fittings and adjoining walls move together.
- Of 79 existing cabin starts, 40 fall in a different space and 44 would be obstructed. These sets overlap. The report includes a tested replacement for every cabin. Of 432 existing fitting centres, 156 fall outside their named rooms on the trial. A wall-only transfer would strand visitors and furnishings.
- The remaining eight register points are three flight references, three lift references and two former gangway estimates. The six standing points checked beside the stair and gates are inspection positions only. The trial does not test interdeck movement. Keep X980 and X1014 as review points per [348](sprint348.md).

## Checks on the reopened model

With doors open, the 50 mm flood reached all 176 intended areas. Nine unresolved locker ends remain excluded. All 138 lower beds came within 350 mm of a reached position and all 525 fitting groups within 750 mm. The trial retains 42 usual and 17 optional upper berths. There were 32 fitted wall contacts and no intersections between separate fitting groups. At both 1.15 and 1.65 m, all 81 lights had a sightline with the low locker fronts. The high fronts still hide nine at fixed stations.

The 186 thresholds passed 1,116 short walks and 1,674 floor and ceiling checks. The longer paths included 6,368 samples. The 157 leaves passed 46 poses each and 207,368 combinations across 98 nearby pairs. These are discrete samples. They cannot rule out every contact between poses.

Blender shares 24 panel meshes across the 157 moving doors. The triangle budget counts every instance. Splitting the deck and ceiling at sheer stations and retaining transverse camber chords up to 550 mm brought the largest sampled error at decoded vertices and edge midpoints to 0.0298 mm. This measures agreement with the model surface only. The comparison uses 46.35 MiB decoded, 4.78 MiB gzip and 1,014,166 triangles. It approaches the existing 52 MiB, 10 MiB and 1,050,000 triangle limits. Further expansion needs a new comparison section or another reduction.
