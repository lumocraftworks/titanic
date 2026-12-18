# Study 339 · Fewer triangles on the same C Deck window profiles

Try the [cabin view](https://rmstitanic.app/explore/?start=W27) at standing and seated height. The window still has the full rounded head and foot, straight sides, a glazed pane and a continuous recess. The outer ring, trim and sill remain in the permanent shell. [Study 226](sprint226.md) describes the separate close-up hardware.

## Which points were redundant?

[Study 27](sprint27.md) adopted the 17 × 22 inch profile from [The Shipbuilder](https://www.encyclopedia-titanica.org/passenger-accommodation.html). Of 170 fitted lights, 131 have this profile. Retain the other 39 circular lights with their full 48 points.

Start at the horizontal radius and sample the circle every 7.5 degrees. Clip the width at 17/22 of the diameter. The sample at 37.5 degrees lies on the straight side because cos(37.5°) exceeds 17/22. The next point at 45 degrees is on the arc. Keep both. Between −37.5 and +37.5 degrees, nine intermediate samples fall on the same line. The rectangular lining and the scaled internal rings have straight sides there too. Repeat on the opposite jamb. This removes 18 points per ring while keeping every sample on the curved parts.

Each removed station saves two triangles per strip on eight strips and one on the pane. The permanent reduction is 131 × 18 × 17 = 40,086 triangles. The two strips in the close-up brass surround save a further 9,432 across ten room packages. The original aperture centres, diameters, deck registration and hardware positions remain unchanged.

## Checks

Run `node viewer/check-339.mjs` after export. Project each of the 8,160 original outline samples onto the nearest edge of its exported pane. Compare the enclosed area too. The maximum sampled perimeter discrepancy was 0.0121 mm or less in the Mac mini export. The 0.02 mm tolerance accommodates single-precision coordinates at ship scale. It is unrelated to the precision of the historical sources.

Run checks 226, 309 and 219 for the actual stream partition, the independent forward registration and two-sided sight lines. Follow [study 296](sprint296.md) for the separate delivery comparison. The triangle, decoded size and transfer limits remain unchanged.

## Measured effect on the permanent shell

| Mac mini build | Triangles | Decoded GLB bytes | Delivery GLB bytes | Brotli bytes |
| --- | ---: | ---: | ---: | ---: |
| 13f05f5 | 880,976 | 40,827,660 | 24,939,428 | 3,816,599 |
| Studies 338 and 339 | 840,832 | 38,831,320 | 23,816,092 | 3,808,383 |

The triangle difference also includes 58 net triangles saved at [the cargo return and centre fairing](sprint338.md). The main benefit is less geometry to decode and draw. The compressed transfer fell by only 8,216 bytes. These measurements do not predict a frame rate.
