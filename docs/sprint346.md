# Study 346 · D-41 and the upper racquets stair

Start at **RACKETS**. Face forward down the flight, turn slightly inboard on E and descend to the F gallery. To find D-41 instead, turn starboard at the head and go forward along the alley. **D41** starts inside the cabin. The private door is separate from the stair.

## Repeating the trace

Use the [White Star print in the Vincent M. Love collection, L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/). In [image 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg) inspect columns 2954–3285 and rows 2201–2344 of the 6000 × 4000 image. Bow right, starboard down. Apply the starboard solution of [study 291](sprint291.md) with s = 74.77324 − 0.01653399 u aft of the forecastle break and x = (v − 2015) / 60.66 to starboard, in metres. The following are approximate readings. Extra digits identify adjustable model controls.

| Edge | Image coordinate | Registered m | Fit m |
| --- | --- | ---: | ---: |
| D-41 forward and aft | u 3285, 3078 | 20.459, 23.882 | 20.365, 23.830 |
| Inboard and alley | v 2201, 2344 | 3.066, 5.424 | 3.020, 5.420 |
| Door centre | u 3148 | 22.724 | 22.580 |
| Visible stair cut and crossway | u 3131, 2954 | 23.005, 25.932 | 23.067, 25.880 |
| Stair partition | v 2276 | 4.303 | 4.220 |
| W projection | u 3047, v 2241 | 24.394, 3.726 | 24.430, 3.688 |

The leaves and their frames must clear the step in the wall. This fit brings the entrance 144 mm forward of the printed estimate. The numbered berth lies inboard, the stippled settee opposite, W.B. inboard of the stepped corner, W in its own small projection and D.T. forward. The key allows a second berth. Only the printed single is fitted. Bed head, furniture dimensions, mirror, hinge, opening width and hardware are interpretations. The short recess beside W is open to the cross passage in this fit. A dark division on the comparison sheet might instead close it.

On the [comparative D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) at 6600 px width, columns 5005–5065 give about 25.84–23.36 m using 92.06 + (3405.69 − u) × 0.9144 / 22.08461. The stair is beside the transverse passage on both sheets. The forward ends differ by about 0.35 m. Inspect the [E sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) near columns 4960–5140 and the [F sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) near 5070–5250 at the same image width. The stair symbols are staggered. The sheets have different registrations and the [collection cautions about attribution](https://titanicverein.ch/titanic/bauplane-olympic-titanic/). [Wheat, 11041–11051](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat02.php) discusses the starboard stair and bulkhead at F. He gives no D landing dimensions.

## What changed

X102 used to repeat the lower flight directly overhead at x 3.98, s 16.65–19.92. Its new axis is x 4.80, from s 22.10 to 25.88. Four low treads run beneath D-41. The first riser clears the raised edge over the F passage. The 15 risers, 1.04 m stair width and E turn are fitted. X103, the gallery route and the independent E passage remain separate from this adjustment. No new doorway through the F bulkhead is assumed. See [study 33](sprint33.md).

X700 now marks the landing to D008, X1596 the landing to D084, and X1667 the D-41 door. D009 and D065 still share only the guessed X1086 at s 18.33, x −5.51. That point lies inside the forward bank. Neither this stair nor D-41 supports a transfer into those reservations. Follow the printed P4/S4 cross passage near s 19.9 and the D-40 doorway instead.

Run `node viewer/check-346.mjs` after exporting and rebuilding the atlas. It checks both registrations, the stepped plan, five fittings, moving door, 36 manual and guided walks and 342 floor and overhead probes. The least sampled headroom was 2.158 m. Studies 33, 291 and 299 also test the stairs and approaches, 15 nosings and the route graph. These checks establish clearance at sampled points only.
