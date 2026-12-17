# Study 116 · Boundaries of twenty after G Deck cabins

[Study 112](sprint112.md) tested the rooms from inside. Here the question is whether the other face of each wall, the installed door frame and the surrounding shell agree with the proposed envelope. The [comparative G Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) informs the after accommodation area. [Study 36](sprint36.md) and the [fitted schedule](spaces/rooms36.csv) define the working subdivision. These room IDs are model references. The source does not settle their precise number, outlines, wall gauges or openings.

## Boundary cases

| Room IDs, port and starboard | Fitted arrangement | Boundary requiring a separate check |
| --- | --- | --- |
| R36-189–192 and 199–202 | Paired rooms across the return at station 180.74 m | Side partitions common to inboard and outboard cabins |
| R36-193–196 and 203–206 | Narrower paired rooms across the return at 186.185 m | Step in breadth at either end of the bank |
| R36-197–198 and 207–208 | Doors directly onto the fore-and-aft passage | Shared end wall at 191.405 m |

Two adjacent end walls stand on separate centre lines at 183.47 and 183.55 m, and again at 188.82 and 188.90 m. The model uses 74 mm partitions. Probe from halfway through the remaining 6 mm space to distinguish the two backs. This spacing is a result of the model fit. It implies no accessible space or historical construction detail.

## Reproduce the geometry review

Run `node viewer/check-108.mjs` followed by `node viewer/check-116.mjs`. The second check uses the shell, after and stern GLBs and adds 29,220 probes.

* At 33 positions per wall test the upper and lower surfaces of each floor and overhead 50 mm inboard of the partition centre line. The floor is 85 mm thick and the overhead spans 2.210 to 2.250 m. Allow 12 mm vertically for the sampled deck curvature.
* Outside the openings sample both wall faces at 4, 1,480 and 2,206 mm above the local walking surface. Each face must be within 1 mm of its modeled offset.
* From each side of the twenty entrances test the fixed sill, both jambs, moving panel in the closed position and fixed head at five lateral offsets across six heights. The 825 mm panel sits in an 860 mm opening. The frame must occupy the margins.
* Trace 2,940 transverse rays to the loft at seven heights from floor underside to overhead top. Use the camber at each room’s outer edge. Include 37 mm beyond each end centre line and 51 mm outboard for wall and skirting. The smallest sampled clearance beyond this envelope was 232 mm. No sampled room depends on the hull to close its outer side.

The combined checks support the **Enclosed** stage for these fitted compartments. Sampling cannot exclude every seam. Their historical locations, berth orientation and basin allocations remain provisional as described in [study 112](sprint112.md). No rooms or openings were added.

The walkthrough also exposed a location error. The cabin branches inherited the second-class landing label. Both sides now show a third-class cabin passage with the layout marked inferred. Check 116 distinguishes the open passages from the landing and the cabin interiors.

[After G Deck cabin passage](views/review117/117-JAMB116.jpg)
