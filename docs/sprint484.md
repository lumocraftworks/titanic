# A four-place cabin beside the G Deck stair

[Face the door at the end of the starboard passage](https://rmstitanic.app/explore/?start=GCAB484). Open it and walk forward. Step slightly towards the beds halfway along the room. The hull narrows here. The passage continues past the second stack.

![Plan showing the single flight, two inboard stacks, stepped outer lining, door swing and working aisle.](plan-484.svg)

## Why a room fits here

The [British inquiry’s accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) follows a single flight from F to G in its description of the forward starboard stairs. Under G it records 26 rooms for 106 people between the crew and baggage compartments. The [comparative deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) shows open berths. For the room divisions we used the Titanic panel on the right of [Paul Lee’s paired plans](https://paullee.com/titanic/g_deck_comp.jpg), published in [this comparison](https://paullee.com/titanic/switch.php).

Look immediately below the stair marked UP, near columns 656–706 and rows 278–307 in the 750 × 370 image. The two [2B marks](https://www.encyclopedia-titanica.org/deck-plan-key.html) follow the stair partition. A small numeral appears to read four, and the door mark faces aft. The [White Star illustration on scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) supports stacked berths as a type. The exact count, door hand and pillow ends in this particular room remain provisional. G100 and R36-355 are model identifiers.

The earlier collision boundary continued to 7.04 m off centre, across the space beside the flight. On the exported model the treads reach 5.7925 m and the iron railing reaches 5.8195 m. We brought the boundary back to the new partition and kept the single flight in place. Its railing clears the skirting by **39.5 mm**.

## Registration and limits

The [two scales used in study 480](sprint480.md) give different readings for the ends of this room. The hatch scale puts columns 706 and 656 near stations −4.39 and −0.52 m. The bulkhead scale puts them at −5.19 and −0.43 m. We aligned the fitted walls with the existing passages at −4.98 and −0.78 m. The rough reading for the stair partition is 5.63 m off centre, inside the model’s railing. We retained the registered stair and put the partition at 5.91 m.

| Fitted dimension | Value |
| --- | ---: |
| Forward and after outer wall axes from centre | 7.11 and 7.49 m |
| Change of width at station −2.88 m | 380 mm |
| Clear aisle at the forward skirting | 507 mm |
| Transverse passage outside the door | 636 mm |
| Door opening and leaf | 710 and 675 mm |

The outer wall steps inward because the after line would pass through the hull if continued forward. The stepped fit leaves at least 212 mm to the shell in the sampled sections including the lower edge of the deck slab. The [room schedule](spaces/rooms36.csv) uses the full-length inner rectangle for its own clearance estimate. The [atlas](spaces/manifest.json) includes the wider after section. The square step substitutes for an uncertain lining shape. [Study 485](sprint485.md) tests the three marks in that lining.

The two 1.95 × 0.59 m frames sit end to end at stations −3.93 and −1.83 m. The door swings into the wider end. The first export left a gap beneath part of its level sill as the deck fell away. A metal seat now extends 24 mm below the sill datum. Nine probes check that the seat reaches the deck, including a point where the measured drop was 8.86 mm.

## What remains open

The [previous 22 rooms](sprint482.md) and this trial bring the fitted total to **23 rooms and 90 places**. Three rooms and 16 places remain to match the inquiry. The apparent port groups suggest six, two and four places, four short of the required 16. At station −2.88 m a trial outer wall 7.49 m off centre leaves just 2.54 m from the existing passage wall. The adjacent four-place and two-place rooms in the [central arrangement](sprint472.md) require 3.73 m together. A better registration of the port passage, shell and cabin partitions is needed before assigning those beds.

## Checks on the exported geometry

* `node viewer/check-484.mjs` checks the stair, entrance, two room widths, all four tiers and the route to the forward landing. It exercised 108 walks, four door targets and 1,230 body rays. The fully open hardware clears the 420 mm walking envelope by 6.08 mm.
* `node viewer/check-470.mjs` checks 84 berth feet and 1,629 door positions across the eight hatch rooms and the stair room. The smallest sampled gap between moving hardware and furniture was 19.44 mm.
* `node viewer/check-474.mjs` checks 131 third-class doors across the ship. The 93 near furnishings passed 16,833 sampled positions. The remaining 38 had no tested fittings within the sweep bounds.
