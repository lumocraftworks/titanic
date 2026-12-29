# The return between No. 2 hatch and the crew hospitals

[Stand under the forecastle](https://rmstitanic.app/explore/?start=RECESS616) and look across the well. On each side a door leads forward to the crew passage. Two guarded lights face aft. [Look back from the port hospital](https://rmstitanic.app/explore/?start=MEDPORT) or [try the starboard room](https://rmstitanic.app/explore/?start=MEDSTBD). You can cross the well here with both doors shut.

[Study 611](sprint611.md) found a wall through the trial position of No. 2. Moving that wall as one piece would also move both third-class stair entrances. The plans instead show three different depths. The passenger entrances keep their original line, the hospitals step forward once, and the crew doors step forward again.

![C Deck plan of the stepped hospital front, two separate crew doors, and the route ahead of the hatch](plan-616.svg)

## Reading the evidence

On the 13,249 × 11,481 scan of [court exhibit 14b, C Deck](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), crop 465 × 590 at (10422, 9390). The bow points right. The two hospital labels, rounded corners, surgery and galley store are legible. The well break runs near column 87. The hospital front is near 118, both crew doors near 158 and the forward hospital partition near 212. With the overall ruler from study 611 these are about 0.76, 1.75 and 3.08 m forward. A few pixels change a result by several centimetres. The [comparative C plan](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) repeats the steps. Its internal divisions differ, so the court labels take priority.

Use [Bob Read’s sheet 7](https://titanic-cad-plans.website/wp-content/uploads/2026/06/Titanic7-website.pdf) at 288 dpi. In an 850 × 1170 crop at (19860, 5350) the break, face and doors lie near columns 208, 274 and 341. The scale here is two pixels per inch. With the [frame table on sheet 9](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic9-website.pdf), the two steps fit one and two 33-inch spaces forward of 101 F. These are modern reconstructions. The court sheet supports the shape and approximate depths.

In the same sheet’s forward elevation, use 432 dpi and an 880 × 600 crop at (28920, 2170). The centreline lies at 295. The two eyes near 170 and 422 are about 42 inches each side. The height from row 502 to 300 suggests about 67 inches. The diameter across the drawn ring is about 12–13 inches. Each has three guards. The starboard door centre near 631 gives 2.84 m off centre. The court door symbols are less precise.

## What changed

| Place | Fitted geometry and limits |
|---|---|
| C011 | The forward well now includes both recessed bays and the strip under the overhang. Follow the turn at station −0.40 m. The change between the two viewer levels still occurs at zero, with no change in floor height. |
| C363 and C364 | Their front is at −0.8382 m, with an estimated 0.305 m corner radius. Each 305 mm clear light has one transparent pane through the full thickness. Guard bars and ferrules appear at close range. |
| X1467 and X1472 | Approach at ±3.59 m beside the hatch, then turn inboard to ±2.89 m at −1.6764 m. Both outer hinges swing the leaves aft. The 0.90 m opening, 0.86 m leaf and thin inspection sill retain the accessible fit. The drawn step and raised threshold need a separate climbing and door study. |
| X1469 and X1053 | The hospital entrances are opposite each other at −2.39 m. The forward partition moves to −3.14 m. The existing 1.97 m berths fit with room at each end. Their count and orientation remain estimates. |
| X1052 and X1474 | The store door moves to −3.97 m and the surgery door to −4.22 m. The store rack shortens and the examination table moves forward. The central anteroom, side openings towards the passenger stairs and exact door ironwork remain unresolved. |

[Study 45](sprint45.md) supplies the crew stairs and circulation beyond these rooms. The inboard door swings are fitted to protect the passage. No additional door, ladder or lower-deck access claim follows from the new walk.

## Clearance before changing the hatches

The hospital skin now ends at −0.7932 m. The present [No. 2 coaming](sprint546.md) begins at +0.1754 m. Its foremost small fitting reaches +0.0694 m. Translating that fitting forward by 0.1754 m in the trial gives −0.1060 m, leaving 84 mm between it and the aft edge of a 420 mm body centred at −0.40 m. This is a conservative longitudinal test. Before moving the opening, move its collision limit across the level boundary too.

Neither hatch has moved. E, F and G still impose the forward limit of +0.152 m and the E service wall the aft limit of −0.013 m. The next test is the E crossing and its service return, followed by the winches behind the [bunker grating](sprint615.md).

After export and registration run `node viewer/check-616.mjs` with and without `--shell-only`. It checks the six thresholds, four light gaps per eye from both sides, walking with closed and open leaves, 4,941 floor and clearance rays, the foremost hatch metal and the short graph route. Repeat checks 11, 29, 45, 105, 546, 611 and 615 for surrounding routes, moving fittings and the unchanged hatch controls.
