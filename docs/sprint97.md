# Study 97 · Lower-deck return walks

## What the viewer tests

[Study 93](sprint93.md) tested the stairs and side passages for 64 fitted
F Deck rooms. The [new table](spaces/returns97.csv) covers the remaining
247 entries in the [lower room schedule](spaces/rooms36.csv). It records a
local starting point and initial heading, the approach facing the room door,
and the distance along the fitted walk to its interior endpoint.
Use Shipwide review, Fitted rooms and **Tested lower-deck return**.
The 311 results include the original 64 stair walks.

In [Study 39](sprint39.md) the stores alley turns forward across M.
R36-225, R36-226, R36-238 and R36-239 each pass a service leaf at
station 158.422 m before the room door. For the dry stores, R36-225,
walk 7.14 m to port, face forward and open the service door. Continue
10.65 m forward. Turn port, open the room and enter. The 19.215 m total
uses unrounded coordinates.

[Check 97](../viewer/check-97.mjs) follows the exported routes. It finds
the crossing segment even when a fitted path continues down an interior aisle.
It requires a clear approach, a selectable closed door, a clear swing over
24 frames and a return to the start after closing each door. Every other leaf
stays shut. Tests at 1×, 3× and 6× give 741 round trips. Use --write97 to
regenerate the ledger after reviewing changes. Run viewer/test-97.mjs for
mobile and desktop inspection jumps.

## Limits

The [comparative G plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf)
and [compartment account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php)
inform the reconstruction. The [lower deck study](sprint36.md) describes
room groups, service passages and provisional subdivisions. Local starting
points include compartment interiors. These walks do not prove continuous
access from the Boat Deck, permissions, or the exact historic door positions.
All original access markers retain their independent survey results.

[Dry stores directions](views/review97/97-R36-225.jpg) and inspection choices. The integrated survey passed 4,042 directed walks and 1,311,552 body probes. The 549 unresolved plan markers are tracked separately.
