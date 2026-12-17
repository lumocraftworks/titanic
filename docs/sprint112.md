# Study 112 · Returning to the aisle from twenty G Deck cabins

[Study 108](sprint108.md) sampled a pair of opposing rooms. Extend its
enclosure and walk tests to every compartment in the after G Deck bank,
including sixteen rooms opening off short transverse passages. IDs come
from the [room inventory](spaces/rooms36.csv). The
[G Deck comparison](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf)
supports the broad location. Exact subdivisions, counts and doors remain
provisional.

## Berth direction and washing arrangements

The [joint Olympic and Titanic brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22)
shows a four-person compartment with raised fronts, pillows away from the
entrance and a wash assembly between the stacks. [The Shipbuilder](https://www.encyclopedia-titanica.org/passenger-accommodation.html)
describes two- and four-person accommodation. Neither establishes the
berth count, orientation or plumbing in a particular room here.

| Model rooms | Proposed placement | Basin evidence |
| --- | --- | --- |
| R36-189–192 and 199–202 | Two longitudinal stacks per room. Heads forward in the forward pair of each return and aft in the aft pair. | No individual assignment. The proposed stacks leave little clearance against the end partition. |
| R36-193–196 and 203–206 | One transverse stack per room opposite the door. Heads to port forward of the return and starboard aft of it. This handedness follows the model frame and has no independent evidence. | No individual assignment. |
| R36-197–198 and 207–208 | Two transverse stacks per room. Heads outboard. | Four comparative assemblies on the outboard partitions. |

The resulting 64 beds are a fit trial. Leaving a basin out does not
establish its historical absence. Retain [study 104](sprint104.md)'s
1.95 × 0.64 m frame envelopes. Build each cap, collar and fastener from
the corresponding frame axes so the cap follows the aisle-facing board
even in a rotated stack. Extend the wash supports and hook rails to the
last pair of rooms at station 192.6575 m. These joints are conjectural.

## Reproduction after export

* Run `node viewer/check-104.mjs` for four separate sets of hardware
  bounds, partition contact and 144 approach samples.
* Run `node viewer/check-108.mjs` for 20,104 mesh samples in shell,
  after and stern. Sample the deck, ceiling, walls at six heights,
  door gaps and leaves, mattresses, pillow ends, sideboard caps,
  bowls and mirrors. A 26-point wall grid avoids firing exactly along
  the jamb in the 2.15 m rooms.
* The same test starts at absolute offset 3.55 m on the main passage,
  walks each applicable transverse passage, targets and opens the door,
  closes it inside, approaches each stack and any basin, then returns
  through the same door. Repeat at 1×, 3× and 6× for 60 round trips.
  This tests approach space, leaving upper-tier reach and historical
  passenger access unresolved.

[Starboard cabin R36-208](views/review113/113-BERTH112.jpg). The export passed 20,104 probes and 60 return walks. The register retains partial enclosure credit pending independent boundary checks.
