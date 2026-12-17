# Study 135 · E Deck after third-class cabins

The [E Deck comparison](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) supplies the plan context. R36-117–127 on the port side and R36-160–165 on the starboard side are working identifiers. The [1911 description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) supports two- and four-person accommodation as common types. The [joint brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) illustrates opposing tiers with raised fronts and a washstand beyond the pillows. It cannot assign specific capacities or fittings to individual Titanic rooms. The port and starboard runs end at different stations.

## Berth direction

The fourteen wider rooms retain two stacks athwartships, pillows outboard on each side of the ship. The 1.95 × 0.64 m frames face one another. In the shortest starboard rooms the nominal aisle between frames is 835 mm. The three narrower port rooms R36-125–127 retain one fore-and-aft stack each, pillows aft. Putting a transverse 1.95 m frame in a room only 1.92 m across would already exceed the available width before allowing for the lining. The pillow direction there is a fitting assumption.

All 31 stacks now have caps following the different heights of the two sideboards, collars around the posts and fixing heads on the aisle side. These construction details repeat the trial sections from [study 104](sprint104.md). The hardware sizes and internal spring construction remain unresolved.

## Washstands

Only the fourteen paired arrangements have a basin in this reconstruction. The illustration supports the type. Whether the three smaller rooms lacked individual basins remains open. Each existing washstand gains backing to the partition face 113 mm behind its origin, supports below the bowl, a framed glass and a rail carrying the hooks. Fittings share the bowl's local elevation along Scotland Road.

## Checks

Inspect R36-117 at x −9.08 m, station 166.575 m, looking to port and down 0.28 radians. The shared passage walls are 82 mm thick in the model, compared with 74 mm inside the cabin banks. The 90 mm separation between the final two port banks requires probing from the gap between their walls.

On the rebuilt export, `node viewer/check-135.mjs` passed 30,561 bank probes, 62 tier and pillow checks, 14 stand checks and 51 return walks with working doors at 1×, 3× and 6×. The minimum sampled hull clearance was 153 mm. This still needs comparison with actual frames and insulation. The wider `node viewer/check-59.mjs` regression passed for 49 rooms, 162 mattress tiers and 24 washstands.

R36-127 accounts for both samples below 200 mm. Keep its enclosure partial until framing clearance can be checked. The other sixteen rooms have a minimum sampled margin of 351 mm. Their enclosure checks apply to the modeled walls only.

The first export merged E and G berth trim into a single object. That moved G fittings between streamed groups and mixed their dimensions in the [study 104](sprint104.md) inspection. Assign the E profiles to a separate mesh and retain the original G checks.

[R36-117 looking outboard](views/review137/137-AFT135.jpg)
