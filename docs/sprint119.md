# Study 119 · Six forward G Deck cabin interiors

> [Studies 480](sprint480.md) and [482](sprint482.md) replace the earlier six-room trial beside No. 2. This page records the previous arrangement.

The [G plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) informs the bank placement in [study 36](sprint36.md). The compartments and access centres in [rooms36](spaces/rooms36.csv) remain estimates. The starboard rooms R36-177 through 179 face the forward passage. R36-215 through 217 face its port counterpart. Both banks run from station −0.78 to 6.56 m, with the inboard partition 4.95 m off centre and the outboard one 7.68 m off centre.

## Berths and washing

[The Shipbuilder, 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) supports two- and four-person third-class compartments. The [joint Olympic and Titanic brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) depicts the larger type. Use its raised berth fronts as a comparison with the smaller fit. Neither source assigns an individual occupancy to these cabins.

* Fit a single two-tier stack along each outboard partition. The 1.95 × 0.64 m footprint sits 80 mm from the wall centre line. The pillow is forward to starboard and aft to port, following the [study 59](sprint59.md) frame orientation. Handing and the count of twelve sleeping places are provisional. The sideboard caps, fasteners and post collars follow [study 112](sprint112.md).
* The brochure puts a washstand between opposed stacks. There is no corresponding bay in this layout. Individual basin assignments remain open.

## Enclosure and access

The first survey missed the wall feet in both foremost rooms near the change of sheer. A short vertical overlap now closes the toe of each outboard wall. Each level sill has a separate 24 mm seat below the datum to meet the inclined deck. These are modeling allowances. A pre-existing 80 mm transverse wall covers part of the forward starboard end. The ordinary modeled partitions are 74 mm thick.

Run `node viewer/check-119.mjs` with the exported shell and well. The shared [boundary checks](sprint116.md) include both partition faces, jambs, floor and overhead interfaces, plus a 14 × 12 interior grid for each compartment. Head and sill probes follow the level door frame. Across 10,782 probes the minimum sampled distance beyond the room envelope to the hull was 423 mm. This supports enclosure of the proposed fit only.

Check each seat at three offsets and each mattress, pillow and raised edge in the exported geometry. Start in the passage, open the leaf, enter, close it, approach the berth to within 360 mm of its front, then reopen the door and return. Repeat at 1×, 3× and 6×. The eighteen walks exercise the lower approach. Upper-berth access and actual passenger routing remain unverified. Run `node viewer/check-59.mjs` for the combined 49-room inventory and `node viewer/check-116.mjs` for the after bank.

[Forward third-class berth on G Deck](views/review121/121-BUNK119.jpg)
