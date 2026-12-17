# Study 105 · Scotland Road to the forward watch

## Keep bulkhead B closed

The [British inquiry watertight compartment tables](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) place the top of B under D Deck. The first table records no door in B between E and D. The second places firemen forward in A–B and third-class accommodation aft in B–C. [Wilding, question 20246](https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding02.php) describes the port working passage and several forward stair and hatch openings. Floodwater reaching the passage does not imply a same-level doorway through B. The protected stokehold passage below the holds is a separate route described in [study 37](sprint37.md).

## The missing connection was a survey walk

[Study 101](sprint101.md) found a detour through the passenger decks. The survey already sampled the third-class entrance outside the forecastle and the approach to the crew doors. Both are on C Deck. The graph lacked a short walk between them. The wall dividing the entrances blocks a straight lateral step at station +0.60. Instead come aft into the open well. Cross from absolute offset 6.46 to 5.25 at station +2.90, then proceed aft to +6.30 beside the stair. Reverse to return. The length is 4.61 m each way. Both sides are modeled. The waypoints are measurements of the reconstruction.

From G5 on E go forward via the port stair to D, continue up to the C Deck entrance, step into the forward well, turn inboard and enter the crew lobby. Descend by the crew mess stair to the watch landing on D and take the spiral through E and F to G. Compare the [court exhibit 14b C strip](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) and [study 45](sprint45.md) for the two entrances. This is a possible inspection itinerary with doors open. Neither historical permissions nor the normal watch route have been established.

## Reproduction

Follow the [survey regeneration sequence](sprint101.md), then run `node viewer/check-105.mjs`. It requires a bidirectional path within 18 m of the forecastle break on C through G and intervening stair flights. It separately tests the dogleg in both directions at three speeds and samples the model across B on E, F and G at 100 mm intervals. X824 and X825 remain estimated openings around the No. 2 trunk aft of B. Neither provides a route across B.

The revised [journey register](spaces/journeys101.csv) now records 187 graph edges from Scotland Road to the forward crew sample instead of 686. These are sampled edges of different lengths, so the difference is not a distance measurement. The survey covers 4,058 directed routes. The new test checks the shorter path independently of the unconstrained search.

[Port approach across the forward well](views/review105/105-WELL105.jpg) · Search WELL105 to inspect.
