# 466 · Third-class fittings beside No. 2 hatch and the racquets court

[Look at the transverse port washstand](https://rmstitanic.app/explore/?start=FSTAND466) or [inspect the starboard pair of bunks](https://rmstitanic.app/explore/?start=FCABIN466). Seven F Deck rooms change to clear the [side lights](sprint465.md). The door centres, berth counts and washstand counts remain unchanged. Exact fixture locations are provisional.

![Plans of the seven trial cabins, their washstands, berth heads, door gaps and side lights](plan-466.svg)

## What the evidence establishes

The [British inquiry report on F Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places third-class accommodation in three compartments abaft the firemen. It gives no individual berth or washstand positions here. The [joint Olympic and Titanic brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) shows a basin between opposing tiers, a water vessel, mirror and hooks. The [1911 account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) gives the general berth types. The [earlier fit](sprint139.md) used this evidence for the paired cabins. We still have no individual basin assignments for the smaller rooms.

Render the [comparative F Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) 13,000 pixels wide. Crop 1,500 × 1,350 pixels from (9750, 130), bow right and port above. In this crop No. 2 hatch spans approximately columns 969–1214, the bunker hatch 668–838 and the court 237–668. The [30 ft court](sprint33.md) gives about 47 pixels per metre. The 301 pixels between the No. 2 aft edge and the court forward end agree within 1% at model stations 5.205 and 11.58 m. This check does not resolve individual room limits. The [publisher explains the plans’ provenance](https://titanicverein.ch/titanic/bauplane-olympic-titanic/).

Some outboard rooms show small squares against the hull. Their identity is uncertain. The port stair traces and the short inboard rooms beside them also differ from the model. See the [stacked stair discrepancy](sprint175.md). Two apparent starboard aisles near columns 550–584 and 845–874 warrant a separate comparison with the [mail stair](sprint174.md) and the outer cabins. Keep the court void and the existing stair access clear in the meantime.

## How the trial fits

The numbers below are R36 reconstruction identifiers. Stations increase aft and distances are in metres. Positive x is starboard. Side-light numbers follow the [profile registration](skin.md) of the [port and starboard elevations](https://titanic-cad-plans.website/titanic-plans/).

| Room | Light | Adjustment and constraint |
|---|---|---|
| 174 and 184 | 190, 191, 194, 196 | Move the two longitudinal stacks forward by 177 and 160 mm to stations 5.16 and 5.17. Retain the pillow ends. The bed envelopes clear the forward linings by 35 and 18 mm. |
| 175 and 176 | 206, 222, 229 | Move the tank stands aft to 8.480 and 11.200 at x 9.49. The hook rails clear the nearest beds by 23 and 213 mm. |
| 185 | 204 | Turn the stand onto the forward wall at x −6.93 and station 6.75, facing aft. The nearest bed is 223 mm beyond the stand envelope. |
| 187 and 188 | 281 | Move their common partition forward 130 mm to 19.67. Recentre tanks at 18.595 and 20.875, leaving 28 and 158 mm to the facing stacks. Keep the independent [D door approach](sprint333.md) at 19.80. |
| 188 | 294 | Put both pillows and pulls on the inboard end of the aft stack at 21.68. Keep the raised boards on the aisle side. |

In room 185 the 1.04 m gap between stacks leaves only 386 mm beyond the 654 mm hook rail. Even at the forward limit, the rail would extend to station 7.974, just 26 mm short of the centre of light 204. The transverse fit keeps the assembly intact and leaves the door jamb clear. This departure from the brochure layout is a model choice.

## Verification

Run `node viewer/check-466.mjs` on the export. The seven rooms passed 63 returns with opening, closing and reopening the working doors at 1×, 3× and 6× and 20, 30 and 60 updates per second. The test checks both sides of the moved partition and the separate alley turn. It verifies the rail backs, five mirror normals, bed clearances and both ends of the changed pillows.

Run checks 59, 139, 220, 333 and 465 for the wider cabin, mirror, bulkhead and optical regressions. The 12 forward F rooms passed 21,658 enclosure probes with 404 mm minimum sampled hull clearance. The separate 465 sight-line test covers 15 standing and five seated views.
