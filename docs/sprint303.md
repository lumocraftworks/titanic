# Study 303 · From the lower Grand to the baths

**Keep the existing walks while fitting the passage across the forward face of bulkhead F.** The two starboard watertight doors require changes to the rooms on **both** sides of the steelwork. Simply moving the current swimming bath leaf would put a visitor over an unsupported floor at one end or against a stone slab at the other.

![F Deck bath approaches and trial openings](plan-303.svg)

## What the evidence supports

* [Joseph Wheat, questions 10923–34](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat01.php) distinguishes the inboard door closed locally from the outer one operated from above. Both were to starboard. [Study 290](sprint290.md) checks the count against the printed inquiry.
* The [lateral door table](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) gives the two offsets from centre and sizes below. Retain them as trial controls. The study includes estimated positions. The tabulated height may differ from the usable clearance at a raised sill.
* [Samuel Halpern, figure 4, page 9](https://www.titanicology.com/Titanica/LifeboatLaunchTimesList%26TrimPart1.pdf#page=9) draws a common passage forward of F. The stair lands to the inboard side. The outer crossing leads back beside cooling. A separate swinging door is drawn toward the pool. In the [comparative F plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf), shampoo rooms occupy some of this space. The present arrangement follows that reading. The alternative affects the whole cooling room frontage, including the turn by the fans.

| Trial | x to starboard | Height × width | Figure 4 estimate | Main conflict in export |
| --- | ---: | ---: | ---: | --- |
| Inner | 2.8702 m | 1.9812 × 0.9144 m | 2.90 m | F022 casing ahead, no visitor floor at s 55.12 |
| Outer | 9.4869 m | 1.8288 × 0.7620 m | 9.59 m | F036 shampoo slab at s 56.73, top 0.398 m above deck |

Render figure 4 at 5× in PDF rectangle (170,505)–(439,689) points. For x, subtract centre row 425 from 507 and 696 and scale by 14.02/396 m per pixel. For stations use columns E 1132, F 649 and G 85, interpolating each interval separately against the current model. The forward passage boundary near column 703 falls at 54.07 m. The trial centreline 55.12 runs through the existing service recess at 54.47–55.96 and hits its inboard wall at x 4.03. Check the casing and locker return before extending that recess. The inferred forward boundary would also overlap the last shower divider at 54.34.

**Door count and door actions are separate.** X154, the count marker at +5.78, and X726, the hinged swimming bath threshold at +5.98, describe one current opening between F033 and F076. With the leaf open the X154 axis lies 224 mm from the hinge, just inside the 232 mm collision limit. At +5.79 the body clears. Use X726 to traverse. For the historical trial allow distinct sliding clearances and keep the swinging pool entrance separate. The lower of the two listed heights exceeds the 1.82 m visitor probe by only 8.8 mm. Assuming a flat head at the door centre, floor variation leaves about 3.4 mm at sampled offsets. Copying the current 35 mm sill under this fixed head fails. Check the historical sill datum before choosing its geometry.

## Where were the controls on E?

[George Harder, US inquiry day 13](https://www.titanicinquiry.org/USInq/AmInq13Harder01.php), recalled a plate on the starboard side near the lifts and stairs. He was uncertain of the location. He did not identify the door. [Lester Mitcham’s interpretation](https://www.encyclopedia-titanica.org/community/threads/the-watertight-door-control-as-seen-by-mrharder.17592/) proposes two fittings near E-26 and the side passage to E-25. Do not add control plates on this evidence alone.

* Project both F positions straight up at s 56.0092. Neither point accepts a visitor on E. Fitting the stair instead gives a different conflict. The transverse flight axis is near 546.5 in figure 4 and 772 in the comparative crop of [study 277](sprint277.md), between F 884 and G 231 in that crop. These give 59.17 and 58.99 m. Holding the model stair at 56.90 would put F at 53.74 or 53.92 m, both inside the current lift bank at the inner offset.
* In [figure 5, page 10](https://www.titanicology.com/Titanica/LifeboatLaunchTimesList%26TrimPart1.pdf#page=10), render (147,366)–(360,517) at 6×. With gates at column 704 and after wall at 250 mapped to 53.40 and 62.80 m, the E-25 branch between columns 725 and 765 centres at 52.55 m. At that axis the current partition is solid. The model route at 51.95 passes through X1137 and the open E044 entrance at 51.91. The outboard endpoint is inside a first-class room reservation. This exercise establishes clearance only. Keep E-25, E-26 and E-27 and the mechanism unresolved.

## Repeat the survey

Run `node viewer/check-303.mjs` after regenerating the assets and space register. The check opens the two working leaves for collision and mesh sampling. At 1×, 3× and 6×, 36 directed walks on F and 18 on E passed. Across 1,812 supports and 16,308 overhead rays the minimum sampled clearances were 2.005 m toward the pool, 2.071 m to cooling and 1.925 m on E. The candidate F holes are still solid in all 18 cross-wall probes. Repeat [298](sprint298.md), 277, 281 and 33 after any fit. Prove the alternative port routes before changing the crossing count or identities.
