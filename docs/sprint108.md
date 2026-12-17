# Study 108 · Two four-berth cabins aft on G Deck

## Scope and comparison

R36-197 is the port room opposite R36-207 at station 190.1525 m. Both IDs
belong to the [model inventory](spaces/rooms36.csv). The [G Deck comparison](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf)
guides the location of this accommodation bank. Treat the two room divisions,
the 3.14 by 2.505 m centreline dimensions and the two 825 mm leaves as fitted.

The [Olympic and Titanic brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22)
shows the opposing bunk stacks and end-wall fittings discussed in [study 59](sprint59.md).
This illustration supports a comparative arrangement only. The model puts
the pillows at the far end of each transverse bunk, toward port in R36-197
and starboard in R36-207. Both basins sit between the bunks against the
outboard partition. The plate cannot establish that either room had its own
basin or that the shipyard used the proposed fasteners.

[Study 104](sprint104.md) addressed the stand-off between the fixtures
and the partition on starboard. Port had the same 113 mm gap between
the wash assembly origin and the wall face. Extend that backing, the hook
rail, brackets and berth trim to port. Keep the sideboards on the aisle
side of each stack. Measure each half of the combined mesh separately.

## Checks after export

Run `node viewer/check-104.mjs` for the two sets of hardware bounds,
wall contact and 72 aisle positions. The earlier starboard-only mesh
fails the new port presence assertion. Run `node viewer/check-108.mjs`
for 1,964 probes against shell and stern geometry. The checks sample floors
and overheads on a 14 by 12 grid, all four walls at six heights, the rough
opening with the closed leaf tested separately, eight mattresses and pillow
ends, and two mirror and bowl positions.

Start in each passage at absolute offset 3.55 m, target the leaf and enter.
Close it, walk to both bunk fronts and then the basin. Target the same
leaf from the room and return to the starting point. The six round trips
cover 1×, 3× and 6× speed with door collision enabled. These checks cover
sampled geometry and approach space. Climbing to the upper berth, historical
permissions and final room-specific sign-off remain open.

[Port fittings from the doorway](views/review109/109-PORT108.jpg)
