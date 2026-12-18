# Study 317 · Where the outer bath door falls below E Deck

**A vertical projection reaches the E-24 and E-23 cabin bay.** The side branch to E-25 is about a metre farther forward even at its near edge. The exact place for the control on E remains unknown. Do not cut an opening in a passenger cabin on the strength of this projection.

![Compare the E Deck cabin bay and F Deck bath passage](plan-317.svg)

## Two independent registrations

Use [Halpern's figures 4 and 5, pages 9–10](https://www.titanicology.com/Titanica/LifeboatLaunchTimesList%26TrimPart1.pdf#page=9). Both have the bow to the right. Measure pixel columns from the left, rows from the top. The diagram reverses direction so station increases to the right.

* **E Deck.** Render page 10 in PDF rectangle (147,366) to (360,517) at six pixels per point. Use the [starboard side lights](spaces/ports317.csv) along rows 855–864. Compare to [Read's profiles](https://titanic-cad-plans.website/titanic-plans/) as recorded in [the light register](../exterior/ports244.json). Ten matched lights give −0.021147 m per pixel and 26 mm RMS residual. Hold out three around the target, columns 745, 660 and 573. The discrepancies are 7, 59 and 19 mm. Do not silently match columns 530 and 443 to the profile's 58.30 and 60.10 m marks. These disagree by roughly a frame near the ash hoist.
* **F Deck.** Reproduce [study 310](sprint310.md) from the 18 fitted starboard marks on page 9. The lines at columns 649 and 703 give 54.185 and 52.348 m. [Study 314](sprint314.md) fits the starboard upper return at 54.1804 m. The underlying engineering stations are unchanged.

These fits use different lights on each deck but a common profile source. Residuals describe internal agreement. They do not bound survey or drawing error. In figure 5 the lift gates and after wall give 53.66 and 63.26 m, respectively 0.26 and 0.46 m aft of the model anchors. Carry that discrepancy into any refit of the [two rooms beside the lifts](sprint294.md).

## Door versus key plate

Columns 765–725 give the E-25 side branch at 52.37–53.22 m. Its centre at 52.79 m is 1.39 m forward of the outer door. The [earlier fit to the lifts](sprint303.md) puts the branch centre at 52.55 m. Neither registration puts the door under the branch. Columns 725–552 place the adjacent cabin bay at 53.22–56.87 m.

The lift centreline is near row 202, the shell near 860 and the E-24 / E-23 partition near 653. Vary the half breadth between 13.75 and 14.02 m as a sensitivity check. The [secondary estimate](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) of 31 ft 1½ in to the door centre projects to rows 656 and 647. The assignment flips between cabins. Trial spindles at ±429 mm, using half a 30 in opening plus the model's 48 mm allowance, fall on opposite sides of that partition at either breadth.

[Wheat, questions 10927–34](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat01.php) places the outer operation on E. [Harder's recollection](https://www.titanicinquiry.org/USInq/AmInq13Harder01.php) suggests a plate in a starboard alley by the lifts. He was unsure of the position. A [discussion of a possible offset drive](https://www.encyclopedia-titanica.org/community/threads/the-watertight-door-control-as-seen-by-mrharder.17592/) supplies a hypothesis. None of these identifies a precise plate centre here. E044 currently groups several spaces behind one sample entrance. Clear walking space in that model is a poor basis for locating an operating spindle.

## Rebuild the outboard rooms together

The [Titanic comparison](sprint170.md) supports one electric bath on this side. Trace the outer row of figure 4 between rows 710 and 817. Compare the results with the [room dimensions in post 8](https://www.encyclopedia-titanica.org/community/threads/turkish-baths-size.55065/), a secondary transcription.

| Candidate | Columns | Stations in metres | Span | Comparison |
| --- | --- | --- | --- | --- |
| Electric bath | 649–569 | 54.185–56.907 | 2.722 m | 9 ft = 2.743 m |
| Service trunk and stair | 569–516 | 56.907–58.710 | 1.803 m | Two model frame pitches = 1.829 m |
| Forward shampoo room | 516–421 | 58.710–61.942 | 3.232 m | 10 ft 6 in = 3.200 m |
| After shampoo room | 421–327 | 61.942–65.140 | 3.198 m | 10 ft 6 in = 3.200 m |

The 35 ft 6 in passage length differs from the 10.955 m plan fit by 135 mm. Use x +8.9535 to +10.0203 m for the 3 ft 6 in trial width. The 17 ft cooling-room width reaches inboard to x +3.772 m. The step near column 407 projects to 62.42 m. The F031 casing reaches x +6 m from 60.98 m, so a full-width cooling-room fit would overlap its corner for about 1.44 m. Verify this step and the fan space before moving furniture.

Run `node viewer/check-317.mjs`. The three trial lanes have floor at all 1,323 stations sampled. The existing steel closure, two partitions, shampoo slab, changing bench and a column intersect the proposed strip. Preserve the working approach through cooling. A flush sill would leave just 8.8 mm nominal margin above a 1.82 m probe. Check the original sill, slide pocket and overhead before admitting visitors. No geometry or route change in this study.
