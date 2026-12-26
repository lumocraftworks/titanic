# 486 · C Deck door grips and furniture

[Open the starboard linen press](https://rmstitanic.app/explore/?start=LINEN486). The entrance leaf now passes the end of the shelving. The two smaller cupboard doors inside can also open. In [C-38](https://rmstitanic.app/explore/?start=C38), inspect the grip as the door comes to rest beside the foot of the outboard bed.

![Three port bedrooms beside the crossing and a separate starboard linen space, showing door arcs and the original and revised furniture edges](plan-486.svg)

## What the plan fixes

Use [National Archives exhibit 14b](https://catalog.archives.gov/id/5722336) and [the page 2 scan](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), bow right.

* At (7730, 9070), crop 650 × 1100 pixels. The passage across columns 457–494 separates C-38 and the bath from the singles. Retain the [study 265 crossing](sprint265.md) and X467, X490 and X491. The [1911 Shipbuilder illustrations 109–111](https://www.encyclopedia-titanica.org/passenger-accommodation.html) support a pair of lowers with a folded upper by comparison with other cabins. Both lowers in C-38 retain their length and the folded upper remains on the inboard side.
* At (6565, 9770), crop 300 × 224 pixels. The division near row 107 separates linen from a bath reserved in [study 115](sprint115.md). Keep the full 1.18 m shelving run against the aft wall and align its inboard end with the cupboard at x 5.36 m. The bath reservation ends at x 5.26 m. The entrance mark remains unclear. X647 is still provisional.

These are clearance adjustments within the current room boundaries. The plan does not resolve the millimetre offsets, grip projection or exact shelf length. The [alternative boundaries in study 358](sprint358.md) would require another check of the beds and heaters.

## What the moving meshes showed

Each measurement includes the two grips and both faces of the door. The previous clearance test in [study 265](sprint265.md) sampled a line with a 40 mm allowance. It missed the grip at the foot of the bed. The linen door also passed the walking test while cutting through the shelf.

| Entrance | Earlier fit | Correction | Minimum sampled gap |
| --- | --- | --- | ---: |
| C-38 | Contact at 89° | Move the outboard bed 30 mm toward the lining | 13.4 mm |
| C-40 | 2.4 mm gap | Move the bed 15 mm toward port | 16.7 mm |
| C-42 | 2.4 mm gap | Move the bed 15 mm toward port | 17.0 mm |
| Starboard linen | Contact at 4.5° | Move the shelving 390 mm inboard | 71.0 mm |

All four pieces retain at least 20 mm to the nearby fixed geometry, excluding the supporting deck. The cupboard doors clear the revised shelving by at least 203 mm. Even with the entrance and cupboard moving together, their hinge radii leave more than 43 mm of separation.

## Repeat the checks

Run `node viewer/check-486.mjs`. It uses the exported geometry and viewer pivots. The check replays the old offsets in memory, keeping the present adjustment of the feet to the deck. It compares every moving leaf with the registered fittings in its reach at half-degree intervals from closed to 90°.

| Door group | Leaves | Outside reach of audited fittings | Sampled poses |
| --- | ---: | ---: | ---: |
| C Deck rooms and connections | 282 | 15 | 48,327 |
| Second-class cabins on D, E and F | 121 | 3 | 21,358 |

No sampled position came within 10 mm of an audited fitting. The test includes the modeled beds, washstands, cabinets and their associated trim in the selected groups. Cupboard fronts are closed during the general check. Only the linen press also gets a simultaneous movement check. An empty search region can indicate missing furniture. This audit cannot establish room completeness, clearance of every wall, or the original hinge hand.

Repeat checks 115 and 265 for walks in both directions, 86 for fixture approaches, 121 and 183 for the baskets and heater positions, and 395, 399 and 403 for shared fitting delivery.
