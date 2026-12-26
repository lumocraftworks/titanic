# 470 · Two G Deck doors against the berth fronts

> [Studies 480](sprint480.md) and [482](sprint482.md) replace the earlier six-room trial beside No. 2. This page records the previous arrangement.

[Inspect the starboard middle room](https://rmstitanic.app/explore/?start=GBUNK470). Open the door fully and look at the forward stack. The opposite side of the ship has similar cabins, but the trim on the two faces of each door projects by different amounts.

![The three starboard rooms, showing the two adjusted stacks and the open doors](plan-470.svg)

## What the evidence supports

The [British inquiry report, G Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives **26 rooms for 106 passengers** in the compartment abaft the leading firemen and greasers. Even 26 four-berth rooms yield only 104 places. A layout of two- and four-berth cabins alone cannot satisfy both figures. Our six fitted rooms contain 16 places. The arithmetic difference of 20 rooms and 90 places is a check on the entire reconstruction of this compartment. Assigning them all to the remaining forward reserve would assume the six existing layouts are correct.

Compare the [G Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) with [Paul Lee’s comparison](https://paullee.com/titanic/g_deck_comp.jpg) and [discussion](https://paullee.com/titanic/switch.php). The former shows open berths. The Titanic panel in the comparison shows subdivisions beside No. 2. In the 750 × 370 comparison, crop 104 × 274 pixels from (571, 65), bow right. The outer division near column 614 and the inner division near 600 occur at different stations. Keep the [candidate groups and branches](sprint176.md) unresolved until a clearer plan can settle their extent and entrances.

The [G Deck plan key](https://www.encyclopedia-titanica.org/deck-plan-key.html) identifies 2B as two-tier bunks. The [joint brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) supports paired tiers with raised fronts. The exact pillow ends, fixtures and individual capacities remain provisional. The [side-light trial](sprint469.md) retains existing pillow directions.

## Where the clearance went

The [registration by the hatch](sprint176.md) gives about 77 mm per pixel. The correction here is just 25 mm. Its basis is interference in the model. With the original fit the moving door assemblies in R36-178 and R36-179 still cleared the bunks by about 2 mm at 89.5° but touched them at 90°. The corresponding port doors had 12.52 mm left at full opening.

Move only the forward stack in each affected cabin, keeping the doors and partitions fixed. Coordinates are in metres from the model datum, increasing aft. Both centres remain at x +6.622 m.

| Room | Door station | Previous stack centre | New centre | Full-open gap |
|---|---:|---:|---:|---:|
| R36-178 | 2.8900 | 2.0667 | 2.0417 | 16.89 mm |
| R36-179 | 5.3367 | 4.5133 | 4.4883 | 16.89 mm |

The 640 mm wide bed footprints now leave 18 mm to the forward lining. Each room keeps its established doorway. The port approach follows the [new forward crossing](sprint468.md).

## Reproduce the checks

Run `node viewer/check-470.mjs` against the export. It collects 13,632 triangles across eight stacks and 668 moving triangles per door. For each leaf it samples 181 positions from shut to 90° at half-degree intervals. All 1,086 samples cleared the berths by more than 12 mm. Translating the two stacks back in memory reproduced both contacts. The test also checks all 32 feet against the floor and the two corrected clearances against the actual partition faces.

Run `node viewer/check-176.mjs` for the [earlier enclosure checks](sprint119.md), hatch footprints and 54 round trips at 1×, 3× and 6× with 20, 30 and 60 updates per second. The 72 walks along individual stacks cover both ends. Access to the upper tiers remains unresolved. Run checks 36, 59, 468 and 469 for the wider door, fixture, stair and sight-line regressions.
