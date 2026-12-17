# Study 218 · Waygood passenger lifts

## How to ride

Find **LIFT218** at the starboard first-class car on B Deck or **SECOND218** at the second-class car. Walk up close to the gate. Use **E** or tap **Call lift**. When the gates finish opening, use **E** or **Board lift**. The visitor is guided into the cage and turns toward the landing. Select the button for a served deck or its numbered shortcut. While closing, **E** or **Reopen gates** cancels dispatch. Wait for the doors to reopen, then press **E** or **Exit**. Leave the ride at any time by jumping to a different viewpoint.

The controls are visitor aids. Selecting a deck stands in for an attendant operating the car switch. The ship did not have this on-screen control panel. The travel speed follows the viewer speed setting. Use 1× for nominal travel time.

## Historical basis

[The Shipbuilder, Passenger Elevators, 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) gives a Waygood cage approximately 5 ft 4 in by 6 ft by 7 ft, first-class lift travel of 37 ft 6 in and a speed of 100 ft per minute. The first-class cars occupied a common trunk. The section describes mahogany, a glass top, ventilator, portable padded seat, lamp, a collapsible interlocked gate and an operator’s removable switch handle. It describes a plainer second-class version. The second-class entrance account identifies six served decks.

* Use model axes x −1.84, 0 and +1.84 m, station 49.14, entered from forward on A through E. The three shafts have fifteen fronts. The model's floor elevations span 11.43 m. See the [landing audit](sprint215.md).
* Retain the [second-class stair](sprint23.md) centreline at station 161.50, approached from aft, serving Boat, B, C, D, E and F. Retain the [closed A half-landing](sprint85.md). The interdeck heights use the ship model. The unserved A level does not appear on the panel.

## Reconstruction and limits

The live cage uses 1.6256 × 1.8288 × 2.1336 m and travels at 0.508 m/s before viewer acceleration. It has a framed glazed roof, slotted ventilator, lamp fitting, upholstered seat, switch handle and paired concertina screens. The group uses flat materials with the existing inspection light. Positions of fittings, bay widths, gate folding direction, separate landing screen, rail profiles, opening time and second-class dimensions are estimates. The animated screens compact laterally. Detailed link pivots, winding drum, counterweights, brakes and shaft machinery are not simulated. The nominal speed is constant. Acceleration and levelling times remain unverified.

The static landing retains its solid collision boundary outside a ride. A camera-guided threshold transfer keeps the visitor clear of a closing gate even at 6×. A local cut into the static proxy is restricted to the active car height. During travel a temporary trunk lining passes the cage. The car remains in memory while the viewer loads the destination. Each car remembers its last completed landing within this visit. Changing viewpoints releases the temporary assembly and restores the fixed landing. The route survey continues to treat an unattended shaft as closed.

Run `node viewer/check-218.mjs` to exercise 21 landings and all 90 directed destination pairs at 1×, 3× and 6×. The checks cover gate alignment, inhibited travel, reopening on a simulated obstruction, unavailable destinations, streaming holds and safe landing positions. They do not establish historical precision of the cabin details.

The browser test in viewer/test-218.mjs rides from B to C with keyboard and touch. On C the second-class landing is labeled “Second class · library entrance”.

![First-class lift open on B Deck](views/review220/LIFT218-board.jpg)
![Second-class lift on a narrow display](views/review220/SECOND218-board.jpg)
