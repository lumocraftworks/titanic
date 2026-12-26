# 424 · Matching the forward E Deck cabins to the side lights

**The first branch belonged one opening farther aft.** The model at study 420 placed it at 18.18 m. This study corrected the [light assignments](spaces/registration424.csv). Moving that branch alone would have put two beds through a wall and one through a bunk and washstand. [Study 428](sprint428.md) has since rebuilt both branches together at 19.90 and 28.10 m. The diagram, conflict measurements and ledger below preserve the earlier model for comparison.

![Twenty marks, four matching pairs and a comparison of the live room extents with two proposed branches](plan-424.svg)

## Why the longer run changes the answer

On the [White Star passenger plan, Love collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), open [photograph 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) at 6000 × 4000. Crop 1500 × 330 pixels from (2320, 3220). Bow is right. Read the dark trapezoids across the shell strip from right to left, using their approximate horizontal centres in full-image coordinates. Ignore thin dividing strokes. At column 3142 the stroke touches the symbol. The ledger records the chosen readings so others can challenge them.

Three single marks followed by two close marks repeat four times. Adjacent marks within a pair are 32–44.5 pixels apart. Every other spacing exceeds 59 pixels. The [starboard opening register](../exterior/openings.json), derived from [Bob Read’s profile](https://titanic-cad-plans.website/titanic-plans/) using the [model datum](skin.md), gives pair spacings of 900 or 950 mm. These are comparative model positions. Neither plan establishes exact yard offsets.

| First mark at station | Paired spacings matched | Root mean square error |
| ---: | ---: | ---: |
| 16.25 m, as in [study 413](sprint413.md) | 0 of 4 | 385 mm |
| **18.05 m** | **4 of 4** | **155 mm** |
| 19.90 m | 0 of 4 | 407 mm |
| 21.70 m | 0 of 4 | 445 mm |
| 23.55 m | 0 of 4 | 457 mm |
| 24.45 m | 0 of 4 | 385 mm |
| 26.30 m | 3 of 4 | 229 mm |

Each row uses the same twenty marks and a fresh least-squares line against twenty consecutive starboard lights. The preferred line gives station in metres as 33.8725 − 0.0243404 × (column − 3058.975). Its largest residual is 370 mm. Moving any one mark by three pixels in either direction leaves the same choice. Fitting only the last fifteen marks predicts the first five at 18.060, 20.059, 21.828, 23.815 and 24.603 m. This checks sensitivity within the same source. Perspective, plan distortion and incorrect or omitted profile marks remain possible.

The [study 420](sprint420.md) entrance strokes span 32–33 pixels. The longer scale gives 779–803 mm instead of 683–704 mm. The narrower 710 mm pitch still passes its walking tests, which establish only that the existing model is traversable.

## An independent check on the divisions

Render the [comparative E plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) at 26,000 pixels wide. Inspect 1250 × 770 pixels from (18750, 2230) and 1600 × 830 from (17680, 2240). The [stair controls](sprint405.md) give station = 13.36 + (20680 − column) × 2.88 / 270. This scale uses neither the White Star marks nor the hull sequence. The sources may share earlier drawings. See the [publisher’s notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/).

| Feature | White Star column → m | Comparative column → m | Trial station |
| --- | ---: | ---: | ---: |
| Forward limit | 3748 → 17.10 | 20428 → 16.05 | Unresolved |
| First branch | 3624.5 → 20.11 | 20123 → 19.30 | 19.90 m |
| E-3 and E-5 division | 3458 → 24.16 | 19720 → 23.60 | 24.00 m |
| Second branch | 3286 → 28.35 | 19327 → 27.79 | 28.10 m |
| E-7 and E-9 division | 3124 → 32.29 | 18916 → 32.18 | 32.225 m |

The proposed branches use single light centres. The divisions use the midpoints of the two nearest pairs. In the [1911 account immediately after figures 109–111](https://www.encyclopedia-titanica.org/passenger-accommodation.html), the inner tier receives daylight through extensions to the ship’s side. The repeated narrow ends on the plan support that arrangement. The trial assigns 23.55 and 24.45 to E-3 and E-5, then 31.75 and 32.70 to E-7 and E-9. The 300 mm light at 16.25 remains unassigned. Preserve the gangway wall at 15.7656 m while investigating that space. The arrow below the White Star cabin bank belongs to the berth caption and supplies no station control.

## Is there a door from E-3 to E-5?

Crop 190 × 280 pixels from (3350, 3210). At full-image column 3458, a break around rows 3357–3388 lies between the narrow projections. A similar break appears between E-7 and E-9. The apparent 31 pixels would span about 755 mm. On the comparative drawing the same division at column 19720 is continuous, without a triangular door mark. The period account discusses connecting doors generally. **Keep this opening under review.** The main route to E-5 comes from the next branch.

## How to rebuild without closing the alley

1. Keep the [fitted beds](sprint416.md) full length. A simple 1.72 m translation crosses the entire 74 mm forward wall of R36-128 with both after beds. E-4’s outer frame also overlaps the provisional bunk by 741 × 640 mm and the washstand by 419 × 314 mm in plan. Replace those provisional fittings and the four direct alley doors as a group. The last door, at 32.1625 m, spans the proposed division.
2. Trial 800 mm centres between the partition walls at 19.50/20.30 and 27.70/28.50 m. Retain the existing opening centres in the hull. Rebuild the angled returns to the four paired lights and revisit the [21.70 m sleeve](sprint259.md). The first branch serves E-1 through E-4. White Star’s second branch serves E-5 and E-6 forward, E-7 and E-8 aft. Each of those four cabins shows positions 1/2 together and 3 separate. A printed berth provision alone cannot establish occupancy or class allocation.
3. Preserve the E-1 through E-4 records. Replace the placeholder R36-128 and estimates R36-129 through R36-131 with the second group, then refit the forward limit of R36-132. Reconcile E042, E043, X1757 and the direct-door schedules with the [inquiry’s passage totals](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php). Test each side light from its assigned room, all door sweeps, straight returns and all four approaches at 1×, 3× and 6× before accepting the new geometry.

Run `node viewer/check-424.mjs` from the project root. Add `--write` to regenerate the drawing and ledger. The check compares the transcribed readings with the live register, holds out each group of five in turn and measures the conflicts against the [archived study 420 footprints](../viewer/branch420-baseline.json). It also checks the adopted branch axes and divisions against the current model.
