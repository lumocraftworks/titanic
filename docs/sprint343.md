# Study 343 · Can the tunnel watch cross under the shaft?

[Study 609](sprint609.md) replaces the former 686 mm centre shaft with the published line and tail diameters. The earlier measurements below are retained for comparison. The port and starboard walks remain separate.

The centre shaft leaves enough room for a standing person **at the tank top** between several bearing beds. Every trial that fits would interrupt the raised inspection walk. Neither the [court exhibit](https://catalog.archives.gov/id/5722336) nor the [tank top drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planhdeck.pdf) fixes the position of a crossing. Keep the port walk separate. This study adds no modeled steps, openings or connections.

![Two hypothetical stair arrangements and the unresolved return from the tunnel to the steering engines](plan-343.svg)

## Test the lower level

The [structural report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) gives 63 in at the centreline, except beneath the reciprocating engines. Use 1.6002 m above the modeled keel as a trial tank top. The current machinery walk sits 3.0742 m above that keel. The 1.474 m difference is between an assumed datum and an inspection surface. It does not establish an actual raised platform in the tunnel.

Compare a transverse descent and ascent with two parallel flights turning across beneath the shaft. Each trial uses eight 184 mm rises, 220 mm going and a level crossing. The transverse trial spans ±2.65 m with a 1.30 m central landing. The return trial spans ±1.35 m, with 0.80 m flights on either side and the upper approaches aft of the crossing. The lower passage in each is 1.20 m wide along the ship. These dimensions test space only.

| Station aft, m | Across | Turned flights |
| ---: | --- | --- |
| 178.68 | 2.357 m to shaft | — |
| 182.65 | 2.301 m to shaft | — |
| 185.40 | Bearing seat at 1.474 m blocks passage | — |
| 188.52 | 2.219 m to shaft | — |
| 193.02 | 2.078 m to fitting | — |
| 195.10 | Side frame interferes | 2.127 m to shaft |
| 196.20 | Side wall interferes | 2.112 m to shaft |
| 198.80 | Outside usable breadth | Hits the shell and footway |

The [section checker](../viewer/check-343.mjs) casts 19,027 vertical rays through the exported meshes. Ignore only the flat machinery floor at its existing height. Require clear approach points, at least 1.82 m overhead and 100 mm under the trial tread to the hull. These checks do not certify a body moving between steps or allow for as yet unmodeled supports, side tanks, pipework and guards. At 193.02 the raised steps fit but a full-width horizontal floor at that height would leave the hull. Every passing section intersects existing ER floor panels and survey nodes. Cutting openings without rerouting those walks would leave visitors unsupported. The 185.40 failure provides a control against concealing a bearing.

## Register the lower drawings separately

The [Swiss Titanic Society](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) describes its published plans as class comparisons with differences from Titanic. Render each at 13,000 px wide, bow right. Measure columns from the left of the entire sheet. For each of the first four rows use `station = 194.0836 + (O − column) × 16.4592 / (N − O)`. N and O are the observed divisions beside the refrigerated compartment. The [inquiry table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives their separation of 54 ft and another 57 ft to P.

| Sheet | N | O | Aft line | Station, m | No. 6 columns, forward / aft | Fitted hatch, m |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) | 2422 | 1612 | 559 | 215.48 | 1514.5 / 1368.5 | 196.07–199.03 |
| [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) | 2552 | 1759 | 727 | 215.50 | 1669 / 1523.5 | 195.95–198.97 |
| [G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) | 2323.5 | 1517 | 456 | 215.74 | 1418.5 / 1275.5 | 196.09–199.01 |
| [Orlop](https://titanicverein.ch/wp-content/uploads/2012/12/planhdeck.pdf) | 2387 | 1589 | 744 | 211.51 | 1497.5 / 1350 | 195.97–199.01 |

The half Orlop shows a short subdivided strip. Its forward edge at 816 projects to 210.03 m, 80 mm from the fitted [cargo end](sprint338.md). Its aft edge agrees within 60 mm of P. Five pixels at this scale are about 0.10 m before registration and print distortion. The 1.49 m strip does not warrant changing the 1.35 m reservation. The hatch readings agree with the current 195.912–198.96 m interval within 0.19 m.

Use the lower half on the same sheet separately. Figure 10 shows N, O and P around columns 2393, 1604.5 and 750. Register the return at 1057.5 between O and P to obtain 205.21 m. The [reported full-width limit](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) is 20 ft before P, or 205.36 m. This is a plausible match. The drawn return carries no label identifying the structural detail.

## Why the steering escape stays open to research

1. **Two aft lines.** The E, F and G aft lines cluster around 215.6 m. The [study 335 profile](sprint335.md) places the front of the stores around column 440, or 215.59 m. Lower P is about 4.1 m forward of that. Project lower P onto E at column 757 and G at 666. These fall near lesser subdivisions at 755 and 666. The profile shows the lower division rising toward E and a separate line above the stern casting. The report allows watertight steps. The plans alone cannot distinguish a stepped division, a store lining and a support web.
2. **Castings.** [The Shipbuilder, Fig. 17 and adjacent text](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) describes a web joining the after boss arms, a 2 in plate and distinct forward brackets. It gives 39 ft between wing shaft centres at the after brackets. The model reaches 11.887 m spacing near 200.75 m, widening to 12.127 m at the modeled line end at 210. This spacing cannot locate a bracket by itself. [Wilding, 19924–28](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), distinguishes a support from a bulkhead without identifying the frame in the transcript.
3. **Upper destination.** On [comparative C](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf), register 1827.5 and 1679.5 against No. 6. Column 927.5 gives 214.45 m for the steering partition against 214.48 m fitted. This is a short scale extrapolated over 15 m. The mark to starboard conflicts with the port emergency door on [the court scan](sprint46.md). Neither fixes a tunnel hatch. [Scott, 5718–21](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php), recalls reaching an escape from the working alley during the rescue. That account does not locate the greaser’s own exit.
4. **Three rejected connections.** The direct line from the [new waypoint](sprint340.md) at 210.16 to the steering inspection point intersects the closed flat at 210.77. It crosses P 1.77 m below extrapolated G, in the peak tank zone. All 40 vertical probes at ±0.77 m over the strip meet the Orlop, E and C surfaces and emerge in third-class rooms. Trying an offset above D encounters a different problem. At offsets −0.77, 0, +0.77 and +1.80 m from 210.35 through 215.35, none of 404 probes finds a floor within 30 mm of the projected D surface. Empty model space cannot establish a passage. The [store ladder](sprint52.md) axes at 213.48, 215.04 and 216.60 straddle the upper alignment. Check them against an as-fitted section before tying in any climb.

Run `node viewer/check-343.mjs` after export and route regeneration. To repeat the optical readings with Poppler, run `python3 plan/check343.py PDF_DIRECTORY` with the five linked Swiss sheets under their original filenames. The source images are not bundled. Seek [National Museums NI](https://cms.nationalmuseumsni.org/sites/default/files/2022-09/Digitised-Olympic-and-Titanic-Ship-Plans.pdf) HOYFM.2010.73.93 for the tank top, .5 for tunnel beams, .45 for aft divisions and .79/.80 for Titanic’s lower arrangements. These are catalogue leads. Verify ship, revision and frame numbers before measuring.
