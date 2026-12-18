# Study 275 · D Deck reception, ward lights and a linked dining trial

## The landing and the piano

[Steinway](https://www.steinway.com/news/articles/rms-titanic-five-steinway-pianos-for-the-ages) gives a Model B of 6 ft 10½ in. [Maxner](https://titanicpiano.blog/2012/03/23/titanics-first-class-pianos/) places it forward on the starboard side of reception near the stair foot. These accounts draw on the same research. Neither fixes the case corners. Retain the forward-facing keyboard and 2.0955 m case from [study 25](sprint25.md). Move the adjustable reference point from x 3.48, station 60.02 to x 3.74, station 63.42 m to clear the new stair. The stool is at 62.56 m. Its forward edge clears the 62.04 m crossing by 310 mm. The 5 m aisle remains clear on both sides. The cross route passes forward of the stool. The tail sits just clear of the No. 2 casing at 65.15 m.

The [D registration](sprint270.md) projects the lift gates to 53.62 m and the stair foot to 60.62 m. The integrated fit uses 53.40 and 60.90 m. Keep the entrance wings on their own 59.75 m partition. The central landing supplies the D floor through to the casing. The reception ceiling starts at the stair foot with the inner girders set back another 500 mm. The C landing supplies the soffit forward of this, leaving the stair open. The girder ends, case placement and clearances are construction choices.

Run `node viewer/check-269.mjs` on the new export. The [independent plan estimates](sprint269.md) stay fixed. Check the three shared controls on A through E, then compare the different after boundaries. The A and C returns sit at 65.80 m. The B baize return is 64.60 m, the forward face of D’s casing is 65.15 m and the E passage ends at 62.80 m. The bath opening below the half landing overlaps its station range. A plan overlap alone cannot decide headroom. The Boat Deck opening runs from 55.60 to 63.65 m with its own rounded apron. Its after wall has a forward face at 65.708 m.

The export passed 50 structural rays across five lift stops, the Boat Deck after wall probe and 68 vertical tests over C and D. The last set checks that there is no deck or chalk lining across either opening and a single supporting floor beside each. The instrument and stool together extend from 62.350 to 65.043 m. The model clearance to the nearest possible panel face is over 28 mm. Use `node viewer/check-25.mjs` after regenerating the atlas to check all lift entrances, the blocked furniture footprints and the reception door walks.

## Twelve existing openings stopped short of the ward

The [profile register](skin.md) follows [Read’s drawings](https://titanic-cad-plans.website/titanic-plans/). The [D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) and [inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) support the medical group. Neither locates a 90 mm interior skin. That depth comes from the model.

Extend the original one-metre survey to x ±11.70 m for 85 D side lights from stations 107 to 154.68 m. Four still have steel at 107.55 m. Three additional centre rays meet furniture farther inboard, IDs 1349, 1512 and 1526. The salad dresser and ovens need their own placement evidence. Thirteen starboard rays passed through the shell but struck the ward lining at x 12.955 and 12.865 m. Nine sample positions in both directions and 24 perimeter samples confirmed a continuous lining at each of twelve candidates.

Extend the [existing collars](../exterior/ports244.py) for IDs 1492, 1493, 1517, 1532, 1551, 1568, 1575, 1594, 1628, 1629, 1650 and 1651. The lip sits 8 mm proud of the interior face. This adds no exterior openings. Leave 1613 at station 150.55 m backed because the D081–D043 divider enters its throat. The original [survey](../exterior/ports244.json) records what the shorter rays saw.

Run `node viewer/check-244.mjs` and `node viewer/check-275-medical.mjs` after export. The focused check probes both ways through the glass to x 12.75 m, checks 24 points on the lip and another 24 on intact lining per opening, and requires a physical barrier at the divider. The export passed the 85 centre rays with the listed exceptions, 792 detailed aperture and rim probes and the separate divider check.

## The service spiral as a separate control

The [1911 description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) puts a spiral stair between the lower kitchen and restaurant service rooms two decks above. The [B and C plans on court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) show its symbol on the port side. Work at 13,249 × 11,481 px with the bow right. On B inspect the 650 × 745 px rectangle beginning at (4430,7485). On C use 1050 × 475 px from (4450,9350). Columns here are full-image estimates.

* Tie the B service front at column 5005 to the existing 136.2 m boundary. Apply the [study 267](sprint267.md) scale of 138.18 m over 5566 px. The B and C symbols near 4826 and 4822 project to 140.64 and 140.74 m. C shares the B anchor and is a consistency check. A 74 px span on B gives about 1.84 m.
* On the 6,600 px D plan inspect a 1270 × 737 px crop from (1750,93). The symbol near crop (485,314) spans roughly 43 px. Full column 2235 and the [frame fit](sprint270.md) give 140.53 m and a span near 1.78 m. These are drawn envelopes with uncertain line weights.
* On B, the pantry appears aft of the kitchen, divided near column 4790. Its aft return near 4645 maps to 145.14 m through three modeled restaurant table groups. The live arrangement has a longitudinal division. [Chirnside](https://markchirnside.co.uk/wp-content/uploads/2022/11/Titanic_sA-deckPromenadeEnclosureBTS2016-MarkChirnside.pdf#page=2) documents restaurant changes into March 1912. Resolve the final B room arrangement before moving the stair or treating these plans as independent as-built measurements.

## Two constrained alternatives, neither applied

Run `node viewer/check-270.mjs` for the local option and `node viewer/check-275.mjs` for the linked options. The latter keeps the working Grand, lifts and casings fixed. It uses the [inquiry lengths](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) of 112 ft dining, 56 ft pantry and 45 ft kitchen, and the 1911 reception length of 54 ft. Treating the inquiry's combined 83 ft stair and reception run as starting at the gates would be unsafe. Even in the first fit its forward end falls at 49.31 m.

| Station in metres | Comparative fit | Full length trial |
|---|---:|---:|
| Entrance wing | 58.146 | 57.723 |
| Dining front | 74.605 | 74.182 |
| Dining aft | 108.743 | 108.320 |
| Pantry aft | 125.812 | 125.389 |
| Kitchen aft | 139.528 | 139.105 |
| Spiral centre | 140.408 | 139.985 |
| Second-class saloon front | 154.690 | 155.564 |
| Second-class saloon aft | 176.030 | 176.900 |

The first uses the [comparative dining study](sprint258.md) and [Figure 76](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/73-PlanOfFirstClassDiningSaloon.jpg). The spiral falls within 0.34 m of all three readings. Keeping the second-class front fixed leaves 49.74 ft of service space against about 54 ft reported. Retaining all lengths instead runs two partitions through shell lights. The second fit is a sensitivity trial. At millimetre intervals between 108.04 and 109.00 m, only 108.198–108.446 m permits 6 mm clearance at five boundaries, counting the further 54, 70 and 88 ft runs. Its selected centre misses the stair controls by up to 0.76 m and requires moving the gangway opening. The 6 mm allowance is a model criterion.

Both trials narrow the last dining screen and its proposed neighbour to 760 mm, leaving 20 mm between heads. They move the outer 96 table groups and eight dividers while holding 17 central groups fixed. The serving passes, benches, shop fronts, bakehouse approach, ward bed and kitchen doors follow their own constraints. A 1.76 m stair envelope would clear the C wall by just 13 mm after wall allowance. The existing 1.88 m envelope would not fit at the proposed position. Each trial passed 13,440 leaf sweep samples against obstacle boxes. The two approaches produced 13,356 and 13,425 walking samples respectively. They do not remake slabs, turn the stair, resolve the aft cabins, verify glazed screens or prove a complete three-dimensional fit.

Leave IDs 1218, 1220, 1222 and 1228 at 107.55 m on hold. Neither trial justifies drilling a side light through a partition or rewriting the surrounding passenger and service spaces to make it fit.
