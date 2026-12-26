# F Deck lights in the forward third-class rooms

**Historical layout.** [Study 497](sprint497.md) records the rebuilt rooms and the current views. The measurements below describe the earlier model.

The earlier port passage ended at light 381. Its starting view aimed at the pane centre. Sit and aim about 55 mm higher to see through the same opening. All 17 new recesses have a verified standing view in the current model. The six at passage ends also pass at seated height.

**The passage positions still need work.** The comparison plan puts its three passage pairs farther forward than our trial. We kept the exterior glass fixed and tested the recesses against the rooms that visitors can walk through today. Whether a particular light served a room or passage in 1912 remains uncertain.

![F Deck model and registered passage centres on the comparison sheet](plan-489.svg)

## What the evidence supports

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places third-class passengers in three successive compartments behind the forward firemen, followed by the swimming bath and linen rooms. The [1911 accommodation account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) and [brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) help identify the berth type. The room numbers in [study 134](sprint134.md) identify model spaces.

The [comparative F Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) shows an alley separating an additional inboard group from two rows of rooms nearer the shell. The outer rooms have unequal sizes and labels including 6 and 10. The [publisher’s notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) matter here. We cannot identify the individual berths aboard Titanic from this plate alone.

To repeat the comparison, render the entire plate 6,600 pixels wide with the bow right. Take the 1,550 columns starting at 4,050. Bulkheads E and F bounding the linen and swimming bath compartment fall near local columns 614 and 218. Use [the working station schedule](../plan/access.py), based on the [inquiry compartment lengths](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php). At local column *u*, the preliminary station in metres is 38.6356 + (614 − *u*) × 17.3736 / 396.

| Passage pair | Local column | Projected station | Model station | Model farther aft |
| --- | ---: | ---: | ---: | ---: |
| Forward | 959 | 23.50 m | 24.92 m | 1.42 m |
| Middle | 847 | 28.41 m | 30.41 m | 1.99 m |
| After | 738 | 33.20 m | 35.89 m | 2.70 m |

One pixel represents about 44 mm along the ship. The table reports the calculation to the nearest centimetre so the comparison can be repeated. The registration is an extrapolation forward from the next compartment. Its uncertainty includes line widths, print distortion, the assumed origin and differences between ships. The first projected centre falls near lights 318 and 319, which currently open into cabins. A future layout revision should check the bulkhead controls, stair access and all three passages together.

## Where the fittings meet the current walls

[Read’s starboard profile](https://titanic-cad-plans.website/titanic-plans/) and [port profile](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) underlie the [opening survey](skin.md). We preserved the estimated exterior positions, heights and nominal diameters of 250 mm at 318 and 319 and 300 mm at the other fifteen. Eleven straight recesses reach the cabin lining at 11.433 m from centreline. The other six pass close to transverse partitions.

| Pair | Port inner rim | Starboard inner rim | Reason |
| --- | --- | --- | --- |
| 337, 338 | 60 mm forward | 60 mm forward | Clear the wall at 25.4796 m |
| 381, 382 | 80 mm forward | 80 mm forward | Clear the wall at 30.9660 m |
| 424, 428 | 120 mm aft | 70 mm aft | Clear the wall at 35.3324 m |

The inner rim extends about 131 mm from its centre. Allowing another 37 mm for half the partition leaves roughly 20–28 mm clear in those six places. The angles follow the model fit and should be reconsidered if the partitions move.

## Verification

Run `node viewer/check-489.mjs` for the [sightline register](spaces/sightlines489.csv). The test checks hardware against furniture triangles, casts 1,258 rays through the openings in both directions combined and checks 612 points around the rims and the two wall faces. At 400 only 34 of 231 standing samples clear the assembly. At 381 the same vertical scan at 1 mm intervals yields 205 standing and 107 seated. Blank seated results indicate that no seated route is claimed there.

The 23 tested eye positions passed 207 return walks at 1×, 3× and 6× speed and 20, 30 and 60 frames per second. The cabin paths include 396 door selections and 15,840 swing clearance samples. The [original lining survey](spaces/lining433.csv) now has 96 outstanding observations, including 51 with an original matching room plane.
