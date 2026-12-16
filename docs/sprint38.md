# Study 38 · From the promenades to the ends of the ship

Open **Viewpoints** with the search box empty. **Guided walks from here** keeps your position on the main walking lines of the A Deck promenades or the after B and C promenades. Elsewhere the menu identifies a new departure on starboard A Deck. The start may change when selected, then the whole walk follows the viewer’s ordinary collision and streaming rules. A blocked walk pauses. **Stop**, walking manually or using the touch pad gives you control. **Walk back** retraces the route.

These are inspection walks. They cross historical class and crew boundaries. The routes do not describe unrestricted passenger access in 1912.

## What to look for

* **Bow from A.** Follow either windowed side forward. Turn inboard between the two stair flights, then forward down to B. Cross the front of the house to the single port stair to the well. Walk forward past the hatches and take either stair up to the forecastle. Pass around the outboard end of the breakwater, then inboard toward the stem.
* **Stern by stairs from A.** At the midships opening go inboard and climb facing forward. Turn outboard on Boat Deck, then aft. Enter the second-class staircase from the side, descend on port and change sides around the lift at each landing until you emerge on B. There is no exit onto the A promenade at the intermediate level.
* **Stern by crew ladder from A.** Walk aft toward the crane. Turn inboard just before its controls, walk aft past the café and face forward at the ladder. Press **E** or tap **Climb**. At the top step inboard before walking forward to the second-class entrance. Automatic descent works on the return. The guided walk handles the ladder for you.
* **Stern from B or C.** On B take either outboard flight down to the after well. On C stay beside the library and pass through the opening in the end screen, outboard of the B stairs. From the well turn inboard and walk aft beside No. 6 hatch to the poop stairs. Continue aft, passing under the docking bridge.
* **Bow from B or C aft.** Go forward to the second-class stair and climb to Boat Deck. Use the midships stairs to join A, then follow the bow walk above.

## Evidence and limits

The [1912 inquiry, Boat through C Decks](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) distinguishes the paired forward landings, midships flights, vertical crew ladders, second-class entrance and after well doors. Compare the [court arrangement](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) and [registration notes](routes.md). The [Bäbler A sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planadeck.pdf) shows the promenade beside the verandahs and crane positions. Its vessel and revision remain uncertain. No direct aft passenger flight from the A promenade to B was added.

**Measured in the reconstruction.** Distances use metres aft of the forecastle break. The old walking limit at 165.40 followed the overhead Boat Deck shoulder. A Deck continues underneath. Walking now reaches 167.84 on the outside, then turns inboard of the crane at 169.24. This restores 2.44 m on each side. At the ladder head the straight line toward the stair struck the modeled mainmast stay near station 167.7. The new walk passes at 8.42 m from centreline. These clearance limits are estimates from the exported equipment, not surveyed dimensions.

**Reproduce.** Run `node viewer/check-routes.mjs --survey`, then `python3 plan/paths37.py` and `node viewer/check-38.mjs`. The surface test checks the approaches and both ladder landings. The atlas connects the landings with a discrete transfer. The 120 walking trials exercise both directions at three speeds with the door system active. They use the ladder endpoints, without sampling a human body on every rung.
