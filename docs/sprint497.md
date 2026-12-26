# F Deck · What could you see from the passage?

[Stand in the middle port passage](https://rmstitanic.app/explore/?start=FSPUR489). The opening at its end is light 353. Light 381, which used to appear here, now looks into a room farther aft. [Visit the forward room](https://rmstitanic.app/explore/?start=FPORT497) to see how the berth frames limit the view through light 337.

**All 17 hull lights in this stretch have a standing view.** We found seated views at 16. At light 363 on the port side, we could only confirm the standing view. We left the bunks and glass in place. These tests describe the model at two eye heights, without claiming that a traveller could see out from every seat or berth.

![Standing sightlines, room divisions and berth stacks on both sides of the ship](plan-497.svg)

## Why the passage ends changed

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) puts third-class quarters before the baths. The [comparative F plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) shows the passage pattern. Its [publisher](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) describes the limits of the reconstruction. The identity of each room and exact disposition of its furniture remain uncertain.

[Study 493](sprint493.md) compared seven ways to align that drawing. Using the upper bulkhead positions and the [36-inch frame pitch](https://www.encyclopedia-titanica.org/building-of-the-hulls.html), the three passage axes fell within 42 mm of six existing hull lights. We adopted those positions in the [new room layout](sprint496.md). The narrowest lengthwise clearance between a rim and a transverse partition is now about 247 mm. All seventeen recesses can run straight across the lining. In the [previous layout](sprint489.md), six needed angled recesses to clear the partitions.

| Axis aft in model | Passage lights, port then starboard | Former passage lights | Their current model rooms |
| --- | --- | --- | --- |
| 23.548 m | 318, 319 | 337, 338 | R36-261, R36-273 |
| 28.120 m | 353, 354 | 381, 382 | R36-265, R36-277 |
| 32.692 m | 398, 400 | 424, 428 | R36-269, R36-281 |

The lining steps outboard at 27.6628 m. Its inside face moves from 11.433 to 12.303 m off centre. The exterior glass retains its surveyed position. This alignment is a working interpretation. The uncertain hatched compartment beside E remains unfurnished, so the view at 424 will need another check if equipment is identified.

## What the checks establish

The [sightline register](spaces/sightlines497.csv) records the eye positions and aiming offsets. Standing eyes are 1.65 m above the floor and seated eyes 1.15 m. The counts are clear samples on a vertical line at 1 mm intervals. A sample passes only when the ray reaches the intended pane and meets no opaque mesh. A higher count describes more clearance along that line, not the area of the visible opening.

Run `node viewer/check-497.mjs` on the exported geometry. The check compares glazing and room positions, tests 1,258 rays through the recesses in both directions, inspects 612 rim locations and checks berth and washstand parts for intersection with the fittings. It then walks from the alley, uses the cabin leaf when present, closes it before reaching the eye and returns. Across three speeds and three frame rates the 33 views give 297 round trips, 756 door selections and 30,240 checks during door movement.

The twelve new washstand mirrors are recorded as other glass during the window survey. They add no exterior openings. The [earlier register](spaces/sightlines489.csv) remains available for comparison.
