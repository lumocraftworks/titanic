# E Deck cabin lights and the G Deck stair room

**Update from [study 501](sprint501.md).** Four starboard washstands have moved. Lights 1740 and 1755 now run straight, and 1776 and 1828 have open linings. The register and tests reflect those changes. The text below records the earlier layout.

[Look through light 1842 in the port cabin](https://rmstitanic.app/explore/?start=EPORT485). At standing height the centre of the pane is clear. Sit and aim near the top, about 120 mm above centre, for a much narrower view. The vertical scan found 269 clear samples standing and 43 seated.

**All 18 E Deck lights in this study have a standing view. Eight also have a seated view.** The two newly lined openings beside the forward G Deck stair pass a different test. Light passes through both, but the aisle brings the viewer too close to line up at the tested standing and seated positions.

![Plan strips of the aft port and starboard E rooms and profile symbols beside the forward G stair](plan-485.svg)

## What the evidence supports

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places third-class accommodation aft on E Deck. [Steward Hart’s testimony](https://www.titanicinquiry.org/BOTInq/BOTInq09Hart01.php), especially questions 9853–68 and 9882–85, describes the range of berth counts in his section. The [comparison plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) places sanitary spaces outboard of six-berth rooms between bulkheads M and N. We kept the five lights beside R36-117 through 120 on hold because [the earlier study](sprint393.md) could not settle which rooms reached the side there.

The [profile survey](skin.md) supplies estimated exterior centres and diameters from [Bob Read’s starboard sheet](https://titanic-cad-plans.website/titanic-plans/) and [port sheet](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf). We preserved all exterior positions. The cabin numbers below are [model identifiers](sprint135.md). A [period illustration on page 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) supports the washstand type. Its position in any particular room remains uncertain. R36-127 still needs a framing check because the minimum sampled hull margin is only 153 mm.

| E Deck group | Standing views | Also seated |
| --- | --- | --- |
| Starboard R36-160, 161, 163 and 165 | 1740, 1755, 1764, 1796, 1839 | 1740, 1755, 1764, 1796 |
| Port R36-121 to 124 | 1827, 1838, 1842, 1853, 1861, 1868, 1871, 1879 | 1827, 1842, 1861, 1871 |
| Port R36-125 to 127 | 1889, 1899, 1901, 1910, 1921 | None at the tested positions |

## Six inclined recesses

Twelve E Deck openings run straight through the lining. We angled six to clear existing fittings or partitions. These offsets are estimates from the model, pending a yard section through the actual lining.

* At 1740 and 1755 the inner rim moves forward 50 and 120 mm respectively. The centres then sit 525 mm from each washstand centre. The 327 mm rail half-width and 170 mm rim radius leave about 28 mm between them.
* At 1838, 1853 and 1868 the inner rim moves forward 120, 70 and 20 mm. At 1899 it moves aft 120 mm. Each centre then lies 230 mm from the partition axis. After allowing for the half-wall and rim, about 27 mm remains.
* Three further starboard positions, 1776, 1828 and 1850, would need offsets of 240, 280 and 220 mm with the current room fittings. We left those walls intact for a review of the layout.

## Two circles and a double crescent

In [the stair room](sprint484.md), the smaller circles at stations −3.10 and −1.40 m align with the stepped wall. At 1.40 m above the deck, an inspection ray sees through 142 and 156. The viewer offers 1.15 and 1.65 m eyes. Neither produced a clear sample at those two positions.

A third opening, 131 at −4.75 m, already had a recess from [study 246](sprint246.md). When the cabin moved outboard the former 6.960 m mouth ended behind the new lining. We moved its rim 113 mm outboard to 7.073 m and retested the opening from the room side. The earlier opening at 121 still serves the landing at its original depth.

The larger symbol between them at −2.25 m resembles the [paired crescents at 14.40 m](sprint473.md). Until a legend identifies it, the exterior glass proxy at 151 remains provisional and the inner wall stays solid. Moving the lining outboard brought it within the one-metre shell test. All 18 directions and sample positions combined still register both wall faces.

## Checks on the exported model

Run `node viewer/check-485.mjs` for the [measured sightlines](spaces/sightlines485.csv). It checks 1,554 rays in both directions combined, 756 rim positions including the retained 131, hardware against furniture triangles, and the viewer start. Each eye scan samples a vertical line at 1 mm intervals from 150 mm below to 150 mm above the pane centre. A zero applies only to the recorded eye and aim line.

The 26 E Deck positions passed 234 round trips at 1×, 3× and 6× speed and 20, 30 and 60 frames per second. Each trip targets the door from both sides and tests the occupied floor during all four swings. The 936 swings contributed 37,440 clearance samples.

The [original lining survey](spaces/lining433.csv) reached 2.25 m inboard. Three lights, 1827, 1889 and 1899, were deeper than that. Seventeen of the 20 openings therefore remove earlier flags. The 113 outstanding observations include 62 with matching original room planes and the unresolved symbol at 151.
