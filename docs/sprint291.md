# Study 291 · Forward D Deck cabins and the Grand entrance

The plan shows an alley on **each** side of the first funnel. The viewer lets you go forward from the Grand entrance on starboard only. On port a solid wall and a difference in floor levels block the route. This study records the cabin positions and tests how they would fit. It leaves the viewer unchanged.

![Measured control sketch of D Deck accommodation forward of the first-class entrance](plan-291.svg)

## What the print shows

Use the [Steamship Historical Society of America, Vincent M. Love Collection, L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), White Star Line, c. 1912. Open [photo 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg) at 6,000 × 4,000 px. The bow points right, port up. From the top left count columns u to the right and rows v down. Inspect (1470,1155) through (3555,2890), then the Deck D key at (3910,2520) through (5790,3060). [Photo 4](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) shows the same print.

The [75 controls](spaces/d291.csv) include 49 numbered passenger rooms. D-1 to D-8 form a transverse bank at the bow end of the block. Each side has seven pairs of inner and outer rooms served by short branches. D-38 and D-39 face the forward cross passage. D-40 through D-50 open onto the long alleys. The stewardess compartment beside D-49 has its own entrance. There are eight baths and two lavatories. Read D-36 and D-37 partly by sequence where the outer labels are indistinct.

The [British inquiry, D Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes 50 first-class rooms surrounding the forward funnel. The print skips D-13. Whether the separate staff room explains the difference remains open. Do not invent a cabin to balance the count.

* Each box follows the principal boundaries. Thin returns, the curve of the hull, the stair notch in D-41 and minor furniture projections need a second trace. Entry coordinates estimate the middle of a break, especially where overprinted in red. They give neither clear width nor hinge side. The ladies' lavatory also opens onto the opposite bath passage.
* The berth symbols run fore and aft. D-1 through D-6 show 1 and 3. D-7 through D-39 where present show 1, 2 and 3. D-40 through D-50 show 1, and the printed key includes **D-41** among rooms where 2 could be fitted. All upper berths on this deck fold. These marks establish neither occupancy nor pillow direction. The W.B. column records the apparent wash-basin wall, including the alternating ends in the paired outer rooms. It does not establish bowl shape or finish.
* Leave the central blank unassigned at this resolution. Its fitted interval of roughly 30.4–45.5 m contains the forward funnel axis. The [comparative D plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) separates boiler uptake, fans and sanitary spaces within this region. Check [the collection's scope](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) before using its divisions as Titanic fittings.

## Two registration checks

The [light register](spaces/d291-lights.csv) pairs printed marks in sequence with the [shell survey](spaces/windows28.csv), numbered from 1 after its header. Exterior controls come from [Read's profiles](https://titanic-cad-plans.website/titanic-plans/) via [the hull registration](skin.md). For the print, interpolate a hull guide through columns 1590, 2115, 2415, 2715, 3015, 3315, 3510. Port guide rows are 1165, 1174, 1181, 1193, 1208, 1223, 1235. Starboard rows are 2870, 2860, 2852, 2840, 2827, 2809, 2797. Scan columns 1550–3499 at 5–12 px inboard of the rounded guide, retain mean grayscale below 100/255 and bridge isolated one-pixel gaps. The register gives inclusive endpoints and the approximate scan row at midspan.

Fit station s in metres aft of the forecastle break to the midpoint u of each ink span by least squares. For the transverse approximation divide v − 2015 by the mean ratio of absolute scan distance to shell half breadth. Neither scale corrects every fold or perspective distortion.

| Side | Marks | Station fit | RMS / maximum error | Transverse px/m | Alley edges x, m |
| --- | ---: | --- | --- | ---: | --- |
| Port | 18 | 75.00149 − 0.01664439 u | 0.216 / 0.497 m | 60.40 | −6.74 to −5.51 |
| Starboard | 19 | 74.77324 − 0.01653399 u | 0.195 / 0.520 m | 60.66 | 5.42 to 6.68 |

Lights 245 and 250 at 15.30 m are forward of the printed bank. Port 369 at 29.95 m has no matching ink span near u 2707. Starboard 371 lies near the mark at u 2722. Keep the shell unchanged pending another source.

Independently inspect the D plate at 6,600 px width, columns 4400–5300 and rows 110–410. Apply [study 270's frame fit](sprint270.md) to the centres of the narrow port alleys. These do not rely on light positions. The middle columns below are the print fit for each side, then the actual viewer light stations.

| Branch from aft | D plate column | Frame fit, m | Print P / S, m | Shell P / S, m |
| --- | ---: | ---: | --- | --- |
| 1 | 4551 | 44.64 | 44.68 / 44.66 | 44.55 / 44.55 |
| 2 | 4749 | 36.44 | 36.35 / 36.38 | 36.35 / 36.35 |
| 3 | 4948 | 28.20 | 28.11 / 28.20 | 28.10 / 28.10 |
| Forward cross passage | 5148 | 19.92 | 19.92 / 20.05 | 19.85 / 19.90 |

Place the two sides of each branch **around** the relevant light. With trial 100 mm partitions centred on the traced lines, the study 244 retaining lip overlaps one port wall by 3 mm at branch 1 and one starboard wall by 46 mm at the forward cross passage. Centring each wall pair on its shell light leaves 108–131 mm per side beyond the lip. These are model clearances. The assumed wall thickness and exact centres remain adjustable.

End walls are less certain. Plate columns 4454 and 5228 give 48.66 and 16.61 m. Print columns 1568 and 3496 give about 48.9 and 16.9 m. The atlas spans 48.00 to 15.24 m. Moving the after wall changes which room receives [lights 540 and 543](sprint250.md). Their existing inside mouths land at 48.275 m in the entrance. Resolve this before cutting the new lining.

## Order of work

1. **Resolve the shared floor first.** X1226 at x −5.8 m meets the port return at s 48.0525 m. The E passage overhead rises above the flat D datum by 4–392 mm at the sampled stations. The starboard D008 slab is flat. A trial D surface 9 ft above the E passage matches the inquiry's C–D heights of 9 ft forward and 10 ft 6 in amidships at the model endpoints. The linear taper between those endpoints is a hypothesis. Share the deck surface and walking height before opening the port return.
2. **Preserve X699 and X700.** With CourtE fixed, the taper would increase the minimum rise count at the racquets flight from 14 to 16. The stair symbol beside D-41 occupies about 23.0–25.9 m, while the present flight spans 16.65–19.92 m. Compare the D plate near columns 5005–5065, [Wheat's evidence](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat02.php) and [study 33](sprint33.md). Check both landings and the E plan before relocating any flight.
3. **Replace placeholder access when the rooms exist.** X813 and X814 at 31.62 m miss all four branches by over 3.3 m. X1056 at 34.71 m projects beside D-46, far from the paired port baths near 46.47 m. X1086 at 18.33 m runs into the forward cabin bank. None of these reserve points establishes a service door. Do not connect accommodation to a fan room by default.

Run `node viewer/check-291.mjs` from the repository root with the exported GLBs in place. It checks all 49 entry adjacencies within 6 px, both fits, the trial walls, seven access points, approach motion, 224 floor probes and 720 two-way aperture rays through 40 lights. D007, D009, D010 and D011 presently have no walk area. Update these explicit baseline checks when the corresponding routes are built. Local glass clearance does not prove a future berth sightline.
