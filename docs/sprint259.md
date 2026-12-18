# Study 259 · E Deck lights at the ends of rooms

## Reading the plate

Read the [two elevations](https://titanic-cad-plans.website/titanic-plans/) separately, using the [profile registration](skin.md). Compare the nominal centres against the [E Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf), bow right and port above. The [1912 inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the working passage on port and reports four first-class, eight interchangeable and nineteen second-class rooms off the starboard passage. The [1911 account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) supports the use of tandem rooms for daylight. Neither establishes a one-to-one match to a numbered model bay or resolves the staggered returns visible on the plate. [Project 401](https://titanichg.com/project-401) is a comparison for surrounds and fittings. No offsets rely on its renderings.

Render the comparison at 13,000 pixels wide. Use [study 151](sprint151.md) to place K at 5230 and L at 4206. Station in metres aft is 120.0172 + (5230 − column) × 21.0312 ÷ 1024. Inspect rows 1200–1600 for the outboard starboard divisions, and rows 40–630 to port. The print has broad lines and the scaled reproduction adds no new precision. Even five columns here represent about 103 mm. Error increases when extrapolating far forward of K. Use the row positions and room labels as evidence leads only.

## Six fitting trials

The [schedule](../exterior/ports259.json) retains the outer glass, station and nominal diameter. Offset is positive aft, from the outer centre to the lining. Radius is the construction cut at the lining. The retaining lip extends to 1.14 times that radius. The fittings use the angled clipping and clearance checks from [study 256](sprint256.md). The selected values are model controls, not historical dimensions.

| Register and side | Station, m | Plate column | Radius, mm | Mouth offset, mm |
| --- | ---: | ---: | ---: | ---: |
| 1177 starboard | 103.00 | 6059 | 120 | 0 |
| 1186 port | 103.90 | 6015 | 109 | −70 |
| 296 starboard | 21.70 | 10017 | 102 | +84 |
| 436 starboard | 36.35 | 9304 | 115 | −66 |
| 696 starboard | 63.75 | 7970 | 115 | +66 |
| 1399 starboard | 126.75 | 4902 | 130 | 0 |

**At 103 m.** The former R36-146/147 divider left only 11 mm to the centre. The compartment beside a short return has a dark vertical near column 6083, around 102.50 m. Fit the trial wall farther forward, from 102.952 to 102.80 m, preserving X851 and both existing door centres. This clears the lip while retaining the arrangement of [study 146](sprint146.md). The plate still suggests a more complex return. Keep the washstands at 100.59 and 104.948. The two adjoining bunk stacks and the settee and locker follow their supporting partition.

**Opposite the passenger bays.** At 103.90 m two transverse walls stand at 104 and 104.08 m. Fit an oblique sleeve forward of the first face, keeping the doors at 101.77 and 106.06. The adjacent sanitary and crew subdivisions do not substantiate the model's third saloon waiter and restaurant staff assignments. The waiter group on the comparison ends around 87 m in [study 155](sprint155.md). Do not repeat its berth pattern into this space.

**Forward.** At 21.70, 36.35 and 63.75 m angle the inner sleeves away from the existing walls at 21.62, 36.46 and 63.64 m. Keep the approaches and furnishing positions. The largest shift is in the third-class room. Berth ironwork may limit the view from farther inside. The plate shows offset walls and cross passages. Their exact mapping to [study 150](sprint150.md) remains uncertain.

**Beside the casing.** At 126.75 the printed step near column 4925 places a division forward of the mark. The former R36-152/153 boundary at 126.8125 put a transverse face only about 26 mm aft of it. Fit a straight wall at 126.55 m, still about 0.27 m aft of the printed step. Retain the original branch of the passage, both doors, the detour at 123.21 and the washstands at 124.39 and 129.16. Fit bunks and seats to the revised boundary. This remains a hypothesis about the lining and furniture.

## Two remaining E Deck conflicts

* **1388 port, 125.85 m.** Column 4946 almost coincides with the comparative forward edge of the engineers’ mess at 4944. The nearest wall face in the model's storekeeper division is 28 mm forward of the light. Resolve the 3.07 m mess overlap with R36-110 in study 151 before moving this division.
* **1571 port, 146.85 m.** The outer lining stops at 146.71 and resumes at 146.88 beside the turn of Scotland Road. The next transverse wall crosses the exterior centre. Column 3924 falls among several small service divisions. Resolve the dogleg, access and stepped lining together. Preserve both working doors and the return toward 150.21.

## Inspection and checks

Start at [the port crew side light](https://rmstitanic.app/explore/?start=PORT259). A standing eye at x −12.063 and station 103.664 looks aft of the transverse axis, following the 70 mm splay to the pane. In the opposite bank at x 9.463 and station 103.735, look to starboard and slightly forward. The longer view across the furniture is clearer than a position against the bunk.

Run `python3 plan/rooms36.py` after export. The schedule keeps the four door stations at 100.956, 104.948, 124.72125 and 128.90375 m. The representative X851 now uses its actual leaf independently of the room midpoint. Run `node viewer/check-259.mjs` to verify the straight transverse centre and 24 points around each sleeve in both directions. All 300 rays, 144 lip samples, six standing eye rays and four door and washstand pairs passed. The minimum sampled lip clearance to the return was approximately 8 mm. Additional checks 142 and 146 covered 42 room returns, 145 covered 72 transfers and 36 exercised 2,394 bidirectional traversals at three speeds. A clear standing view does not establish access from every position in the room.
