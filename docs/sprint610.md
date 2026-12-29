# The bunker hatch in the D Deck promenade

[Study 611](sprint611.md) checks the 1.78 m difference against the perpendiculars and forward frame grid. The trial exposes three conflicts in the fitted model. Both hatches remain at their existing stations.

[Stand beside No. 3](https://rmstitanic.app/explore/?start=BUNKER610). The raised cover sits higher than [No. 2](sprint607.md). Turn forward and cross to port in the **2.267 m** space between the hatches. The third-class stairs still lead down on either side. The hatches remain closed.

![Two low covers in plan and section, with a comparison of hatch centres from two parts of court exhibit 14b](plan-610.svg)

## What the drawings support

The [inquiry report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) identifies the bunker hatch as serving baggage, mails, specie, parcels and the lower hold. The four rounded corners drawn at D, the space around them and the low step in section favour an exposed rim. [Jay Roches’s secondary account of the hatch construction](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/) explains this convention on another set of plans. The inference could change with a yard section or photograph. Neither the lower [specie room door](sprint556.md) nor the [raised Orlop cover](sprint594.md) places a ladder from D.

* On [1911 Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up), use the [No. 2 crop and diagonal method](sprint607.md). The bunker hatch spans columns 218–353 and rows 365–599. Take the same 6.096 m breadth as the [weather opening](sprint11.md). The implied length is 3.52 m and the corner setbacks of 7, 5½, 8 and 5 px give radii from 0.45 to 0.71 m. Two pixels add about 0.18 m of uncertainty.
* On the [D comparison sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) the corresponding bounds are columns 216–378 and rows 450–736. The apparent length is 3.45 m. Rounded corners are visible, though the stroke at the lower right reaches the construction corner. Keep the nominal [20 × 12 ft](https://rms-titanic.fr/otb/armement/otb_ecoutilles.pdf) projection with a fitted **0.508 m radius**.
* On the [court profile, exhibit 14b page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), crop 1120 × 910 from (10020, 3000) in the 13249 × 11481 image. At columns 34 and 205 the deck lies near rows 238 and 232. The hatch line at columns 60 and 174 is near row 210. At 24.71 mm/px the steps are about 0.69 and 0.54 m. Fit **0.610 m** with about ±0.10 m uncertainty. This rise applies only on D.

The [shared model](../exterior/hatch607.py) keeps independent heights and radii. It replaces the second solid box, cuts D and fills the four corners around the coaming. Two transverse beams and three banks of removable boards follow the shorter weather hatch by analogy. The twelve planks per bank, paired lifting rings, beam scantlings, plate thickness and cover state are provisional. The short return beneath C supports the visual ends of the promenade beams. [Study 615](sprint615.md) opens the C Deck gratings above this cover. The D Deck boards remain closed.

## Why the lower cover is nearly two metres aft

The same sheet permits two registrations. The drawings agree on the **distance between centres** far better than on their absolute stations.

| Registration | No. 2 | No. 3 | Separation |
|---|---:|---:|---:|
| Model, C and D | 2.69 m | 9.30 m | 6.61 m |
| C plan, forecastle break | 2.30 m | 9.52 m | 7.22 m |
| Profile at D, lower bulkheads | 4.09 m | 11.30 m | 7.22 m |

On the C plan crop 1020 × 860 from (9720, 9250), bow right. Across rows 332–537 take the median centres of the dark strokes forming the sides. No. 2 spans columns 590½–798½, No. 3 spans 328–480½. Subtract the hatch centres from 787 and multiply by [198.9582 / 7997](sprint269.md) for metres aft of the break. On the profile above use rows 214–222. The edges lie near 309–515 and 51–189. Subtract each centre from 309, multiply by [15.5448 / 629](https://titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) and add the fitted lower bulkhead C station of 6.6316 m.

Both profile projections fall about **1.78 m aft** of the C readings. The agreement to a few millimetres is coincidental at this resolution. The common shift points to a problem with the reference positions. It gives no reason to introduce a bend in either cargo shaft.

The [fitted Orlop centre](sprint585.md) at 11.2288 m is close to the profile. Moving just the upper No. 3 to this station would put its aft edge 1.268 m into the C Deck winch footprints starting at 11.79 m. Even the C reading leaves only 0.439 m before the winches. Moving No. 2 alone to its C reading would put its forward edge 0.213 m beyond the current break. Reconcile the break, winches, [E crossing](sprint405.md), lower bulkheads and both openings together. For now keep X123 and X129 as cargo markers, X292 as a proposed door and both current axes unchanged.

## Verification

Run `node viewer/check-610.mjs` on the exported model. It tests both eye heights, 152 clear sight lines, 32 rounded chords, 1065 closed positions, two beams, 72 lifting points and 12 flanking walks. The crossway adds 393 floor and overhead profiles and 18 traversals at 1×, 3× and 6×. Repeat checks 366, 405, 529, 530, 546, 585, 594, 601 and 607 for stairs, grating, mail and baggage routes and independent lower covers.
