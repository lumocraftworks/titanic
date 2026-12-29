# No. 2 hold · What could someone reach beside the hatch?

[Stand on the Orlop beside the starboard frame](https://rmstitanic.app/explore/?start=WEB626). The projecting plate stops short of the working space. Walk inboard a little and continue aft under the beams. [Look up from the port side below](https://rmstitanic.app/explore/?start=BILGE626). Here the side of the ship curves inward enough that the lower plate meets the lining above your feet.

**The Orlop and the two sides of the lower hold still require three separate visits.** The revised walks follow the sides farther out. The fore-and-aft passage between the lower walks remains enclosed. Use **Viewpoints** to leave.

![Frame stations between B and C, the side webs at frame 101 and the approaches to the hatch](plan-626.svg)

## Where was the steel?

[Study 204](sprint204.md) tried uniform 36 in spacing in this compartment. The [1911 construction account](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) describes closer spacing toward the bow. The [inquiry report](https://titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) describes transverse beams and web frames. To test a local spacing, extend the [study 611](sprint611.md) keel ruler to B.

On [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), use the 13,249 × 11,481 scan with bow right. Row 3948 shows **19 intervals** from column 10327 to 10954.5. The trial scale of 850 ft between columns 1566 and 12096 gives 15.439 m. The [bulkhead schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives 51 ft or 15.5448 m.

Apply the spacing table in [Bob Read’s sheet 9](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic9-website.pdf), a modern reconstruction. Count forward from C at frame 95. Twelve intervals of 33 in to frame 107 and seven of 30 in to 114 total 15.3924 m. The largest difference from the court ruler is 128 mm before fitting the last bay. Keep C at station +6.6316 m, increasing aft. Put the 152 mm residual beside B at −8.9132 m. That local adjustment reconciles two scales. It does not establish a historical 36 in end bay.

The result places 18 intermediate frames on each level. Two of them coincide with pairs of short strokes on both views in [The Shipbuilder, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up). Use the 10,940 × 5,600 image, bow right. Take crop coordinates from the top left. Use the local B–C distance for both axes. The Orlop crop is 1260 × 760 from (8420, 3220), B and C at columns 868 and 265. The tank-top crop is 1200 × 860 from (8390, 4520), B and C at 823 and 229.

| View | Frame | Stroke columns | Stations, m | Inside rows | Clear span, m |
|---|---:|---|---|---|---:|
| Orlop | 107 | 656, 652 | −3.45, −3.35 | 131–574 | 11.42 |
| Tank top | 107 | 617, 614 | −3.52, −3.44 | 203–580 | 9.87 |
| Orlop | 101 | 467, 466 | +1.42, +1.45 | 102–611 | 13.12 |
| Tank top | 101 | 421, 420 | +1.61, +1.63 | 187–586 | 10.44 |

Four pixels represent about 0.10 m. The greatest longitudinal discrepancy against the fitted stations of −3.4268 and +1.6024 m is 0.18 m. The two views come from the same publication. Agreement supports a trial pair of deep side frames at each station. Their identity, vertical extent, 12 mm plate and 90 mm edge flat remain estimates.

On each side below, projecting the measured span onto the sloping lining puts the foot 2.36 m above the inspection floor at 107 and 1.04 m at 101. Both lie outside the floor edge. The [study 564](sprint564.md) inspection floor is high relative to the estimated tank top. Those two heights describe this model only. The closed hatch stays 1.427 m forward of the local 101–95 trial until the conflicting controls in study 611 can be resolved together.

## Was there a way down?

[Carlisle](https://titanicinquiry.org/lol/depositions/carlisle1.php) describes vertical ladder entry to a hold. [Study 541](sprint541.md) reviews the cargo regulations. Neither locates a ladder here. [Wilding’s evidence on exhibit 4-a](https://titanicinquiry.org/lol/depositions/wilding04.php) places the protected passage under this hatch. Its measured height starts at the tank top. In the present model only 1.648 m separates its crown from the closed hatch. No door appears in the passage sides on this part of Plate V.

Test 184 vertical lines 320 mm inside the four hatch edges at 100 mm intervals, leaving at least 450 mm at each corner. Of these, 142 have lower standing space. For each of the 142, try a landing 0.60, 0.85 or 1.05 m beyond the rim. Test nine foot and head positions and nine horizontal rays across the edge, at heights of 0.60, 1.20 and 1.65 m and offsets of 0 and ±0.21 m.

| Level | Lines with a standing position | Lines also clear across the edge |
|---|---:|---:|
| C | 122 | 0 |
| D | 142 | 142 |
| E | 77 | 0 |
| F | 120 | 0 |
| G | 90 | 0 |
| Orlop | 142 | 142 |

The raised rim at C obstructs the low test even where a ladder could have extended above it. Clear lateral rays on D and Orlop still leave closed covers underfoot. Vertical rays at the proposed X332 line and its mirror meet the boards at Orlop, G, F, E and D. X122 and X128 remain cargo openings. X332 remains a proposal. The tests describe the closed model. A cargo-working arrangement showing ladder fixings, removable boards and the actual lower landing would allow a separate loading state to be tested.

## Verification

Run `node viewer/check-626.mjs` against the raw export and refreshed walking graph. It checks 36 beam positions, 24 sections of the projecting plates and the sightlines from both viewpoints at two eye heights. Six paths run both ways at 1×, 3× and 6×, each at 20, 30 and 60 updates per second. The 108 trials check a 420 mm wide body to 1.82 m above the floor. Minimum sampled overhead on the walking lines was 2.415 m. The graph must keep the two lower walks separate from each other and from the [Orlop circuit](sprint601.md).
