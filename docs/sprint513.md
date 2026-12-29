# Study 513 · Five lights in the aft E Deck cabins

[Stand beside light 1925](https://rmstitanic.app/explore/?start=ESTERN513). The glass stayed in its original place. To see through it we had to open the cabin lining and turn a washstand onto the aft partition. Look aft to see the basin, tank, tap and mirror. The other four lights needed openings in the lining alone.

![Plan of four starboard rooms showing the five standing views, the six berth stacks and a moved washstand](plan-513.svg)

## Where the evidence stops

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places third-class quarters aft. The [comparative E Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) and [study 169](sprint169.md) constrain the nearby landing and narrowing accommodation. Room numbers below are model identifiers. The [profile survey](skin.md) estimates the exterior centres from [Bob Read’s drawings](https://titanic-cad-plans.website/titanic-plans/). The distances to the glass are gaps in this reconstruction. They call for a further check of the outer cabin boundaries against the hull.

| Light | Station aft | Room | Inner face from centreline | Face to glass |
| --- | ---: | --- | ---: | ---: |
| 1915 | 196.00 m | R36-288 | 8.333 m | 2.175 m |
| 1925 | 197.65 m | R36-289 | 8.333 m | 1.865 m |
| 1933 | 199.35 m | R36-290 | 7.033 m | 2.831 m |
| 1944 | 201.05 m | R36-290 | 7.033 m | 2.473 m |
| 1953 | 202.60 m | R36-291 | 7.033 m | 2.120 m |

The [joint brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) supports the elevated tank and basin type. Their arrangement here is a trial. In R36-289 the original stand centre was only 128 mm from the light centre. Sliding a 660 mm stand to either end of the 957 mm space between the stacks would still obstruct the 131 mm radius rim. The aft partition leaves 165 mm between the stand footprint and the end of the nearest stack. Both wide rooms now have backing rails and brackets. The other stand, all six stacks and all four doors retain their positions.

## Viewing limits

The [five sightlines](spaces/sightlines513.csv) passed all 201 vertical aim samples from each standing position. None passed from the same positions seated. Light 1915 uses a stance 160 mm forward of centre to clear a berth post. The model keeps 1907 under review just 10 mm from a partition axis. The locker returns farther aft and the port-side rooms need separate measurements.

Run `node viewer/check-513.mjs` to repeat 740 two-way bore rays, 180 rim checks, triangle contact checks and 45 return walks with 180 door selections. The aperture tests include the upper and lower surfaces of the projecting fittings. The [lining survey](spaces/lining433.csv) covers only three of the five new openings because 1933 and 1944 lie beyond its original 2.25 m reach. This leaves 84 original observations open, including 39 at identified room planes.
