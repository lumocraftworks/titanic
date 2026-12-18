# Study 309 · The missing length ahead of the forward Grand

**Use forward frame 46 for the C Deck screen and the entrances of C-34 through C-37.** In the model’s frame coordinates this is 50.455 m aft of the forecastle break. The [earlier 2.1 m discrepancy](sprint302.md) compared a 48 m partition with two whole-plan estimates. A local fit to the numbered frames now puts the correction near **2.45 m**. The branch spacing accounts for the drift. Moving the lift shaft would leave that spacing wrong.

![C Deck lights, five passages and the trial forward screen](plan-309.svg)

The [threshold ledger](spaces/branches309.csv) records 101 existing links for the grouped refit. This study leaves the model walkable on its present geometry. Shifting the screen alone would put the forward wall of C-34 on its after wall and leave about 115 mm of C-35.

## Why the earlier fit failed

[Study 253](sprint253.md) tied a passage after C-14 and C-15 to its modeled centre at 27.195 m, then fixed the Grand line at 48 m. Those were provisional controls. Over 914 pixels that fit gives 22.76 mm per pixel. The local frame ruler and transfer below give about 24.62 mm per pixel. The first tie should itself be about 860 mm farther aft. The remaining difference accumulates over three room groups. Measuring more carefully within the old coordinates cannot correct either problem.

## Crossing the plan against the numbered ruler

Use [NARA 5722336](https://catalog.archives.gov/id/5722336), [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), the 13,249 × 11,481 scan identified in [study 269](sprint269.md). Crop C at (7690, 9070) to 2240 × 1180, bow right. For the first sitting rooms extend the crop 440 pixels left, retaining the original column origin. Use the profile above and the keel ruler **both** relative to column 7580. Inspect rows 3025–3119 for the profile and 3898–3937 for the ticks. The two strips on this exhibit are related drawings.

1. Read every fourth numbered frame from 24F through 80F. Fit frame number linearly against ruler column. The pitch is 37.194 pixels, with a residual of 0.039 frame RMS.
2. Transfer the C columns to profile columns before looking at any passage. The ties are the forward side of No. 2 casing, two sides of the lifts, four boundaries of the No. 1 fan and uptake group, and the front of the accommodation. In that order take C columns 168, 577, 666.5, 1044, 1136, 1548.5, 1620.5 and 2177.5. Their profile columns are 292, 704, 796, 1177, 1273, 1670, 1752.5 and 2307.5. RMS residual is 4.57 pixels. Withhold each tie in turn and the worst prediction error is 10.40 pixels. The large and small fan spaces do not necessarily have identical boundaries on every deck.
3. Read both edges of the transverse passages at the cabin walls. Average the port and starboard readings before applying the transfer and ruler fits. Read the whole dark line, avoiding the diagonal swings. Every edge rounds to the same frame on both sides. The mean-edge readings differ from the resulting integer grid by 0.107 frame RMS, worst 0.206 frame.

| Passage | Port columns | Starboard columns | Fitted frames | Trial frames | Model centre m | Trial centre m |
| --- | --- | --- | --- | --- | ---: | ---: |
| Behind C-1 to C-8 | 2034–1994 | 2031–1988 | 79.21–78.09 | 79–78 | 18.990 | 20.737 |
| Behind C-14/15 | 1735–1698 | 1732–1695 | 71.15–70.16 | 71–70 | 27.195 | 28.052 |
| Behind C-20/21 | 1434–1398 | 1432–1393 | 63.06–62.05 | 63–62 | 34.500 | 35.367 |
| Behind C-26/27 | 1138–1099 | 1132–1097 | 55.04–54.04 | 55–54 | 40.900 | 42.682 |
| Behind C-32/33 | 841–804 | 837–799 | 47.07–46.06 | 47–46 | 46.675 | 49.998 |

The last row uses the model’s outboard strip. Its inboard return continues to 48 m. The inner screen falls near column 801. Omitting one tie at a time and varying that column by four pixels gives frames 45.91–46.19. This sensitivity check excludes unknown plan revisions and systematic offset.

[The Shipbuilder, 1911](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) describes three-foot spacing amidships and different end spacing. The local ticks support the three-foot pitch here. Use s = 92.06 − (F − 0.5) × 0.9144, with the existing datum between the two No. 1 frames as in [270](sprint270.md). Changing that convention by half a frame moves every absolute result by 457 mm. The five passages remain eight frames apart. [The break-based fit](sprint269.md) gives 50.156 m at column 801, the continuous ruler fit 50.416 m. Keep the discrepancy between datums visible.

## Independent check from the side lights

The [White Star passenger plan, Love Collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) shows repeated dark marks against the outer plating. In the 5578 × 3463 photograph read the port row from (1920, 2998). For starboard use (1600, 744) on the 6000 × 4000 photograph containing C, D and E. Both photographs show the same print. Increase the crop to the left for the first suite, keeping the earlier horizontal origin. The port photograph is soft. Treat the centres as approximate.

Compare the [starboard and port elevations, sheets 1 and 2](https://titanic-cad-plans.website/titanic-plans/) by Bob Read. They are modern reconstructions. In [the project registration](skin.md), at 72 points per inch measure the C row between y 1374 and 1402. On starboard use s = 92.06 + (3060.5 − x) / 19.685, on port s = 92.06 + (x − 2889) / 19.685. Exclude the lower isolated symbol near 15.8 m. Take the 21 successive marks from 18.95 to 55.55 m on each side. Fit station directly to print column, separately on each hand, without using a door or room dimension.

* A regular row can be matched one light out. Test beyond it against six further port marks and four starboard marks, including the distinctive spacing at the sitting rooms. RMS error is 237 mm on port and 252 mm on starboard. Moving the correspondence by one light either way gives at least 1.59 m RMS. Omit the ambiguous merged port mark and the starboard office frontage from this comparison. Printed window symbols are incomplete.
* The 21-mark fits have 136 mm port and 108 mm starboard residuals. The aft edge of the fifth crossing projects to **50.441 m port and 50.587 m starboard**. Omit all five marks opposite passages and predict the passage centres from the remaining sixteen. The worst discrepancy from the five profile light centres is 226 mm. Both fits favour the 46F line. Common historical source material and the adopted frame origin limit independence.
* In the export, the corresponding five pairs of lights at 20.80, 28.10, 35.40/35.45, 42.75 and 50.05 m presently belong to C-12/11, C-18/19, C-24/25, C-30/31 and C-36/39. They lie within 83 mm of the new passage centres. The L marks may denote lockers at the passage ends. A line of sight down a completely open branch is unproven. [The 1911 two-light description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) follows the discussion of special and suite rooms. Keep the [tandem arrangement](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/94b-PlanOfStateroomsOnCDeck-ForwardOfGrandEntrance.jpg), angled returns and shared daylight paths under review.

## How to refit the adjoining spaces

1. **Reserve the after end first.** The sitting rooms C-55 and C-62 start beside the casing at about 29F (66.000 m), their bedrooms at 25F (69.657), with sanitary rooms near 21F (73.315). The 66.50 and 69.25 m lights then serve the sitting room, 70.15/70.20 and 72.00 the bedroom. Keep the 65.8 m alley gates under separate review. X497 and X550 now face the Grand returns. In the trial the side alleys C022 and C023 would intervene. Check X495/496 against the fireplace and communicate through the suite only where supported.
2. **Port.** Fit the two [single-cabin branches](sprint265.md) at 39–38F and 34–33F. At the after end of C-46 the drawing steps near 30F. Check the recess, locker and the 65.60 m light before joining C-62. On starboard the purser’s after wall projects to 34.68F, a weaker control. Study the dashed enquiry counter and the transverse leaf between the offices before relocating X348 and X349.
3. **Starboard.** Inspect full-image (7830, 9947), width 860 and height 295. A narrow arm of C-35 appears to reach the shell between C-37 and C-39. Check a private bath door from C-35 in place of the X485 public approach. A further swing may join C-39. X487 appears to face aft towards a transverse branch leading from the Grand beside the purser, changing X494 as well. Preserve uncertain openings in the register until both sides have working alternatives.
4. **Fore block.** Fit all five passage strips and the centre service rooms together, retaining the longitudinal alleys. Check whether the L returns and door jambs fit the 914 mm wall spacing. An 860 mm entrance leaves just 27 mm to either wall centre. Refit the chair row, staff rooms, baths, tapered cabin ends and the stepped shell linings around 34.25 and 59.75 m. Carry the [study 304](sprint304.md) ceiling closure with the screen. The lift grille stays at its independently checked station.

## Repeating the test

Run `node viewer/check-309.mjs` at the repository root with the current shell, routes and atlas. [The check](../viewer/check-309.mjs) contains the readings and all alternative fits. It measures 61 panes between 18 and 73 m in the GLB. Their centres agree with the profiles within 25 mm. All 1,098 two-way rays through those panes reached glass. The current screen face is at 48.05 m.

The transverse fit tests 100 mm partitions and [the sill projection](sprint195.md). On the frame lines, the minimum reveal clearance is 45 mm. Fifteen sill ends would need trimming, worst 39 mm. A uniform 50 mm aft adjustment gives 95 mm reveal and 11 mm untrimmed sill clearance at minimum. That adjustment is a **construction trial**. It would intersect the present footprints of 77 fittings in 43 spaces, compared with 72 in 39 spaces on the frame lines. The calculation uses uninterrupted transverse strips before cutting doors and tapering returns. It estimates refitting work. It cannot validate a future walk. Rebuild the old and new routes together, then retest both directions with door sweeps, headroom, seated and standing sightlines and the measured shell.
