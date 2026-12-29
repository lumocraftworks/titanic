# What moved the two forward hatches by 1.78 m?

[Study 616](sprint616.md) completes the C Deck part of the first step below. The former +0.046 m wall has been replaced by the recessed hospital boundary. The E, F and G limits and the remaining offset conflict still apply.

[Look through the grating on No. 2](https://rmstitanic.app/explore/?start=GRATE546). The [cover one deck below](https://rmstitanic.app/explore/?start=HATCH366) sits under it. Walk aft past [the bunker hatch](https://rmstitanic.app/explore/?start=BUNKER610). The two hatches look farther apart on the drawings than in the model. Is the ship missing a turn in the cargo shaft?

**The evidence supports a difference in measurement origins.** The [earlier 1.78 m comparison](sprint610.md) used a deck break on one part of the court exhibit and a bulkhead on another. Almost all of the difference can be explained without using either hatch to set the scale. The present model also has a separate error in the distance between the openings. The pair should be about **7.09 m apart** on the frame trial, compared with 6.61 m today.

![Trial frame positions of the two forward hatches and the conflicting clearances at the forecastle, winches and E Deck crossing](plan-611.svg)

## A check independent of the hatches

The sixteen lengths in the [1912 inquiry compartment table](https://titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) add to **850 ft**. This equals the length between perpendiculars on [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg). The table itself says bow and stern. It leaves the precise endpoints open. [Halpern, Appendix B note 11](https://www.titanicology.com/Titanica/Stability%26Trim.pdf#page=10) identifies the forward perpendicular on the builders’ plans at the stem near E Deck. The [working schedule](../plan/access.py) begins at the waterline at −36.65 m.

Use the 13249 × 11481 court scan with bow right. Keep the [study 269](sprint269.md) columns of 12096 and 1566 for the perpendiculars and 10538 for the after face of the forecastle house. At row 3265 the stem near E Deck falls at column 12096½. The interval to the lower collision bulkhead at about 11529 is 13.96 m, close to 46 ft. With 259.08 m between the perpendiculars, the forward perpendicular is **−38.33 m** from the house, 1.68 m forward of the schedule start. For each column x, distance aft of the house is (10538 − x) × 259.08 / 10530.

| Bulkhead | Approximate profile column | Schedule minus projection |
|---|---:|---:|
| A | 11529 | +1.75 m |
| B | 10958 | +1.42 m |
| C | 10327 | +1.44 m |
| D | 9703 | +1.63 m |

This spread matters. The profile, [C plan](sprint610.md), rounded compartment lengths, forecastle sill and house return each give slightly different answers. There is no warrant for subtracting exactly 1.78 m across the ship. The measured variation is several tenths of a metre.

## A frame trial for both openings

The [1911 construction account](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) describes the 36 in main frame spacing and the reduction toward the bow. Read the exact trial pitch change from [Bob Read’s sheet 9](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic9-website.pdf), frame spacing table. The [overhead view on sheet 3](https://titanic-cad-plans.website/wp-content/uploads/2026/12/Titanic3-website.pdf) and [well detail on sheet 7](https://titanic-cad-plans.website/wp-content/uploads/2026/06/Titanic7-website.pdf) give the relative positions. These modern reconstructions share a draughtsman. The keel ruler of the court exhibit independently places C at frame 95 forward and D at 78 forward.

Set local zero at 101 forward. Proceed aft by six 33 in spaces to 95, then use 36 in spaces. The trial gives the [nominal cover lengths](sprint11.md) and leaves 15 ft between the bunker hatch and the line of the after shoulder, matching the [reported breadth of the central crossing on E](sprint405.md). That agreement does not prove a common vertical boundary on C and E.

| Control | Forward frame | Trial from break | Court ruler | Court C profile | Court D profile | Read 3 | Read 7 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Forward lip of No. 2 | 101 | 0 | 10533½ | 10537½ | 10535½ | 1024 | 1165 |
| Aft lip at C bulkhead | 95 | 5.029 m | 10327 | 10334 | 10329 | 825 | 966 |
| Forward lip of No. 3 | 92 | 7.772 m | 10213 | 10211 | 10209 | 718 | 859 |
| Aft lip of No. 3 | 88 | 11.430 m | 10067½ | 10072½ | 10071 | 573 | 714 |
| After shoulder projected down | 83 | 16.002 m | 9883 | 9888 | 9888 | 397 | 534 |

The last five columns are pixels. Read full court columns at rows 3948, 3082 and 3219 respectively. Use relative distances from the first entry in each column. Render the PDFs at 144 dpi, giving 12 pixels per foot. For sheet 3 crop 1210 × 1000 from (10000, 930). The 6 November and 21 December 2026 crops match. Check frame labels underneath at row 2146. For sheet 7 crop 1540 × 1720 from (8870, 1850). Use the transverse wall lines. Allow for different faces of the coaming and shoulder.

**The No. 3 forward lip disagrees.** Both court profile readings put it about 0.26 m aft of the trial edge. The printed hatch appears shorter there. The other edges agree to within 0.12 m. Keep the 12 ft trial adjustable. [Study 610](sprint610.md) gives the separate plan and section spacings of about 7.22 m.

Anchoring frame 95 to the model’s lower C at 6.6316 m instead of using the break adds 1.6024 m. The predicted No. 3 centre becomes 11.2036 m, within 26 mm of the [lower cover at 11.2288 m](sprint585.md). That closeness is below drawing precision. The same calculation puts No. 2 at 4.117 m, **1.427 m aft** of the [motor-car hatch](sprint601.md). The model already uses the upper centre for No. 2 below G while No. 3 has a separately registered lower cover. A single translation cannot correct both.

## In what order can the model change?

1. **Set the forward boundary first.** Reconcile the break with the recess on sheet 7. The exported C wall reaches station 0.046 m. The E, F and G returns reach 0.152 m. Fitting the forward lip at zero now would cut through them. A common shift aft must be at least 0.152 m before allowing for trim. Preserve the [F](sprint464.md) and [G](sprint468.md) cross passages.
2. **Rebuild the E crossing with its neighbours.** Retaining its 15 ft span requires the boundary at station 16.002 m. Its 74 mm wall would reach 16.076 m. The port service return starts at 16.063 m. The maximum shared shift is therefore 0.013 m *forward*. The two constraints miss by **0.165 m** even before adding hardware. Resolve the corner, gallery and service return and retest the four stair approaches and both gangways.
3. **Move the winches with the C opening.** At both winches the current model permits a band of walker centres 0.191 m wide. The trial moves the aft lip 0.301 m aft, losing that path by 0.110 m. Moving each winch and its collision limits the same distance preserves that slot on paper and leaves 0.939 m behind the footprints to the existing wall. Survey the foundations, brake parts, crane sweep, aft stair and ship’s sides before accepting that move. Confirm the 16.002 m shoulder against the present 15.24 m well.
4. **Change the stack as a unit.** Recut the grilles, deck beams and covers after the boundaries pass. Keep independent frame and model coordinates visible until the tank, mail, baggage, motor-car space, lower passage and bulkhead checks agree. Repeat X122, X123, X128 and X129 against both faces and keep X292 proposed until its landing is resolved.

No production position or route changes in this study. Run `node viewer/check-611.mjs` after export. It evaluates the frame and origin trials, probes the actual walls, samples two collision gaps in millimetre increments and checks 142 body profiles and six cross-deck walks at three speeds behind the present No. 3 cover. Checks 405, 546, 585, 601, 607 and 610 retain the adjacent routes and lower controls.
