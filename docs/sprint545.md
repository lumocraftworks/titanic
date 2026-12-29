# Study 545 · The port working passage between the after stairs

**Later work.** The [later brine layout](sprint549.md) clears the repeated trials below. The [E slide at O](sprint551.md) now works. Its gate, the trial shaft trunk and the door below the refrigerated hold are three different features.

[Start beside the second-class stair](https://rmstitanic.app/explore/?start=CROSS141). The inboard door opens directly to the stair. To reach the third-class entrance, face aft and follow the passage past No. 5 and No. 6 hatches. At the far end turn to port, then aft again. Open the door on the inboard side. [Start at the other end](https://rmstitanic.app/explore/?start=E2) to trace the return.

![E Deck port passage plan at N and O, the opening between the hatches and an enlarged section through the proposed shaft escape](plan-545.svg)

## Where the passage runs

[The Shipbuilder, June 1911, Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) and the [comparative E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) put the passage closer to the centreline as it passes the after cabins. [Study 542](sprint542.md) registers each drawing locally using the [54 ft interval from N to O](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php). The centre at O reads 3.13 and 3.28 m to port respectively. The sheets may share a source.

[Brad Payne’s lateral door table](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) gives No. 14 at O a port offset of 11 ft 3 in and dimensions of 4 ft by 6 ft 6 in. Taking that offset to the centre puts the opening between 2.8194 and 4.0386 m from centreline. This is a secondary reconstruction with estimates. The [working door at N](sprint544.md) is a separate installation.

| Feature | Fitted position, metres aft of the forecastle break | Evidence limit |
|---|---|---|
| N to the second-class stair | 3.70 m to port past N at 177.6244 and X866 at 181.42 | The [temporary turn](sprint543.md) at 178.42 has been removed. The existing stair and gate fix the inboard lining. |
| No. 5 hatch | Outer wall steps from 4.50 to 4.16 m at 189.21 | The drawn outer step is near 187.8 m. The fitted return follows the cabin end to avoid splitting its door. |
| Between the hatches | Inner wall moves from 2.90 to 2.56 m between 191.50 and 195.85 | Keep the 2.90 m line beside both 18 ft [hatch projections](../exterior/hatches.py). A continuous 2.56 m offset would intrude by 183 mm if the full width carries down. |
| O at 194.0836 | Passage centre 3.36 m to port, 1.60 m between wall axes | The centre lies 69 mm inboard of Payne’s possible door centre. There is no operating X179 gate yet. |
| Aft of No. 6 | Turn at 199.39 to the existing 5.78 m approach. Enter through X871 at 203.04 | This return is a model fit. Resolve the stern landing, side rooms and stair enclosure together before moving it. |

[Stand forward of O](https://rmstitanic.app/explore/?start=EO545) and look aft. At handrail height the model gives 622 mm toward port and 760 mm inboard from the nominal door centre at O. That leaves only 12 mm beyond half the proposed opening on the port side. The slide, frame and handles require separate clearance tests.

## Cabins and the deck above

The seven port bays R36-121 through R36-127 expand toward the new passage. Their 11 bunk stacks, four basin positions and hull lights stay put. The extra floor area alone cannot establish additional berths. R36-126 previously had its door centre within 2 mm of O. Its new provisional centre at 193.16 m leaves the opening forward of the bulkhead. The bay still crosses that station. A room plan with the full transverse division is needed before fixing its extent.

The open door at X866 used to project across the relocated passage at 180.83 m. The 1.20 m leaf now swings inboard about its forward hinge at 180.82 m, into the stair lobby. Each jamb axis moves 23 mm beyond the opening edge. The face mouldings move from 24 mm inside that edge to the new jamb axis. The frame has one header per face after removing a duplicate. The swing direction and these offsets are clearance decisions. The drawings do not establish the handing.

The old short passage to the second-class stair supplied part of the D floor. The reconstruction restores that slab from 180.76 to 182.08 m, between 2.90 and 4.86 m to port. At the new turn aft of No. 6 the existing 74 mm R36-127 end wall carries the return. Only the band above the room ceiling needs filling.

## The escape remains under review

[Frederick Scott, questions 5718–21](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php), described travelling along the working passage and descending an escape. [Edward Wilding, 19923–25](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), distinguishes that tunnel escape from the electrical escape and the route to the steering gear house.

The [trial shaft at O](sprint540.md) now sits 169 mm inboard of the E lining face, down from 2.469 m. None of the shifted trial centres reaches walkable E space. Every tested 800 mm footprint intersects the [brine bank](sprint165.md). Its fitted location is uncertain. Any trunk must preserve the [watertight tunnel roof](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php). The [port walk](https://rmstitanic.app/explore/?start=SHAFT122) remains isolated. X317 and X318 keep their existing identities as alternatives under review.

## Reproduction

After export and route regeneration run `node viewer/check-545.mjs`. It checks 1,014 upper and lower slab pairs, 24 side clearances at O and 100 positions beside the hatches. Eighteen guided trips start behind closed landing doors, in both directions at 1×, 3× and 6× and 20, 30 and 60 Hz. They verify both doors open and the turn instructions appear during walking.

At X866, 16,380 vertical probes sample the leaf and pull through 90 degrees. The smallest lateral margin to the 420 mm walking envelope is 477 mm. Thirty transverse probes at the posts give at least 4.5 mm beyond the projected rail edge. These are sampled clearances in the export.

Checks 135 and 141 cover berth hardware, thresholds and access from the alley. Check 543 follows the longer route from the forward cross passage past N, with 3,369 floor and body samples. Check 540 repeats the full escape and brine clearance trials. The related D Deck checks are 306, 364, 365, 367 and 368.

The first atlas check lost E069 when the passage moved inboard. A corridor sample had counted for the port cabin group. The survey now walks in both directions through X863 into the fitted cabin R36-122, as far as the inspection line at x = −7.02 m. This restores the existing route count of 1,089 main-group spaces without claiming another connection below G Deck.
