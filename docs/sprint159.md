# Study 159 · F Deck outboard accommodation near O

The earlier labels placed four sanitary compartments at the after end of the F Deck cabin alleys. On the [comparative F sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) the outboard strips contain numbered accommodation. The lavatory and bath labels sit closer to the centreline. Relabel R36-029, 030, 071 and 072 **Aft outboard accommodation** and reserve the inboard question for further registration.

The [British inquiry description of accommodation](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives 64 second-class staterooms across three compartments after the engineering quarters. [Study 93](sprint93.md) already accounts for that total. The present trial does not add rooms to the count. The earlier 24, 24 and 16 split may need revision. A comparative room polygon can overlap more than one of our model bays.

## Reproduce the reading

Render the complete F sheet 13,000 pixels wide, bow right, port above. Inspect x 1640–2230 and y 122–1242. Coordinates below refer to the complete rendering. The broad view at 6,500 pixels wide, x 555–1655, shows the intervening stair, hatch and bulkheads.

Use [the project stations](sprint36.md) at N and O. N near column 2550 corresponds to station 177.6244 m and O near 1758 to 194.0836 m. That gives about 48.1 pixels per metre. Subtract the distance right of 1758 divided by this scale from 194.0836. The approximate centreline lies near row 746. The transverse bounds below assume the same scale in both directions. They are readings of the comparative print, with a several-pixel uncertainty before differences between ships.

| Feature | Approximate location | Treatment |
| --- | --- | --- |
| Numbered spaces above and below the centreline | Columns 1760–2048, stations 188.1–194.0 m, beyond about 4.3 m from centre | One provisional stack in each of four existing bays |
| Possible transverse branch | Columns 1900–1940, stations 190.3–191.1 m | Keep the frames clear. The existing partition and entrance positions still require review |
| Lavatory and small compartments abaft the hatch | Roughly stations 190.3–194.0 m within about 2.2 m of centre | No door, pipe or fixture inferred |
| Bath label to starboard | Roughly stations 191.1–194.0 m, offsets about 2.1–4.1 m | Intersects the present starboard alley. Resolve the alley position before introducing a wall or access |

The bath and lavatory marks cannot support four identical rooms at the existing outboard door positions. No route through the hatch or across O has been introduced.

## Trial fit and inspection

At offsets ±7.91 m, a single 1.95 × 0.64 m frame in each bay runs fore and aft. Centres at stations 189.17 and 192.85 m put the pillows at the ends away from the possible transverse branch. The sideboards face the alley. The [study 59](sprint59.md) two-tier frame and [study 104](sprint104.md) fittings are placeholders for clearance only. Their construction, directions, tier counts and the absence of individual washstands remain unresolved. The printed numbers do not assign occupants to these bays.

Inspect level l, x −5.55 m, station 189.53 m, yaw −1.42 and pitch −0.38. Run `node viewer/check-159.mjs` for the four working doors, landing approaches, mattresses, pillows, grips, feet, board edges and clearances.

The rebuilt stern export passed all eight tier and 16 foot checks. At 1×, 3× and 6× the walker completed 12 round trips from the landing at station 181.72 m via the two alleys, standing clear of the door swing and walking from head to foot. The shared bank test passed 7,236 probes across the four bays with 544 mm minimum sampled hull margin. That measurement concerns the current model envelope only.

[Outboard berth trial in R36-029](views/review161/161-BAY159.jpg)
