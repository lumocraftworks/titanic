# Study 245 · D and E Deck lining and side lights

## What the drawings establish

Use [Read’s starboard profile](https://titanic-cad-plans.website/titanic-plans/) and the [port profile on page 2](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) with the [station transcription](skin.md). These are contemporary reconstructions of a historical ship. Keep the two sides distinct. The profiles constrain the marks on the shell. They do not establish the lining depth or prove every symbol had clear glass.

Compare the starboard accommodation strip on the [E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) with the [inquiry’s E Deck description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) and [1911 account of second-class rooms](https://www.encyclopedia-titanica.org/passenger-accommodation.html). The room group and class of accommodation have stronger support than the divisions and individual furniture assignments in [study 142](sprint142.md). Keep [Project 401](https://titanichg.com/project-401) for visual comparison of interior surrounds. No dimensions were taken from its renders.

## Decisions at 158 conflicts

* 126 marks had consistent backing faces and no obstruction across the proposed throat. Sample the centre and offsets in a five by five grid on the earlier export. Trace inboard from 0.10 m outside the shell to 1.40 m inside. The [lining runs](../exterior/ports245.py) record model offsets from the centreline. The [station list](../exterior/ports245.json) restricts cutting to accepted marks on those runs.
* At 11 starboard E Deck marks, a trial washstand or mirror backing intercepted the light. Slide each inferred stand between the same two bunk stacks in R36-144–146, 148, 152–156 and 158–159. Keep the cabinets at least 560 mm from the nearest light, centre to centre. For example, look outboard at station 92.95 m in R36-144. The washstand now sits at 93.54 m. There is no known room-by-room plumbing schedule in these references.
* At port E 122.20 m and port D 144.10 m retain the profile centres and outside diameters. Reduce the construction radii behind the glass to 128 and 174 mm respectively so the retaining lips stop short of the adjacent partitions. These radii are model clearances.
* Leave 19 junctions closed where the lining stops, steps or meets a partition too close to the centre of the light. Revisit [register](spaces/ports237.csv) IDs 296, 343, 436, 473, 540, 543, 696, 1177, 1186, 1218, 1220, 1222, 1228, 1346, 1388, 1399, 1462, 1571 and 1645 against better partition plans before moving any wall.

## Verification

Run `node viewer/check-245.mjs` on the Blender export. Check both sides of each retaining lip and trace nine rays in both directions across the glass and lining for 66 D and 73 E Deck openings. A clear throat does not guarantee a clear view over a bunk from every point in a room. Run `viewer/check-138.mjs`, `viewer/check-142.mjs` and `viewer/check-146.mjs` with Node to test the affected room approaches, furniture and returns.

The export passed 2,502 aperture rays, including 18 extended into R36-144 to a walkable review point at x = 12.10 m, station 92.95 m facing starboard. All 51 return walks across 17 furnished E Deck rooms passed at 1×, 3× and 6×. The broader `viewer/check-63.mjs` suite passed 135 door sweeps.
