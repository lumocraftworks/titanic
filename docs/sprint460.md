# Finding room for 44 seamen

[Start facing the seamen’s door](https://rmstitanic.app/explore/?start=ESEAMEN460). The room wraps around the forward port corner of No. 2 hatch. Enter and turn to starboard to reach the long aisle on the port side of the ship. The [six original stacks](https://rmstitanic.app/explore/?start=SEAMEN171) remain against the outer wall.

![The seamen’s quarters beside No. 2 hatch, showing the forward door, original and additional berths and the fitted approach from the starboard stairs](plan-460.svg)

## What changed the count

The [British inquiry’s description of E Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places accommodation for 44 seamen to port, abaft the trimmers. [Ernest Archer, question 10032](https://www.titanicinquiry.org/USInq2/AmInq07Archer01.php), and [Frederick Clench](https://www.titanicinquiry.org/USInq/AmInq07Clench01.php) describe sleeping in bunks. Neither identifies individual positions or establishes the tier arrangement.

In [study 171](sprint171.md) a passage occupied the full length of the room alongside the hatch. The remaining 22.748 m² could not hold 22 pairs of berths. The footprints alone would have required 27.456 m².

The [comparative E Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) shows the seamen’s space reaching the port side of No. 2 hatch. Ahead of the hatch it continues inboard to the centreline. The hatch wall stops at its forward corner. Removing the model’s extra passage and extending the room forward gives **63.61 m² gross** within the new partition axes.

The revised layout can accommodate 44 places in 22 two-tier stacks. Sixteen new stacks supplement the original six. Every stack uses a 1.95 × 0.64 m footprint. The inquiry establishes capacity. The plan does not establish this specific layout, pillow direction or number of tiers. We have no basis for assigning a particular bunk to Archer or Clench.

## Reading the plan

Use the 6,500-pixel comparison rendering, bow right and port above. Take columns 4880–6200. With *u* measured from the left of that crop, the [study 163](sprint163.md) station in metres is 5.205 − (*u* − 492) / 24.35. The aft edge of No. 2 supplies the datum.

| Feature | Comparative drawing | Fitted model |
| --- | --- | --- |
| Aft boundary | Column 492, station 5.205 m | 5.27 m beside the washroom partition |
| Forward edge of hatch | Column 618, about 0.03 m | Casing at 0.115 m, projected opening at 0.1754 m |
| Forward boundary of room | Column 718, about −4.08 m | −4.20 m |
| Possible entrance | Small curved mark near the forward wall, roughly 3 m to port | X824, 2.93 m to port |

The outer wall steps in from 8.68 m to 8.40 m off centre at station −0.78 m. Carrying the wider line all the way forward left only about 14 cm to the hull in the trial. The narrower forward fit leaves about 42 cm at the closest sample. [Study 461](sprint461.md) checks the side lights.

## How to reach it

From the starboard aisle, walk forward past the stairs and turn to port at station −5.19 m. The model now has an opening in the stair lining at X825. Continue across E006 to the forward door. The earlier guessed ladder X319 remains a review item. The [washroom approaches](sprint462.md) are still accessible across the passage aft of the hatch.

The straight route between the entrance and the starboard stair landing is provisional. The drawing shows several smaller spaces and a possible stair in this area. Their purposes, partitions and onward connections still need checking. Keep these questions separate from the documented room capacity.

## Verification and a guide adjustment

* `node viewer/check-171.mjs` checks the two-tier assemblies, board edges and individual feet, plus 8,858 probes of the stepped enclosure, closed door, glazing interruptions and hull margin. The smallest sampled hull margin was 419 mm.
* `node viewer/check-460.mjs` walked from the starboard landing to the pillow end of every stack and back with the door initially shut. All 396 round trips passed at two eye heights, three speeds and 20, 30 or 60 updates per second. The approach also passed 3,300 sightline probes at five heights along the centre and 21 cm to either side.

The original guide followed a line 4.43 m to starboard. Its centre cleared the stair, but a probe 17 cm to the right hit the guard. The revised guide moves inboard to 4.20 m at station 9.55 m and holds that line until the turn toward the seamen’s entrance.
