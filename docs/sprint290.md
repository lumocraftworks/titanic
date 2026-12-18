# Study 290 · How did the linen staff and stewards reach F Deck?

**Keep the current routes until replacement stairs have been walked in both directions.** Two printed editions of the 1912 report show **ten** F Deck watertight openings. The atlas has twelve. The two extra entries are E and G. At F, the count agrees but a crew member who actually operated the pair placed both to starboard. In the viewer, the route on the port side relies on two suspect crossings. Simply closing them would isolate nine fitted room records.

This is a read-only audit. The old “count documented” descriptions at X151 and X156 are disputed. Existing markers, geometry, door actions and the published route graph remain in place. No change to the machinery doors or H pair is called for by this finding.

## Recover the original table

Compare the [British report, printed page 9, PDF page 13](https://dai.mun.ca/PDFs/cns_tools/ShippingCasualtiesLossOfTheSteamshipTitanic.pdf#page=13) with [US Senate Document 933, page 14](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=14). Both print the same inquiry. They are separate settings of one source. Read across from the bulkhead letter to the column headed F to E. The British blanks and American dotted rules are especially useful beside a [flattened online transcription](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) where a trailing dash can look attached to a preceding 1.

| Bulkheads in order | A | B | C | D | E | F | G | H | J | K | L | M | N | O | P |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Printed F to E | 0 | 0 | 1 | 1 | **0** | 2 | **0** | 2 | 2 | 0 | 0 | 1 | 1 | 0 | 0 |
| [Atlas schedule](../plan/access.py) | 0 | 0 | 1 | 1 | **1** | 2 | **1** | 2 | 2 | 0 | 0 | 1 | 1 | 0 | 0 |
| Atlas opening numbers | — | — | 147 | 149 | 151 | 153, 154 | 156 | 158, 159 | 161, 162 | — | — | 170 | 175 | — | — |

* The engine and boiler column has an entry at E and at G. The footnote describes a passage through the bunker. Preserve X150, X152 and X155 below. Above, the table's other two lateral columns give nine E Deck doors and one Orlop door. The [lateral door study](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) also includes a separate engineer entrance off the bulkhead. Its total of 21 does not supply another F Deck opening.
* British page 9 separates the vertical machinery closures from hand-operated lateral doors with operation from above. Two F Deck openings at H agree with the [dining study](sprint287.md). The count and mechanism hold. Neither the table nor the present survey resolves the station discrepancy at H.
* To check the scan registration locally, pass both PDFs to `python3 plan/verify290.py uk1912.pdf 1912.pdf` with PyMuPDF installed. The optional [check](../plan/verify290.py) verifies the file hashes, then measures ink in each cell. At 5× on British page 13 use x 575, A at y 959, pitch 17.92 px. At 2× on American page 14 use x 531, A at 313, pitch 12. E and G give 0 and 0 dark pixels in the British sample and 2 and 2 in the US one. The weakest occupied cells give 24 and 11 respectively. Both runs detect C D F H J M N. Read **how many** by eye. The ink test only distinguishes marks from blanks.

## Establish the side and adjoining spaces

[Joseph Wheat, questions 10923–34](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat01.php) corrected the examiner on the side. He closed the inboard door first and the outer was closed from E Deck with assistance. [Questions 11027–29](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat02.php) place the pair forward of the first-class entrance. The compartment table on [pages 14–15](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=15) places the linen rooms and pool between E and F and the stewards and Turkish baths between F and G. The [inquiry accommodation description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives the working passage or forward first-class stair as access for the stewards.

For a contemporary profile check, open [NARA 5722336, court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) at 13,249 × 11,481. Use a 1,820 × 420 crop starting at (7,400, 3,260). In this crop the divisions are approximately E 1,626, F 922 and G 215. A projected stair immediately aft of F spans columns 882–790, approximately s 56.99–59.25 m by linear interpolation between F and G. The profile cannot distinguish multiple flights across the beam. Keep its nearly equal spans separate from the following secondary drawings.

[Samuel Halpern, figure 4, page 9](https://www.titanicology.com/Titanica/LifeboatLaunchTimesList%26TrimPart1.pdf#page=9) shows both watertight symbols on the starboard half at F, solid end walls at E and G and tread blocks beside the linen and cooks’ spaces. Render the PDF rectangle (170, 505, 439, 689) points at 5×. Its centreline is near row 425 with sides about 396 px away. Rows 507 and 696 give +2.90 and +9.59 m for 14.02 m half beam. Those agree to about 0.11 m with the lateral study’s 9 ft 5 in and 31 ft 1½ in (+2.8702 and +9.4869 m). The historical case is strongest for the **side and number**. The measured offsets are secondary and these later plans may share underlying drawings.

| Current control | Consequence for a correction |
| --- | --- |
| X151 at s 38.6356, x −5.03, F013 to F021, assembly 1034 | The E crossing is the only surveyed way into the port block. Retain pending a linen stair. |
| X153 at s 56.0092, x −5.23, F021 to F030, assembly 1035 | Hinged crossing to the stewards. Needs both a replacement port route and a separate starboard fit. |
| X154 at x +5.78 and X726 at +5.98, assembly 432 | Both point to F076 and F033. Only X726 has a working pool leaf. Nearness of the marker to the walk does not show two doors. |
| X156 at s 73.3828, x −5.78, F030 to F039 | No surveyed crossing. The end wall already blocks movement. Preserve the ID for the correction history. |

At +2.8702 the **fore** side is inside F022. F023 and its adjoining X1075 sit farther out. The short [service return](../exterior/service52.py) stops at x +4.07. At +9.4869 the **aft** side runs directly into the [shampoo slab](../exterior/baths33.py) at +9.22, s 57.44 in F036. Both proposed centres are blocked at the bulkhead. Check at s 56.0092 and ±0.53 m. Refit the fan lockers, drying space, pool approach and bath suite together. Keep X101, X718–719, X726–728 and X731 walkable and recheck X1075. An extra hole beside the current swimming bath leaf would miss the adjoining rooms.

## Which stairs can replace the port crossings?

The model uses 57 ft per compartment. Halpern’s drawing puts E, F and G at columns 1,132, 649 and 85. Those spans differ by 81 pixels. Interpolate within each compartment separately and treat the results as ranges. Beside linen, columns 1,132–1,061 give s 38.64–41.19 m. Beside the cooks, columns 171–85 give s 70.73–73.38. The arrow there points up toward G. A separate dogleg at columns 575–519 lies at about 58.29–60.01.

The [comparative F plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) gives a useful second reading. On the 6,500 × 797 strip take a 1,200 px crop starting at column 3,580. Bulkheads at 1,016, 626 and 166 bracket tread blocks at 1,016–950 and 235–166, about 38.64–41.58 and 70.78–73.38. On the [E companion](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf), 6,500 × 842, start at column 3,575. Compare tread blocks around 967–1,035 and 131–216 beside the port alley. Do not transfer the twin electric baths. [Study 170](sprint170.md) and the [Olympic and Titanic comparison](https://paullee.com/titanic/f_deck_comp.jpg) show why.

**The cooks’ stair alone does not explain Wheat’s route.** Questions 10957–64 put his sole local stair opposite the assistant steward quarters. Figure 4 points to a turn adjacent to the bath stair. The current X101 runs across the ship at s 56.90, forward of that estimate. Compare both flights and their landing against the fans, room R36-315 and the missing second assistant steward space before linking the staff cluster. There is no basis here for an unrestricted through passage between crew and first-class bathers.

## Reproduce the access trial

Run `node viewer/check-290.mjs` with the matching [atlas](../docs/spaces/manifest.json), [survey](../docs/spaces/paths37.json) and local GLB export. The [test](../viewer/check-290.mjs) makes two cuts only in an in-memory graph. The linen component contains 58 survey vertices, the staff component 134. A cut at X151 isolates both. A cut at X153 isolates the latter. With both cut, hypothetical links at the nearest E and F survey samples recover 58 and 134 separately. This establishes which connections are necessary for this graph. It does not prove a working stair.

| Trial only | E head | F foot | x | Rise | Pitch |
| --- | ---: | ---: | ---: | ---: | ---: |
| X192, E011 to F020/F021 | 39.14 | 41.86 | −5.36 | 2.77 m | 45.5° |
| X320, E011 to F030 | 72.92 | 70.36 | −5.58 | 2.56 m | 45.0° |

These adjustable offsets test fit within existing model walls. They deliberately leave landing clearance, so the feet extend beyond the plan estimates. The original X192 at s 46, x −6 falls on the linen wall. X320 at s 65 is a proposal even though both endpoint markers are near surveyed nodes. Neither is a flight. Keep stokehold proposals X217–218 and X221–222 separate.

Simulate 0.86 m wide trial runs plus guards as obstructions on both decks. **42 directed walks** at 1×, 3× and 6× pass around them. Bypass the first on E at −6.40. At the second use −6.54 on E and F and leave the inner approach at −4.81 for X1530. Exported mesh samples on those strips return minimum overhead distances of 2.52, 2.41, 2.29 and 2.62 m respectively. The two slopes themselves strike both the deck and underside in the current export. No one can climb these trial runs yet.

### Regression list

* In [rooms36](../docs/spaces/rooms36.csv) keep R36-253–254 linen, 255 pressing, 256 stewards, 257 cooks and 312–315 attendants and staff. [Door assemblies](../docs/spaces/doors32.csv) 1016–1020 and 1355–1359 include the two entrances to the stewards, X1076 and its aft counterpart. Keep 1033 at X149 forward of this work. Retest E assemblies 850–851, 857 and 1257 at X830, the aft kitchen and stewardess doors and X1530.
* Zero-based `nav.lowerPaths` on F are 280–285, 298 and 393–396. Split 298 only after testing both alternatives. Rebase 280–281 aft of the linen foot and reroute 285 around the crew flight. On E adjust 94–111 and 382–383. Supply the inboard turn to X1530 separately.
* The survey used here crosses X151 at vertices 29062–29063 and X153 at 29077–29078. Trial pairs are 365–28756 and 640–28888. The local `paths34.json` traces are E 2–3, 32–33, 3398–3433 and 3974–3977, F 3770–3781, 3806–3807 and 3996–4003, and Bath 1811–1812. These indices can move on regeneration. The check prints them afresh when that file exists.
* Before changing the schedule, cut and line both openings, fit landings, treads and guards, then test actual headroom, closed doors, open doors, each approach, climbs and descents at every speed. Rebuild room and marker surveys, run checks 36, 49, 97, 167, 170, 277 and the route suite, and prove reachability with each suspect leaf independently blocked. Preserve opening and door identities through any eventual correction.
