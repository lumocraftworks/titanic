# Study 584 · Around the two port refrigerating machines

[Study 590](sprint590.md) revises the starboard equipment and [study 595](sprint595.md) moves four pump beds, tracing the walk behind the ladder to L.

[Stand on the inner walk](https://rmstitanic.app/explore/?start=HALL584). Face aft with the Hall machines to port and the round pillars to starboard. Stay between them until the end rail stops you. Turn to port, cross behind the second machine, and follow the outer aisle forward past the [bearing](https://rmstitanic.app/explore/?start=DRIVE217) and [maker’s plate](https://rmstitanic.app/explore/?start=PLATE224).

From the [starting platform](https://rmstitanic.app/explore/?start=CONTROLS72), take the forward flight down. Continue forward to the end of the main engine, cross to port and turn aft just beyond the row of pillars. The circuit stays at machinery floor level. The [brine pumps](https://rmstitanic.app/explore/?start=PUMP573) and [evaporators](https://rmstitanic.app/explore/?start=EVAP573) above still need separate inspection starts.

![Port floor circuit with the measured drive ends, three pillars, narrow after turn and location of the rooms above](plan-584.svg)

## Which end carried the flywheels?

[The Shipbuilder’s 1911 refrigeration account and figure 72](https://www.encyclopedia-titanica.org/refrigerating-installation.html) describe two duplex machines at floor level. [Study 209](sprint209.md) put them in line. The works photograph alone leaves their direction aboard ship uncertain. On [Plate VIII](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n326/mode/1up), look for the short strip of closely spaced parallel lines between each pair of cylinders. Both strips align with the round shaft ends and lie toward the bow. This supports turning both complete assemblies through 180 degrees. The model retains the [independent drives](sprint217.md) and one [maker’s plate](sprint224.md) facing the outer aisle. Which side carried the lettering aboard Titanic remains uncertain.

To repeat the reading on the 7,861 × 5,600 scan, crop 4,300 × 3,430 pixels starting at column 3,320 and row 64. Resize to 1,430 pixels wide. Forward is right, port at the top. At the level of the machines use K near column 1,348 and L near 79. Their [69 ft separation](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives 0.01657 m per pixel. Add (1,348 − column) × 21.0312 / 1,269 to station 120.0172 m. Ten pixels change a reading by 166 mm. The repeated symbols, scan skew and the location of the axis within each strip limit the precision.

| Drive | Column | Plan estimate | Former station | Fitted station |
|---|---:|---:|---:|---:|
| Forward set | 669 | 131.27 m | 134.19 m | 131.49 m |
| After set | 360 | 136.39 m | 139.13 m | 136.43 m |

Each drive moves 2.70 m forward within its existing bed. The largest discrepancy falls from 2.92 m to 0.22 m. The circular symbols, bed dimensions and exact relationship of the fittings are readings of a joint Olympic and Titanic drawing.

## The narrow passes

[The contemporary hull description](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) identifies widely spaced round built-up pillars in the engine rooms below F Deck. Plate VIII shows concentric circles near columns 1,010, 734 and 457 on a common line across the drawing. Row 426 is about 8.47 m to port of the centreline near row 937. The inner and outer diameters of about 19 and 30 pixels suggest 315 and 497 mm.

The fitted port pillars use 310 mm shafts and 500 mm shoes at 8.46 m to port. Placing them 18, 33 and 48 ft abaft K gives stations 125.50, 130.08 and 134.65 m, each within 140 mm of the plan reading. The outer two align with existing web frames. This interpretation of the circles, the seats under the raised floor, the longitudinal girder and the collars are reconstructed. A detailed pillar drawing could change them.

Along the after bed, the collision limits leave 560 mm between a pillar shoe and the bed. Behind the bed they leave 540 mm between the bed and the end stop. The 420 mm viewer body has just **60 mm to either side** when centred in the latter gap. The drawing suggests about 0.78 m from the aftermost projection to L. The fitted flat ends 0.44 m before L. The model demonstrates a possible walk, without establishing the historical passage width or the route used by the crew.

## Why the two rooms upstairs remain separate

[Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) marks both rooms. [Plate VII](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n324/mode/1up) supports the [working flights](sprint581.md). [Wilding’s testimony, questions 19921–22](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php) describes an escape via the engine skylight. These sources leave the entrance from the machinery space into each refrigeration room unlocated.

The [geometry check](../viewer/check-584.mjs) follows the gallery descent and the lower circuit in both directions at three speeds and frame rates. It also tests whether a visitor who walks until the end rail stops them can make the turn and continue along the other aisle.

At the upper level the check examines 381 transverse positions at the shared gallery height, every 20 mm from station 130.40 to 138.00 m. Every line meets a rail and the closed wing lining. At 8.15 m to port, every line lacks a supporting plate at that height. The main engine also interrupts 236 of the swept body envelopes. The [forward approach below the brine pumps](sprint573.md) still ends at a closed wall above. A grating plan or a section through a labelled access would distinguish a high walk, a local stair and entry from another level. No opening has been cut for this trial.

The Blender export passed 54 walks, 6,272 shoulder checks and 25,088 floor probes. [The browser test](../viewer/test-584.mjs) uses two separate starts for the inboard aisle and the narrow after turn. At 6×, both directions worked at 390 and 1,200 pixels. The test starts directly on the turn so it measures passage clearance without depending on the timing of a turn at speed.
