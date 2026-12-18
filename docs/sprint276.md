# Study 276 · Six B Deck windows between the Grand Staircases

Try B-72 on port at x −11.30 m and station 101.03 m. Look forward and outboard across the bed toward the light at 99.30 m. Its forward jamb lies beside the return of the entrance recess. Compare B-71 opposite. The other four restored lights serve B-75/76 at 103.00 m and B-77/78 at 106.60 m.

## A ruler on the same sheet

[Study 271](sprint271.md) compared two fitted end walls. Their assumed span distorted the local scale. [National Archives 5722336](https://catalog.archives.gov/id/5722336), [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) also shows numbered frames under the longitudinal section. We can locate transverse divisions independently of the window schedule.

On the 13,249 × 11,481 scan, bow to the right, read the vertical ticks in rows 3888–3922. The two ticks either side of the middle lie 36 px apart. Compare [study 270](sprint270.md) on D Deck and the amidships pitch of three feet in [The Shipbuilder, June 1911, Structural Design](https://www.encyclopedia-titanica.org/building-of-the-hulls.html).

| Frame sequence | Columns on the section |
| --- | --- |
| 36A, 32A, 28A, 24A, 20A | 5500, 5648.5, 5797.5, 5948.5, 6096.5 |
| 16A, 12A, 8A, 4A, 1A | 6244, 6401.5, 6548.5, 6689, 6796 |
| 1F, 4F, 8F, 12F, 16F | 6832, 6942, 7097, 7243, 7393.5 |

Fit a straight line through the 15 ticks by least squares. Adjacent first frames give 37.051 px per pitch with 4.07 px RMS error. Leaving a frame between the two first frames gives 13.41 px RMS error. Use the first interpretation and the [profile registration](skin.md#registration). Frame n aft lands at station 92.06 + (n − 0.5) × 0.9144 m. This locates a model frame. It does not measure the position of a partition to four decimal places.

To test registration between the two drawings compare the fan and uptake casing edges of Nos. 3 and 2. Read rows 2922–2999 on the section and 7969–8191 through the B plan. In increasing column order, the section gives 5866.5, 5933, 6343, 6435, 7296.5 and 7391.5. The plan gives 5870, 5932, 6349, 6440.5, 7287 and 7380. Differences range from −11.5 to +6 px. These are independent features on a common sheet, so a drafting error affecting the whole sheet would survive this check.

| B boundary | Port column | Starboard column | Nearest frame | Old station m | Revised station m |
| --- | ---: | ---: | --- | ---: | ---: |
| B-69/70 to 71/72 | 6543 | 6545.5 | 8A | 99.115 | 98.918 |
| B-71/72 to 75/76 | 6400 | 6395 | 12A | 102.970 | 102.5756 |
| B-75/76 to 77/78 | 6244 | 6243 | 16A | 106.825 | 106.2332 |

The same three ticks remain nearest on each hand across the measured casing shifts plus 2.5 px of ink uncertainty. The adjacent dividers in [study 271](sprint271.md) fall near 4A and 20A. This repeating four-frame pattern is the basis for placing the partitions at frames. No surviving detail checked here specifies the fastening offset.

## The independent elevation check

On [Bob Read’s starboard sheet 1](https://titanic-cad-plans.website/titanic-plans/) and [port sheet 2](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) read the centres of the nine successive outer symbols at heights 1352–1354 points down the rotated sheets. At 72 points per inch the first is x 2989.45 on starboard and 2959.90 on port. Successive centres step 36 points aft, two frame pitches. Use 19.685 points per metre about x 3060.5 and 2889 respectively. These modern comparisons are the basis of the [existing marks](../exterior/openings.json), independent of the new frame fit. [Project 401, view 31](https://titanichg.com/img/p401_gallery/1/image31.webp) illustrates paired windows and furniture in a reconstruction. The view lacks a confirmed cabin identity for assigning these lights.

Keep the outside marks, 500 mm apertures, 100 mm partitions and 60 mm stool projections. The remaining clearance at each new opening is sensitive to centre rounding.

| Station m | Model spare mm | Profile spare port / starboard mm | Model with 50 mm adverse shift |
| --- | ---: | ---: | ---: |
| 99.30 | 22 | 41 / 49 | −28 |
| 103.00 | 64 | 41 / 49 | 14 |
| 106.60 | 7 | 41 / 49 | −43 |

All six fit the current geometry. The last column is a sensitivity trial. The available evidence does not guarantee these small margins on the real ship.

## How far to carry the change

The vestibule centres now control the entrance returns, doors, walks, fittings and shell cuts together. Moving walls alone would intersect six existing footprints per side, including two beds and a basin. Reattaching the fittings gives 1.088 m minimum between the outer beds and 378 mm between the approach line and wardrobe face. Both figures concern this group of cabins only.

Keep 110.68 m as a temporary boundary. This leaves a third light at 110.30 m in B-77/78 pending the next bank. Following 20A at 109.8908 m would transfer it to B-81/82. The next B plan columns near 5945.5/5944 and 5800/5802 suggest 24A and 28A. At 24A the existing port light at 113.90 would overlap the stool allowance by 8 mm. Check the unrounded centre before changing the sash or stool. Extending to 28A/29A would move the [narrow compartments](sprint202.md), reduce their clear width and require a new door and hardware trial. The [aft expansion joint study, pp. 8–11](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Expansion-joints-revised.pdf) places the joint down to B Deck and stops it there. Proximity to the 117.36 m exterior cover cannot settle the use of these compartments. Beyond them, 33A and 37A project to 121.778 and 125.4356 m against the existing 123.695 m vestibule and 129 m hall. Reconcile the hall, service stair and downstream light assignments together. Both 118.50 m marks and the two separate 49.10 m entrance conflicts remain backed.

Run `node viewer/check-276.mjs` for the frame, casing, room and clearance comparisons. [Check 271](../viewer/check-271.mjs) also replays the original alternatives against their earlier partitions, then checks the revised 60 fittings and 24 swings. Run checks 42, 43, 194, 198 and 202 after export. Check 194 tests 53 through lights and four held marks in the [B register](spaces/bays194.csv), including both eye heights, the stool ends and a two-way aperture grid.
