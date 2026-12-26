# Six E Deck lights hidden behind a wall

[Stand at the middle light](https://rmstitanic.app/explore/?start=ELINING433). The pane at 40.90 m was transparent, but an unbroken wall stood between it and the visitor. The original [one-metre check](sprint244.md) ended 184 mm before it reached the wall. The same problem affected five neighbouring lights.

The later [E-18 cabin study](sprint439.md) supersedes the original room assignments and seated position below. Back up about 0.9 m from the current viewpoint and aim near the upper rim.

![Section through the standing and seated views at 40.90 m and remaining wall observations by deck](plan-433.svg)

## Evidence and limits

The [White Star plan in the Love collection](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) shows paired marks along this run on [sheet 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg). [Study 424](sprint424.md) registers those marks against the [side elevation](https://titanic-cad-plans.website/titanic-plans/). These sources support retaining the opening centres. The model provides the measurements below. The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives class totals along this passage without identifying each cabin by number. The rooms are still provisional.

| Light | Station (m) | Glass x (m) | Old check fell short by (mm) | Current model room |
| --- | ---: | ---: | ---: | --- |
| 448 | 38.15 | 13.459 | 72 | R36-133 |
| 468 | 40.00 | 13.534 | 147 | R36-134 |
| 476 | 40.90 | 13.571 | 184 | R36-134 |
| 494 | 42.75 | 13.645 | 258 | R36-135 |
| 511 | 44.55 | 13.714 | 327 | R36-135 |
| 525 | 46.40 | 13.777 | 390 | R36-136 |

At each station the original wall occupied x = 12.313–12.387 m. We cut the lining and extended each sleeve, rim and hinge to the room side, including the panel seam at 40 m. The shape of the deep reveals is a reconstruction. A future change to these walls needs a fresh check of all six, the offset light at 36.35 m and the step beside 48.25 m. Neither neighbouring opening moved in this study.

## How far the finding extends

The [ledger](spaces/lining433.csv) preserves 223 observations from build `481e0fe`. Its first eleven columns describe the original view from the glass inward. The atlas column records the earlier envelope estimate. The last two columns record geometric matches against [room rectangles](spaces/rooms36.csv) and the decision in this study.

The scan tests all 1,037 [registered centres](spaces/ports237.csv) for a first opaque shell hit between 0.99 and 2.25 m inboard. The 10 mm overlap catches hits near the old limit. For a match, the centre and eight neighbouring probes at ±15% of pane width and height must hit the same flat chalk plane within 5 mm. The centre normal must be transverse to three decimals. The plane must coincide within 5 mm with the outboard room wall at that station, including its 37 mm half-thickness.

Of 158 matches, six opened here. **53 E, 56 F and 43 G** still need a room-side check against the plans, dividers, stairs, furnishings and adjacent spaces. Another 65 observations need individual inspection. A hit can be an intentional partition or fitting. Angled paths, nearer obstacles, deeper linings and lights outside this register can escape this screen. These counts measure candidates, not confirmed defects.

[Study 449](sprint449.md) later cleared eleven E Deck observations, leaving 42 E, 56 F and 43 G matches and 65 other candidates. The ledger retains the original observations.

## Reproducing the check

Run `node viewer/check-433.mjs` after export. It repeats the shell scan and compares every remaining observation to the saved baseline. For the six cuts it includes nearby streamed meshes and checks 288 two-way aperture rays, 144 rim samples and 12 eye paths. All six centres are visible standing at x = 9.45 m. Seated at x = 7.95 m the test aims 126 mm above centre to see over the sill. These are selected clear positions. [Study 430](sprint430.md) covers the previous eleven views.

`node viewer/check-244.mjs` now extends the nine-point, two-way check through the actual lining at these six positions. Studies 245 and 259 retain the independent checks at the neighbouring openings.
