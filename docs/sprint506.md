# 506 · Chart house locker

[Stand in the chart house](https://rmstitanic.app/explore/?start=LOCKER506) facing aft. Open the locker front next to the table, then the one beside the port wall. They turn independently. The outer front now stops at 80° to keep its lever clear of the wall. The inner front opens through 90°.

![Chart house locker, plan of the two independent swings and the two pivot stations](plan-506.svg)

## What the plan tells us

The [Boat Deck strip on exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), [National Archives 5722336](https://catalog.archives.gov/id/5722336), labels the chart house to port of the pilot room. On the 13,249 × 11,481 scan, look at columns 9190–9555 and rows 4780–5160 with the bow to the right. The wheelhouse lies forward and the fan trunk aft. Compare [Read’s chart room window study](https://rms-titanic.fr/otb/glossaire/titanic_chart_room_windows.pdf) with [study 32](sprint32.md).

Those references establish the setting. The locker position, shelving, hinge dimensions and opening stops remain estimates. [Study 50](sprint50.md) paired the two handles and retained the shelf divider. Here we kept the 1.16 m case, its two 510 mm fronts, all three hinge barrels on each front and the chart table.

## Where the movement went wrong

The viewer rotated each front around a line 105 mm aft of its hinge barrels. This made the hinges move with the panel. The inboard front cut into the chart table at 50.5° in the earlier fit. The room door model used for the stationary frame also put the sill, head and uprights in the path of the locker panels.

The revised pivot passes through the three barrels at station 29.795 m. The closed opening stays at 29.900 m. Each half of the fixed frame now spans 580 mm, with a 4 mm sill and 23 mm upright. A second check found that the outer lever would strike the port lining at 84° even after the pivot correction. The 80° limit is a fitted operating angle. We have no evidence for a particular stop mechanism.

## Verification

Run `node viewer/check-506.mjs` after export. The check assembles the shell, bridge and streamed trim into 500 moving triangles per front. Replaying the old axis against the table and the unrestricted outer turn against the wall reproduces both contacts. The first-contact angles are sampled every half degree. The smallest sampled gap between the revised inboard front and the table is **64 mm**.

The [angular clearance check](sprint502.md) covers the revised arcs against the case, frame, table, fan lights and port lining. The 1,878 midpoint tests bound clearance above 10 mm throughout both movements. The two hinge radii also leave independent room for the fronts to pass each other. The visitor stands outside both swept cylinders with a 210 mm body allowance. Six visits at 1×, 3× and 6× test seated and standing aim, independent opening and closing, and the rendered vertex positions through every turn.
