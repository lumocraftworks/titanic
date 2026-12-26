# 420 · A longer approach inside E-3 and E-4

**Scale under review.** The 710 mm partition spacing below is a tested model fit. A wider comparison of twenty side marks on [the same plan](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) puts the first mark at 18.05 m and suggests 24.34 mm per pixel. With that scale, 32–33 pixels would span 779–803 mm. The straight approach test is valid for the current model. The branch location and distance between partitions need another check. See [study 424 and the twenty-light comparison](sprint424.md).

[Enter the E Deck branch](https://rmstitanic.app/explore/?start=EBRANCH413). There is now room to walk straight for 800 mm through either after doorway. To continue beside the beds, bear outboard in [E-3](https://rmstitanic.app/explore/?start=EBED416C) or inboard in [E-4](https://rmstitanic.app/explore/?start=EBED416D). The [seven lower frames and three upper positions](sprint416.md) stay in place.

![The after partition moves 120 mm forward, giving a visitor space to turn before reaching the beds](plan-420.svg)

## Measuring the entrance

The [White Star plan, Love collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) shows both short wall strokes where the branch leaves the starboard alley. The [earlier registration](sprint413.md) located the branch by its centre. This check measures the spacing of the strokes separately.

Open [photograph 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) at 6000 × 4000. Crop 100 × 260 pixels from (3570, 3230), with bow right. Start at the inboard ends where the wall strokes project beyond the bed symbols. Follow them towards the ship side. The little rectangle at E-4 has two edges. Use its branch edge for the outer reading.

The coordinates below refer to the full image, starting at zero. At each listed row, average greyscale values through the row and two rows on either side. Read the darkest column between 3639 and 3649 forward, and between 3606 and 3614 aft at the entrance or 3610 and 3615 aft at the outer end.

| Row | After column | Forward column | Pixels apart |
| ---: | ---: | ---: | ---: |
| 3286 | 3608 | 3641 | 33 |
| 3290 | 3608 | 3641 | 33 |
| 3295 | 3609 | 3641 | 32 |
| 3399 | 3612 | 3644 | 32 |
| 3404 | 3612 | 3644 | 32 |
| 3412 | 3612 | 3645 | 33 |
| 3417 | 3612 | 3645 | 33 |

The local scale of 21.34 mm per pixel from four side lights gives 683–704 mm. Allowing one pixel at each stroke widens that range to 640–747 mm. This is a sensitivity check. The scale itself depends on the side-light registration. The entrance midpoint at column 3624.5 projects to station 18.212 m, and column 3628 at the outer end projects to 18.137 m.

There is an alternative reading. Choosing the farther edge at columns 3605–3606 gives about 38–40 pixels, or 811–854 mm. The [comparative drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) gives about 832 mm between columns 962 and 884 using the stair scale and crop in study 413. Its projected axis of 19.30 m disagrees with the light row. See the [publisher’s note on the plans](https://titanicverein.ch/titanic/bauplane-olympic-titanic/). The shorter reading follows the Titanic plan at the alley entrance, clear of that outer rectangle. The exact dimensions remain inferred.

## What changed in the model

The forward partition stays at station 17.825 m. Moving the after partition from 18.655 to 18.535 m puts the axis at 18.180 m. The 710 mm centre spacing leaves 636 mm between the wall faces. Door widths, hands, transverse positions and side lights are unchanged. X1752 at the alley now leads through this narrower branch.

Both bed ends are at 19.560 m. A visitor walking 800 mm aft from the old door centre reached 19.455 m. With a 210 mm body radius, that overlapped a bed by 105 mm. From the new centre the same walk ends at 19.335 m, leaving 15 mm. The guides still turn earlier, between 19.05 and 19.15 m, shifting 170 mm towards the aisle in E-3 and 190 mm in E-4. An uninterrupted straight walk to the back of either cabin would still meet a bed.

## Repeat the checks

Run `node viewer/check-420.mjs` after export. It uses the transcribed measurements above and the atlas width. It checks 301 points with the doors shut, eight approaches with the selected door open, and 18 walking inputs at 1×, 3× and 6×. A separate check clips the exported triangles to the 420 mm wide straight path from 6.85 to 11.35 m starboard, including both ends and a vertical band from −8.70 to −7.00 m. The closest forward hardware leaves 41 mm. The after jamb leaves 23 mm. Those are centred model clearances.

Run `node viewer/check-413.mjs` for guided walks and the three side lights, and `node viewer/check-416.mjs` for the bed frames and 724 door swing samples. The [shipwide return test](../viewer/door-check54.mjs) applies the same continuation test as before.
