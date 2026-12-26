# E Deck · Five lights past four washstands

[Look through light 1776 in a starboard cabin](https://rmstitanic.app/explore/?start=EPORT501). Turn towards the bow to find the washstand beside the door. Previously that stand occupied the wall where the recess needed to open. Light 1828 had the same problem. Two more lights, 1740 and 1755, needed angled recesses to get around their washstands.

**All five lights in the four rooms now have straight recesses.** The exterior glass, eight berth stacks, partitions and door positions are unchanged. We moved the four washstands onto the forward walls and turned their mirrors to face aft. The exact positions are estimates.

![Separate plans of four starboard cabins showing old and new washstand positions, berth footprints and light centres](plan-501.svg)

## How we weighed the evidence

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places third-class accommodation aft on E Deck. The [comparative E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) gives the room context. The [profile survey](skin.md) estimates the opening centres from [Bob Read’s drawings](https://titanic-cad-plans.website/titanic-plans/). The numbers below identify model rooms and lights.

The [joint brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) shows a washstand beyond the pillows, the basis for the first layout in [study 135](sprint135.md). We have no photograph assigning that arrangement to any of these four rooms. The model repeated one position in every wide room even where the spacing of the sidelights varied. We kept the better constrained glass centres and tried the same transverse mounting used in [study 466](sprint466.md). Other rooms keep their original fittings.

| Room | Light | Station aft | Original clearance at a straight recess | Change |
| --- | --- | ---: | ---: | --- |
| R36-160 | 1740 | 166.10 m | 22 mm overlap | Removed 50 mm offset |
| R36-161 | 1755 | 168.80 m | 92 mm overlap | Removed 120 mm offset |
| R36-161 | 1764 | 169.75 m | 48 mm clear | Kept straight |
| R36-162 | 1776 | 171.55 m | 212 mm overlap | Opened lining |
| R36-164 | 1828 | 178.90 m | 250 mm overlap | Opened lining |

These are projected clearances along the ship. Each estimate subtracts the half-width of the hook rail (327 mm) and the modelled outer rim radius (170 mm) from the separation of their centres. The former angled recesses already cleared the rail. The table shows why simply straightening them in place would have failed.

Sliding the stands aft along the side worked in two rooms. In R36-161 the centres of the two lights are only 950 mm apart. Their rims leave about 609 mm for a 654 mm rail. In R36-164 the old stand could move just 91 mm aft before reaching a berth. The forward wall offers room in all four cabins. The washstand centres are now 8.80 m to starboard, 150 mm aft of each forward partition axis. Even in R36-164, 193 mm separates the side of the stand footprint from the end of the nearest bed.

## Limits and verification

Light 1850 remains unresolved. Its centre at 182.550 m is 10 mm forward of a partition axis. Moving a washstand would leave the partition in the way. The [port-side sanitary spaces](sprint393.md) also remain uncertain.

The [sightline register](spaces/sightlines485.csv) includes the five standing and seated views. Run `node viewer/check-501.mjs` to repeat the mirror, wall, mount and navigation checks. The visitor enters, closes the door, looks through the light, approaches the basin and both stacks, then opens the door again to leave. At three speeds and three frame rates, the ten views give 90 round trips, 360 door selections and 14,400 clearance samples during movement. Study 474 checks the moving door hardware against the exported fittings.

[Study 485](sprint485.md) retains the earlier assessment. Its updated test checks 20 E Deck lights and the three G Deck inspection positions. The hull survey still counts the same 530 recessed marks. The lining survey now has 94 observations outstanding, 49 of them at identified room planes.
