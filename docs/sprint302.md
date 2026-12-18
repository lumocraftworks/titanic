# Study 302 · Vertical fit of the forward Grand and C Deck lobby

**Keep the deck heights. Test the two upper stair divisions together and retest the forward wall on C.** The three lift gates line up through five levels. The forward wall is about two metres farther forward than two plan readings suggest. A second discrepancy affects the C Deck ceiling. Thin openings above the partitions show through to the underside of B.

This study makes no geometry or route changes. The [check](../viewer/check-302.mjs) reads the export and tests obstructions in memory. Run `node viewer/check-302.mjs` from the repository root.

## Fixed controls

The [British inquiry, US reprint page 12](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=12) gives rises from E through A of 9 ft, 10 ft 6 in, 9 ft and 9 ft. The [1911 Shipbuilder lift description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) gives **37 ft 6 in** for the complete first-class travel. These agree at 11.430 m. In the model, compare heights at the same x and station to cancel sheer and camber. For each of the three cars at x −1.84, 0 and +1.84 the exported grille face lies at 53.3735 m, the lift front at 53.40 and the back at 55.60 on all five floors. The boarding point 710 mm forward of each gate is clear. X130–141 represent the stops, so the marker at the gate is distinct from the standing point.

Use [NARA 5722336](https://catalog.archives.gov/id/5722336), [court exhibit 14b page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg), 13,249 × 11,481. All pixel controls start at the upper left. For the profile crop 1,160 × 1,080 from (7680, 2420). At the stair and on the opposite side of the lifts read the horizontal lines at these local rows.

| E to A | E | D | C | B | A | Largest interval residual |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Along stair, just aft of inclined lines | 946 | 836 | 707 | 587 | 481 | 206 mm |
| Forward of lifts, columns 732–748 | 948 | 833 | 704 | 590 | 478 | 63 mm |

Convert each reading with 11.430 m over its own E–A span. The largest residual falls at C–B on the first reading. A few pixels at a junction or on the opposite side of a drawn line matter at this scale. The inquiry controls the heights.

## Half landings, rails and headroom

At profile columns 536–575 compare the two strokes at each turn with the floor intervals. For D–C the deck rows are 836 and 701, the turn 752–760. C–B uses 701, 590 and 630–639. B–A uses 590, 484 and 521–528. Measured from below, the corresponding fractions are 0.563–0.622, 0.559–0.640 and 0.585–0.651. The [revised D turn](sprint297.md) at 13/19 sits above that first range by at least 0.062, about 198 mm. The graphic leaves a choice of edge and does not identify tread, stiffener or underside. Keep this discrepancy open. Both modeled upper turns at 0.600 are inside their ranges.

For the [White Star plan, Love Collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) use [the C detail crop](spaces/grand292.csv), 840 × 475 from (1660, 65). At row 225 the twelve strokes extend from columns 256 to 382. At column 420 seven strokes extend from rows 294 to 367. The last stroke may be a landing edge. The existing model uses eight central and six return rises. Counts inferred from these marks need a landing section.

| Trial central + return | Space above C turn panels if only C changes | Least space above three panel groups if C and B both change |
| --- | ---: | ---: |
| 11 + 6 | −12 mm | 80 mm |
| 12 + 7 | 31 mm | 117 mm |
| 11 + 7 | 87 mm | 61 mm |
| 12 + 6 | −66 mm | 26 mm |

Subtract the existing 2.52 m panel and 106 mm slab from each successive turn height difference. Negative values mean overlapping solids. These small construction margins are separate from walking headroom. Along the existing turns at station 56.68 and x ±0.59, ±0.79 and ±1.03 m, the smallest exported floor-to-overhead distance is 2.551 m. Keep both C and B under review as a pair.

On 14b compare crops from (7640, 9450) for C and (7615, 7824) for B. At local columns 485–525 a heavy band occurs at C rows 211–227 and B rows 264–275. Both flights show separate up arrows. In the A crop from (7615, 6250) the same area has a much thinner line around rows 253–256. White Star’s C and B details also show a divided centre with posts. This supports testing a divider on X055 and X058. The post ornaments remain unknown. A single axis through the stair would obscure that distinction.

Before adding a divider, replace the centreline walks with offset lanes on both hands. Include X053–054 up from D, X055–057 through B and X058–060 through A. Check 302 prints every affected raw trace index if `output/paths34.json` exists. Recheck the markers and the combined walks after a rebuild. Do not reuse the D lamp for these flights without evidence.

## Two origins at the forward C wall

Use a 1,040 × 1,000 crop from (7690, 9160) on 14b. The bow points right. The visible wall at local column 800 runs across the entrance hall. Two passage marks flank it. The aft end of the service block is near 839, leaving a narrow transverse passage between the block and wall. The C-34 and C-35 entrance marks are near columns 804 and 800. They are on almost the same line as the wall.

* [Break registration](sprint269.md) gives station (10507 − full column) × 198.9582 / 7997. The wall is at 50.18 m, the service block at 49.21 and the casing near full column 7858 at 65.90.
* On White Star’s C detail the gate, turn and wall are near columns 547, 376 and 681. Anchoring the first two at 53.40 and 57.76 gives 49.98 m for the wall. The next line is near 719, giving about 0.97 m of passage. Six chair-like symbols face the gates near column 658. The print supports the grouping. The exact chairs, covers and dimensions are unresolved.
* [Cabin registration](sprint261.md) gives 27.195 + (1285 − 370) × 20.805 / 914 = 48.02 m for that same wall. The current gates X416–417 and entrances X466 and X484 are all at 48.00. Moving all four to 50.05 while retaining the after partitions would leave just 400 mm in C-34 and 520 mm in C-35. Preserve the outer rooms and their branch and hull controls until a joint fit is possible.

A possible interim fit keeps the outer rooms and tests **only** an inner screen at 50.05 m. It creates a two-metre stagger that neither drawing shows. Preserve the existing 5.8 m alley centres and keep the route past X485 at 51.51 clear. Use a 0.92–1.00 m transverse passage near 49.48. Reconciling the gap forward of this requires the service spaces C127–128 and C164–165 and their doors X429, X471, X479 and X489. Check C091, C133, C111, C153 and the four branch entrances X465–466, X484 and X486. Eliminate duplicate floors inside C017 if any reservation grows. The two after thresholds X338 and X339 remain at 65.80.

The trial adds a screen and six chair footprints to the collision check. Sixty walks pass, covering both directions at 1×, 3× and 6× to the three lift approaches, behind the screen, and via the outer lanes from D to A. The screen, chairs and new divisions are absent from the actual export. This proves space for the routes tested, without resolving the historical fit or furniture.

## Openings at the ceiling

The C lift block ends at 2.705 m and passenger walls at 2.720 m above local C. B is at 2.7432. The wall faces and B surface interpolate camber over different spans. Horizontal probes at 1 mm increments give slots of 30 mm at (x 2.44, s 48.05), 38 mm at (0.66, 53.40) and 36 mm at (3.78, 65.75) relative to the nominal B height. A ray 16 mm below B at x 0.66 from s 53.08 reaches about 61.00 through the lift crown.

Test visibility separately. Aim from 1.15 and 1.65 m above C at a point 4 mm below B on the far face of each wall. The front partition passed 41 of 79 seated and 77 of 79 standing rays beyond its far face. The aft partition passed 207 of 279 and 228 of 279. No such eye ray passed through the whole 2.2 m depth of the lift bank. These targeted rays identify a construction gap. They do not predict its visual prominence or prove a view to the sea. A closure strip fitted to the actual underside of B should stop before the open well, without raising any floor or masking a passage.
