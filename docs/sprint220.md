# Study 220 · Looking glasses

Follow **BASIN214** to C-9 and **BERTH59** to the G Deck washstand. Step sideways, crouch and return to standing. The view in each frame should move with the eye. Turn around, leave the room and revisit after the region has unloaded.

## What the references establish

[The Shipbuilder, figure 107](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/95-FirstClassSingleBerthStateroomOnADeck-500.jpg) shows a dressing glass. The [comparison in study 195](sprint195.md) distinguishes its table from the basin. [Figure 109](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/96b-FirstClassThreeBerthStateroomOnCDeck-500.jpg) informs the central glass and shelves in [C-9 and C-10](sprint214.md). The [joint brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) supports the type above the [third-class water vessel](sprint104.md).

These are comparative fittings. No evidence here establishes the silvering, precise dimensions or a complete inventory for Titanic. The [bath dressing table](sprint33.md) remains a reconstruction. Confirm additional public-room mirrors by room and wall before placing them. Keep dark panels, hull lights, glazed doors and ordinary windows separate.

## Export inventory

The Blender generator records the exposed face, direction, outline and owning mesh for each existing looking glass. The viewer applies a live surface over its backing. The Blender files and standalone GLBs keep the original physical plate.

| Family | Plates |
| --- | ---: |
| Standard washstand backs | 161 |
| Washstands with side racks | 2 |
| B Deck side stands | 2 |
| Clipped dressing glasses | 8 |
| Compact dressing glasses | 4 |
| Tank washstands | 141 |
| Bath dressing table | 1 |
| Total | 319 |

## Rendering and limits

A virtual eye reflected across each plate looks out through a projection bounded by its four edges. The near plane clips the backing and anything behind the wall. The eight-sided dressing glass uses its clipped outline. All live overlays are hidden in secondary passes to stop recursive draws. Only resident scenery can appear. A visitor without a modeled body has no personal image.

The walking view considers front-facing plates within 4 m and 1.6 m vertically. Rank by estimated projected area. Off-screen or back-facing surfaces and unloaded owners are excluded. An intervening wall may still hide a candidate. The two largest candidates receive up to two 384 × 384 render buffers. Compact mode allows one 192 × 192 buffer. Moving the eye updates the view. Stationary views refresh at most ten times a second for moving doors. Other plates show the backing. Buffers are released when no longer needed. No image assets are required. Profile the extra draws on actual mobile hardware before raising these limits.

Run `node viewer/check-220.mjs`. On the study export all 319 plates passed three surface and off-axis projection probes each. Four simulated unloads released their targets. The checks cover geometric alignment and resource ownership. They do not establish image quality or frame rate.

![C-9 reflected door in the washstand glass](views/review220/220-BASIN214.jpg)
