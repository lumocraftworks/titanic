# Study 337 · D Deck entrance arches and the after wall of D-34 to D-37

Start at **D Deck · Port arch from the lift landing** (DARCH337). Walk through the arch. Turn forward for the port alley or continue outboard to the gangway doors. Two different openings connect each entrance to the Grand Staircase. The new one is beside the lifts. The existing opening is farther aft beside the stairs. The doors in the side of the ship remain shut.

![Plan of the new cabin line, lights, entrance arches and lift landing](plan-337.svg)

## Which side of the wall?

The [White Star Line plan of Titanic, circa 1912](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) places two lights in each outer room. The central baths end on approximately the same line as the cabins. Follow the transverse partitions in [Love Collection L2021.003.002, photograph 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg) past both alleys and compare the [room tracing](spaces/d291.csv) and [shell marks](spaces/d291-lights.csv). The numbers of the outer rooms rely partly on sequence.

We fitted the common line at **48.69 m aft of the forecastle break**. The previous wall at 48.00 left lights 540 and 543 in the entrances. Their shell stations stay at 48.20 and 48.25. D-36 and D-37 retain their lights at 46.40 and now have the second pair with straight sleeves and cabin rings. PORT250 looks out of D-37.

The evidence supports which rooms the lights serve more strongly than it fixes the station. The [14 fits from study 334](spaces/return334.csv) preserve the disagreement.

| Registration | Port, m | Starboard, m |
| --- | ---: | ---: |
| Lift gate to stair turn, extrapolated forward | 47.998 | 48.119 |
| Two nearest shell lights | 48.650 | 48.910 |
| [Comparative D plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) | 48.655 | 48.655 |
| Full run of shell lights | 48.920 | 48.980 |

On the comparative plate at 6,600 px width the common bulkhead is near column 4454. The [publisher's caution](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) matters here. That sheet also shows a small stair in the port entrance absent from this White Star print. We have kept that stair out of the reconstruction pending better evidence.

The 337 fit balances two constraints. The starboard frame reaches 48.25 + 0.337 m. Allow another 50 mm for the half thickness of the wall. The wall axis must then be aft of 48.637. At the other extreme, moving the fitted dressing partition aft with the wall brings it into the port frame near 48.745. The selected station leaves 53 mm at the starboard wall and 55 mm at the port dressing partition. These are model clearances. Even three pixels on the print represent about 50 mm. The shell fits in [study 291](sprint291.md) have substantially larger residuals.

## Which way do the arches face?

On photograph 6, bow right, the labels **Arched Opening** straddle the lines parallel to the alleys. The alleys themselves open directly aft into the entrances. The previous low rectangular heads across the alleys have come out.

Use the original 6,000 × 4,000 photograph, with columns from the left and rows from the top. Take the [lift gate](sprint297.md) at column 1256 as 53.40 m. Interpolate from the fitted cabin wall to that gate using `48.69 + (wall − u) × 4.71 / (wall − 1256)`. This local interpolation depends on the chosen wall. It cannot independently establish that wall.

| Side | Wall column | Arch columns | Row | Step column | Fitted print span, m | Step, m |
| --- | ---: | --- | ---: | ---: | --- | ---: |
| Port | 1567 | 1511 to 1353 | 1678 | 1293 | 49.538–51.931 | 52.840 |
| Starboard | 1560 | 1508 to 1353 | 2344 | 1286 | 49.496–51.897 | 52.935 |

The openings span **49.50 to 51.90** along the inboard alley walls. The screens turn outboard at 52.90. The [study 299](sprint299.md) transverse scales place the ink near −5.58 and +5.42 m. We retained the existing alley axes of the inboard partitions at −5.51 and +5.42 m. The plan supplies no elevation. The model uses a shallow parabolic head rising from 2.14 to 2.55 m. Jamb depth, profile, spring height and finish remain estimates. The after screens stay at ±7.60 m. Reading their more outboard lines directly from the print would move them toward ±8.8 m and into the existing reception doorways. The rear part of the entrances needs a separate registration.

## What moved together?

* D-34 through D-37 now have 3.615 m of clear length. Their entrance doors and [study 332](sprint332.md) furniture rules stay in place. The longer fit moves the furniture. The narrowest calculated sweep margin is 8 mm. Pillow ends, exact cabinet widths and hinge hands still need evidence.
* The central reserve D011 remains closed. The shortened public floor area starts at the shared wall, with the original bearing slab retained underneath. Matching strips 110 mm wide close the outer floor and soffit gaps. Short fascias close the 49 mm slots exposed above the shortened entrance screens.
* X1226 and X699 connect the two alleys to D012 and D014. X1665 and X1666 lead inboard to D013. The shell doors at 51.50 and 55.10, X350 and X353 at 56.95, the lift bank and the divided stair keep their previous positions. Feedback now records the room in stepped returns as well as in each main rectangle.

## Checking this fit

Change `RETURN` in `exterior/tandem331.py` for the wall and `ARCH` and `STEP` in `exterior/forward299.py` for the screen study. Rebuild the geometry, atlas and walking survey together. The reference tests pin this fit so a change needs a corresponding evidence review.

* `node viewer/check-334.mjs --mesh` preserves the earlier comparison and samples the rebuilt slab at 80 positions, including all ten previously unsupported points.
* `node viewer/check-337.mjs` checks both print registrations, 52 arch sections, ten ceiling edges and 90 two-way rays through the four D lights and the E light below. It walks from inside the four gangway doors to C Deck and back at 1×, 3× and 6×.
* Checks 291, 297, 299, 331 and 332 cover the shell rays, divided stair, cross passage, cabin entries and furniture approaches. `node viewer/test-comments.mjs` exercises capture, attachment and replay from the forward return of the lift landing.
