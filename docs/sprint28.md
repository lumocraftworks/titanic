# Sprint 28 · C Deck accommodation

## Registration and evidence

[US National Archives 5722336](https://catalog.archives.gov/id/5722336), [exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) is the numbered arrangement used here. On the 13249 × 11481 scan inspect the strip from row 9080 to 10250. Forward is right, port above. Read columns 7530–9900 for the fore branches and Grand, 5640–7410 for the two outer rows, bathrooms, linen and inner cabins, and 3120–5940 for the staff saloon, barber, after stair, doctors and surgery. This is a working fit of a plan whose revision and final outfitting remain uncertain. The historical source is the scan, not the generated CSV.

Following [study 27](sprint27.md), register the bath pair at column 6621 to s 97.025 m. Using 0.0246 m/px locally, centres at 7097, 6837 and 6587 give 85.32, 91.71 and 97.86 m. This adds the forward crossing and moves the former 88.4 and 95.5 m crossings. The transverse opening at the medical group around column 4350 requires a separate fit. Its 153.18 m centre is provisional. Retain the existing hall, stair and casing controls rather than applying one longitudinal stretch to the full scan. A yard frame overlay is still needed to settle absolute stationing.

[Profile controls](skin.md) constrain exterior openings. Port and starboard have separate marks and the same number of through cuts in this interval. The 131 large lights follow [The Shipbuilder](https://www.encyclopedia-titanica.org/passenger-accommodation.html). Small symbols are interpreted as round lights at 78% clear diameter. Lining offsets step at 34.25 and 59.75 m. The bands, 0.86 m internal openings and rectangular approximations to bevelled partitions are modelling choices. [Updated window audit](spaces/windows28.csv) supersedes study 27. The 306 miscellaneous components still require individual source checks.

## Arrangement

[Accommodation schedule](../exterior/accommodation.py) supplies walls, floor, ceiling, collision, aperture ownership and the [space register](spaces/spaces.csv). The four fitted suite rooms retain their detailed schedule. The forward C-19 reading is inferred from the sequence beside C-17. C-13 is omitted. Odd numbers stop at C-127 on the reading used here. Label C-55 and C-62 as sitting rooms. The private dressing arrangements, bath partitions, C-64 and C-57 frontage, office boundaries, after stair flank doors, sanitary compartments, steward and machinery interfaces require better drawings. Several closets, fan trunks and WCs remain grouped. Open doors indicate inspection access and imply no passenger privilege. The service stair remains separate.

The new reservations begin at C086. C085 is the added crossing. Retired generic reservations have gaps in the numbering. Access IDs have changed with the new doors. Use the current room name and threshold coordinates when comparing older studies.

## Reproduction

Rebuild the outfit, then run Blender on plan/blender.py and run python3 plan/check.py, python3 plan/audit.py and npm run build. Run node viewer/check-28.mjs for threshold traversal at three speeds and GLB probes from both linings. Run node viewer/window-audit.mjs to compare the exported geometry to the audit. The checks cannot establish the historical authenticity of the fittings.

## Rooms and fittings

Use the viewer search to enter **C69**, **C-44**, **C56**, **C7** or **C148**. The [numbered register](spaces/cabins28.csv) links 137 room labels to reservations, thresholds, glazing and furniture. It includes 133 new starts and the four earlier cabin views. The entrance at C74 is in the alley.

| Room | Standing | Seated |
| --- | --- | --- |
| C-69, paired lights | [View](views/review28/C69-standing.png) | [View](views/review28/C69-seated.png) |
| C-44, single beside the stair | [View](views/review28/C44-standing.png) | [View](views/review28/C44-seated.png) |
| C-56, optional upper | [View](views/review28/C56-standing.png) | [View](views/review28/C56-seated.png) |
| C-7, forward transverse room | [View](views/review28/C7-standing.png) | [View](views/review28/C7-seated.png) |
| C-148, inside cabin | [View](views/review28/C148-standing.png) | [View](views/review28/C148-seated.png) |

### The capacity conflict

| Reading | Single | Double | Triple | Sitting rooms | Rooms | Regular places |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [The Shipbuilder, 1911, room totals](https://www.encyclopedia-titanica.org/passenger-accommodation.html) | 15 | 62 | 57 | 2 | 136 | 310 |
| Exhibit 14b fit with inferred entries | 17 | 58 | 60 | 2 | 137 | 313 |

The journal describes the sister ships together and uses Olympic photographs. The fitted total is conditional on the readings in [fit28.py](../exterior/fit28.py), including indistinct numerals, the mixed fore groups, and the single-berth symbols at C-124 and C-142. It is neither a sailing passenger count nor an inventory of deployed beds. Retain the discrepancy until a dated yard accommodation return or clearer revision settles it.

The [deck-plan key](https://www.encyclopedia-titanica.org/deck-plan-key.html) lists optional upper berth provision in 28 C rooms. The model shows these folded with trial brackets and handles. The key establishes the option. It does not tell us which berths were installed on departure. The 747 new furniture footprints use the period types in [study 26](sprint26.md), with clearance-based orientation. A sofa may stand in for a convertible berth. Some triple arrangements remain unresolved. Compact rooms have different combinations of washstands, presses and seats. Individual dimensions, placements, swinging leaves, sanitary plumbing, room-specific panelling and full berth mechanisms remain open.

The [glazing audit](spaces/windows28.csv) assigns the 306 remaining components to comparative studies and review families. Study names correspond to Markdown files under docs. Each is a lead for research. No individual as-built grade was awarded from a family resemblance.

## Verification

Run python3 plan/cabins.py to regenerate the numbered register. Run node viewer/reach-28.mjs for four-neighbour reachability from the port alley on a 100 mm grid. All 133 new starts, 259 new thresholds and 12 suite thresholds were reached. The pre-existing route suite also traversed both Grand Staircases. Run node viewer/check-routes.mjs --survey followed by node viewer/survey-18.mjs --cabins for both eye heights in four directions. On the final export the 1,572 directed routes passed and the 998 C accommodation stations had zero depth flags. This detects nearby obstructions and empty views. It does not grade historical finish. Run node viewer/review-28.mjs with the local preview running for the browser views.
