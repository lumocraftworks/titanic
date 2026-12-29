# Study 565 · From the turbine room to the electrical store

[Start at the foot of the ladder](https://rmstitanic.app/explore/?start=TURBINE565) or [inspect the casing door on E Deck](https://rmstitanic.app/explore/?start=TURBINEDOOR565). The ladder leads to a narrow guarded walk. At the ladder head turn aft to enter the electrical store. To return, turn forward inside the casing and walk to starboard at the opening.

**The climb to the working alley is documented. The exit through the store is conjectural.** We can place a door between the casing and the store from a drawing. We cannot establish where the crew emerged into the alley or whether they passed through the store.

![The printed E Deck plan, the fitted passage and a transverse section showing the ascent past the Orlop without a stop](plan-565.svg)

## What the crew described

[Frederick Scott, questions 5718–21](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php), describes climbing out of the turbine room, following the working alley and descending a separate escape to release a greaser. The watertight doors were closed. His [earlier testimony, 5573–88](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott01.php), distinguishes the return climb from a later trip to open the doors. The [aft shaft escape](sprint540.md) is a different leg of the journey.

[Edward Wilding, 19921–23](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), distinguishes the engine skylight, ladders at the base of the dummy funnel and the electrical machinery escape. During [Thomas Ranger’s examination, 3989–91](https://www.titanicinquiry.org/BOTInq/BOTInq05Ranger01.php), the Attorney-General identifies the electrical store aft of the casing. Ranger locates it beneath the emergency dynamo. He later describes the ladder in the after funnel at 4170–71. Neither account locates the lower ladder in plan.

## Which door opens into the alley?

* **X1862 · Casing to electrical store.** On the [1911 Shipbuilder Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) scan at 11,120 × 5,600 px, crop 1,050 × 794 from (2820, 4240). Bow right, port above. Bulkheads L and M at columns 924 and 248 span [57 ft](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php). With centreline at row 578 and 17.3736 ÷ 676 metres per pixel, the swing near (716, 495) reads about 2.13 m to port, station 146.39 m. Preserve this transverse offset at the existing partition, station 146.84 m, about 45 cm aft of the reading. The 885 mm leaf, hinge and shortened shelves are fitted. This is an Olympic-class comparison, with [known differences between ships](https://titanicverein.ch/titanic/bauplane-olympic-titanic/).
* **X1213 · Existing model exit.** The small swing on the alley near column 585 serves the fan store. There is no clear swing from the electrical store to the alley on Plate IV. The model retains the [earlier port door](sprint50.md) for inspection. Its position and the connection itself remain conjectural.
* **Possible side opening.** The [comparative E sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) has an ambiguous mark near station 145.77 m on the port side of the casing. See [study 539](sprint539.md) for the registration. Plate IV does not clearly repeat the mark and the plans may share artwork. In the current fit the passage sits too far outboard here. A hole at that point would enter the [wash bay](sprint180.md). That wall stays closed. A Titanic revision showing the passage, crew rooms and casing together would help resolve the exit.

## The fitted climb

X1863 starts on the engine-room floor at station 143.23 m, 1.08 m to port. It rises about 10.985 m to a landing 2.13 m to port. The single run of 36 rungs, railings, height and landing are adjustable. The [lower plans on Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) and [transverse machinery section](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/51-SectionThroughTurbineRoom.jpg) constrain the machinery space. Neither establishes the number of flights or an intermediate grating at the Orlop. **Orlop021 remains under review.** X199 and X200 stay proposed.

The model opening in the 110 mm casing plate spans stations 142.76–143.64 m and 0.38–1.46 m to port. It stops 61.6 mm forward of the first transverse beam. On the cross passage at 142.60 m the ladder obstacle leaves 40 mm beyond the 210 mm walking radius. These are design clearances in the model.

The older [TURBINEEXIT cutaway](https://rmstitanic.app/explore/?start=TURBINEEXIT) still previews a climb to Boat Deck. It begins farther aft at station 153 m. Its illustrative flights are outside the walking survey. The [spiral above the kitchen](sprint539.md) remains separate from the lower climb.

## Verification

The [door register](spaces/doors32.csv) retains X1213 at assembly 1257. X1862 is assembly 1636. Both have partial evidence. The register preserves numbering gaps. Check 29 recovered 1,633 moving leaves from the export.

Run `node viewer/check-565.mjs` on the combined export. Nine return walks covered 1×, 3× and 6× at 20, 30 and 60 Hz. The test checked both doors from each side, automatic descent, 2,734 movement samples and 501 matched points on the ascent and descent. The exported walk passed 183 floor and headroom samples with 1,464 perimeter probes. The earlier [study 539 tests](sprint539.md#rechecking-the-same-points-after-study-565) still find a solid wall toward the wash bay.

Both X1863 endpoints join the main route directly in the [walking graph](spaces/paths37.json). The [marker survey](spaces/markers35.csv) found an exact walking sample at each end and a 20.5 mm offset at X1862. There are now 127 joined engine-floor points under Orlop021, up from 123 in [study 532](sprint532.md). These belong to the floor below the Orlop. The survey still lacks evidence for a landing there.

Checks 29, 36, 48, 50, 51, 180, 372, 377, 381, 385, 532, 539 and 565 passed on this export. The historical outlet remains unresolved.
