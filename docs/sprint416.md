# 416 · Seven bedsteads and three upper positions on E Deck

**Historical layout.** [Study 428](sprint428.md) replaced this fit after the [twenty-light comparison](sprint424.md). The diagram preserves the earlier study. Viewer links lead to the rebuilt cabins.

[Enter the starboard branch](https://rmstitanic.app/explore/?start=EBRANCH413). The forward pair of cabins have two positions each. The after pair have three each. The drawing records sleeping arrangements offered for sale. It does not identify who sailed in the rooms.

![Seven longitudinal frames, three folded uppers and the four door swings](plan-416.svg)

## How to read the numbers

On the [White Star plan, Love collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), open [photograph 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) at 6000 × 4000. Crop 370 × 295 pixels from (3420, 3204), with bow right and starboard below. The caption in the 1750 × 170 strip from (1540, 3550) describes rooms marked 1, 2, 3 as two bedsteads and a Pullman upper at 2. The E Deck key is at (3960, 3410), 1690 × 460.

| Room | Marks on the plan | Model interpretation |
| --- | --- | --- |
| [E-1](https://rmstitanic.app/explore/?start=EBED416A) | 1 and 2 in one footprint along the alley | One lower, one upper. The folded mechanism is inferred by analogy. |
| [E-2](https://rmstitanic.app/explore/?start=EBED416B) | 1 on the divider, 3 at the shell | Two separate lower frames. No visible 2. |
| [E-3](https://rmstitanic.app/explore/?start=EBED416C) | 1 and 2 by the alley, 3 near the entrance | Upper over the inboard frame, outer bed farther forward. |
| [E-4](https://rmstitanic.app/explore/?start=EBED416D) | 1 and 2 on the straight divider, 3 aft against the shell | Upper clear of the light, outer bed farther aft. |

[The Shipbuilder, figures 109–111](https://www.encyclopedia-titanica.org/passenger-accommodation.html) illustrates a comparable arrangement on Olympic’s C Deck. [Olympic sale catalogue, lot 276](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=12) records a 2 ft 6 in (762 mm) bedstead in 1935. Neither establishes Titanic’s frame dimensions here. We retain the 1,974 × 741 mm envelope from [study 332](sprint332.md) and [study 357](sprint357.md). Pillow ends, posts, slats, folded fronts and pulls are comparative details. Further work must resolve W, D.T., washstands and possible communication between E-3 and E-5 across the present R36-128 wall.

## Why the partitions moved

The [first trial](sprint413.md) left only 1,912.4 mm forward of the branch, 61.6 mm short before any setbacks. The revised axis at 18.24 m is 90 mm aft and within 17 mm of the 18.223 m photographic projection. The projected side marks have residuals up to 162 mm. The fitted figures below describe one viable reconstruction.

- The transverse wall centres at 17.825 and 18.655 m leave 2,022.4 mm forward and 756 mm clear in the branch. The inner rings of the 18.05 m light move 50 mm aft. The glass stays at the hull opening, as do the lights at 16.25 and 19.90 m.
- The lining moves outboard to 11.68 m. Passage trim stops short of the inboard beds. The forward divider sits at 9.27 m. The after divider starts at 9.62 m and reaches 9.93 m between stations 20.72 and 21.32 m. Staggering the beds by 860 mm keeps the door arcs free. The narrowest gaps between the after frames measure 494 and 497 mm.
- E-1, E-2 and E-4 use 650 mm leaves in 685 mm openings. E-2 has a shortened sill and E-4 hinges outboard. With the same width in E-3, the open hinge barrel intruded 6 mm into a centred 420 mm walking path. A 690 mm leaf in a 725 mm opening moves the hinge 20 mm away. The door hands and dimensions are inferred.

## The two tight turns in the first furnished layout

[Study 420](sprint420.md) revises the after partition. The diagram above now follows that change. The measurements and two flagged returns below document the earlier fit.

Both after cabins appeared in the [tight return register](spaces/turns230.csv) at the end of this trial. The [door test](../viewer/door-check54.mjs) checks whether, after crossing 360 mm into a room, a visitor can continue another 440 mm straight ahead or move 300 mm sideways and return. Neither test fits between the open leaves and staggered beds here. Each route needs a smaller turn toward the aisle.

| Cabin | At the opening | At station 19.05 m | At 19.15 m | Beside the beds at 20.43 m |
| --- | ---: | ---: | ---: | ---: |
| E-3 | 8.40 | 8.40 | 8.57 | 8.57 |
| E-4 | 10.86 | 10.86 | 10.67 | 10.67 |

Values are metres to starboard of the centreline. The guides shift 170 mm outboard in E-3 and 190 mm inboard in E-4, then continue aft. The reverse guides turn back before the doorway. Visitors walking manually can still encounter the bed end if they continue straight. Keep both flagged until there is evidence to change the room layout.

## Repeat the checks

Run `node viewer/check-416.mjs` against the exported GLBs to compare the seven frame envelopes and upper heights, check four viewpoints and verify the diagram. Each moving door with hardware is checked against all beds at 181 angles from closed to 90° in half-degree steps. All 724 samples exceed 5 mm clearance. The nearest fixed jamb is 10 mm from a frame. These are sampled clearances in the folded arrangement. They do not establish clearance with an upper deployed.

`node viewer/check-413.mjs` checks the three side lights, partitions, floor and headroom, and 192 entry and return walks, with one or all leaves open at 1×, 3× and 6×. The after routes turn into the aisles beyond the doors. `node viewer/check-36.mjs` tests the larger lower-room network.
