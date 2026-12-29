# Study 288 · D Deck hospital and service windows

[Study 613](sprint613.md) now fits the surgery stair at the C opening. It changes the inboard part of the D ward divider and X819 approach, retaining the outboard division and all light positions below.

## The ward divider

Stand inside [D081](https://rmstitanic.app/explore/?start=WARD) and look aft along the starboard side. The light at station 150.55 m had clear glass on the outside. Inside, the end wall between D081 and D043 met its centre. The [study 275](sprint275.md) survey held this opening while extending twelve neighbouring sleeves.

The [British inquiry, D Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places hospital and attendant rooms to starboard beside the service spaces, ahead of the second-class dining saloon. The [comparative D plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf), 6,600 px wide with the bow right, shows two outboard infectious compartments at this end. Inspect a 470 × 271 px crop from (1790,556). Their common division is near full column 1928. The second-class dining boundary is near 1853, varying several pixels across the ship.

Use the local [study 24](sprint24.md) scale and keep the model's 154.69 m saloon face. For each full column subtract it from 1853, divide by 24.25 and add 154.69. This gives 151.597 m at the last outboard division. Use **151.60 m**, leaving at least 510 mm between the fitted wall face and the closest of the two neighbouring lower collars. Extend the existing sleeve for ID 1613 to the interior lining at x 12.865 m. The lip stands 8 mm inside the room. No change to the outer shell mark or glass. Keep X1494 and X819 and centre the two existing beds in their respective bays.

The division is relative to the present saloon. The [frame fit](sprint270.md) instead projects column 1928 to 153.24 m, with a second-class boundary [farther aft](sprint283.md). Neither fit settles the full hospital arrangement. Keep D081 as a broad side ward and D043 as isolation. The [medical plan comparison](https://www.aquietsea.org/pdfs/THE%20BONDS%20OF%20SERVICE.pdf#page=13) distinguishes several wards, infectious accommodation and sanitary spaces. The four outboard beds in the model indicate use only.

## Why a second compartment and the surgery stair remain open questions

* On D a further line at column 1994 projects to 148.876 m. A 90 mm partition there would overlap the retaining lip of ID 1594 at 148.70 m by about 57 mm. A trial at 149.00 m clears the lip by 67 mm but would still leave a narrow return near column 2013 and the medical stair unresolved. Reserve a possible subdivision of D081 from 149.00 to 151.60 m. Do not infer a new through door.
* On C, [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) at 13,249 px shows a down stair by the surgery. Inspect the 320 × 316 px area starting at (4190,9880). With the [study 267](sprint267.md) end controls, tread marks near 4290–4368 project to 154.16–152.23 m. That station range contains the current X573 surgery door at 152.60 m.
* The D stair symbol between columns 1921 and 1992 projects locally to 151.89–148.96 m. At x 9.20 m that footprint crosses the berth against the after wall of C-93. The [Beveridge plans reproduced in figure 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13290243/pdf/#page=5) are a further comparison for the vertical arrangement. The stair symbols may show different portions of a flight. Reconcile the upper landing, surgery entrance, C-93 berth, lower access and the two outboard wards before cutting either deck. There is no new stair or extra connection in this study.

## Furniture in front of the glass

The [D plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) places the salad and glass spaces at opposite sides near the end of the first-class pantry. Compare the small labels around columns 2585–2660 on both sides. The [1911 account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) identifies a port bakery immediately abaft the kitchen and describes water-tube ovens. The drawing and account establish functions and general positions. No furniture plan consulted fixes the direction of the oven fronts, the number of doors, shelf lengths or tap location. The following placements prioritise the [profile openings](skin.md) over earlier illustrative furniture.

| Location | Inspection correction |
|---|---|
| [Salad pantry](https://rmstitanic.app/explore/?start=SALADS), IDs 1349 and 1355 | Keep the worktop. Set the upper rack aft of the stack at 123.10 m, from 123.42 to 124.33 m. Four bowls remain in place of six. |
| [Glass pantry](https://rmstitanic.app/explore/?start=GLASS), IDs 1354 and 1356 | Split the rails and shelves around the same stack. The forward section spans 121.81–122.78 m and the aft matches the salad rack. Keep fourteen stems, four forward and three aft on each tier. |
| [Pantry scullery](https://rmstitanic.app/explore/?start=SCULLERY), ID 1397 | A tap clipped a single near-edge ray at station 126.896 m. Move it 200 mm aft on the same basin. |
| [Bakery](https://rmstitanic.app/explore/?start=BAKERS), IDs 1510, 1512, 1526 and 1528 | Move the three oven cases from the side wall onto the transverse return forward of the door. Use a 3.04 × 1 m base at x −11.62, station 138.79 m. The six panels face aft. Two short supports connect each handle to its panel. This keeps both levels of the two stacks clear. The six fronts are a working arrangement separate from the nineteen main range ovens. |

## Verification

Regenerate the atlas, access markers and paths after Blender export. Run `node viewer/check-288.mjs` for the medical and adjacent stair comparisons, six room approaches in both directions at three speeds, both faces of the ward divider, six oven fronts, twelve handle supports and the contents of all three shelf runs.

For each of 85 D side lights between stations 107 and 154.68 m, cast nine rays across the opening and 32 more at 88% of its fitted radius, then repeat from outside. The inboard plane is 11.70 m off centreline. Use the reduced 174 mm radius of [study 245](sprint245.md) at ID 1543. Repeat from standing height at all ten corrected lights and seated height at the six lower ones. Four positions at station 107.55 m still have steel behind them. The clinical and furniture corrections give no evidence for changing those openings.

Repeat checks 244, 245, 254, 275-medical, 275, 47 and service48. The last two cover the existing closed doors, inspection starts and routes. The linked trial in 275 now moves the ovens with the forward bakery partition.

The rebuilt model passed 6,970 two-way sightlines with 81 clear openings and the four expected steel barriers, 16 eye rays, 36 directed walks, both divider faces, all six panels and twelve supports, and eighteen bowl and stem profiles. The thirteen medical sleeves passed 858 separate aperture and rim probes. All adjacent checks listed above passed on the same export.
