# Study 299 · Forward D passage to the racquets stair

Start at **D Deck · Forward port alley**. Go forward from the Grand entrance, turn right at the cross passage between the forward baths and the gentlemen’s lavatory, then turn left for the racquets stair. A right turn at the starboard side leads back to the Grand. The shortcut **D Deck · Cross passage to racquets** faces the starboard alley.

## Evidence and fit

Use the [Vincent M. Love collection, L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), White Star Line first-class print, c. 1912. In [photo 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg) the bow points right and port is above the centreline. Follow the [study 291 registration](sprint291.md) and the records named alley-P, alley-S, cross, gents and bath-F1 through bath-F4 in the [control table](spaces/d291.csv).

| Passage | Printed control | Fitted lining centres | Nominal clear width |
| --- | --- | --- | --- |
| D007 port | rows 1608–1682 | x −6.74 to −5.51 m | 1.15 m |
| D008 starboard | rows 2344–2420 | x +5.42 to +6.68 m | 1.18 m |
| D084 transverse | columns 2894–2954 | station 25.88 to 26.88 m | 0.92 m |

The independent port and starboard fits give midpoints 26.33 and 26.43 m aft of the forecastle break. The fitted 26.38 m midpoint is a compromise. Residuals in the larger light registration reach half a metre. The 80 mm linings, projecting handrails, trim, opening heights and actual clear widths remain provisional. The arrows in the viewer describe possible movement within the reconstruction. Historical passenger access restrictions remain a separate question.

Keep the entrance plane at 48 m. Moving it to the print fit around 48.9 m risks cutting through the interior mouths of lights 540 and 543. X1226 on port and X699 on starboard now follow the fitted alley centres. X1595 and X1596 open into the cross passage. The forward stops near 19.44 m reserve space for the D-1 to D-8 bank, using the forward edge of the next projected branch at the shell lights around 19.85–19.90 m. The outboard branches and cabin doors have yet to be built. X813, X814, X1056 and X1086 stay blocked. X1086 falls beside the forward cabin bank after trimming the port alley. No access to an uptake or fan room is established there. D009, D010, D011 and D065 are still broad reservations. The centre block ahead of the new passage includes printed baths and inboard cabins.

## A single floor over E Deck

The [British inquiry report, D Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the gradual change in C–D spacing from 9 ft forward to 10 ft 6 in amidships. At stations 15.24 and 48 m the existing E passage profile plus 2.7432 m gives exactly these endpoints. We use that spacing over the passage, with common sheer and camber applied once. The taper limits and linear interpolation follow the model and could change with a dimensioned sheer drawing. Where E already has a 120 mm overhead its upper surface is the D floor. New slabs fill the uncovered spans. The separate CourtE landing retains its existing height.

At station 19.92 the D landing rises about 392 mm above the former surface. Over the existing 3.27 m run the 3.135 m rise needs 16 model risers at the project's 207 mm limit. The treads, nosings, side members and viewer follow the same upper landing. The step count is a modelling decision. [Wheat’s evidence on the court stairs](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat02.php) and [study 33](sprint33.md) support access via starboard. The symbol beside D-41 in the Love print lies farther aft, roughly 23–26 m. Retain the present 16.65–19.92 m footprint and X700 pending a joint reconciliation with the comparative [D](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) and [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) plates. Do not treat the symbol alone as proof of where the entire flight landed.

## Verification

After export, regenerate the atlas, route survey and walking graph. Run `node viewer/check-291.mjs` for both measured floor approaches and the original 720 light rays. Run `node viewer/check-299.mjs` for five openings, 388 floor sections including the underside and overhead, 16 treads and their nosings, 24 directed walks at 1×, 3× and 6× and the graph connection from both sides of the Grand. The full route survey also checks floor support and the 420 mm body envelope.

## Integrated checks

The exported model passed 24 directed walks, five opening checks and 16 tread and nosing checks. Across 388 slab sections the largest elevation discrepancy was 0.73 mm. The new D007 and D084 samples join the main route group. They confirm the passages only. The forward port view shows fine bright lines at some lining joints. Test removal of the internal end faces on the next export.
