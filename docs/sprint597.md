# The signal George Cavell saw in No. 4

[Look up at the receiver](https://rmstitanic.app/explore/?start=ORDER597) above the centre boiler. Walk to starboard along this firing aisle to reach [the after coal slide](https://rmstitanic.app/explore/?start=COAL593). From the slide, turn to port and slightly forward to see the signal again.

[George Cavell, questions 4194–4210](https://www.titanicinquiry.org/BOTInq/BOTInq05Cavell01.php), placed himself in the after starboard bunker immediately forward of bulkhead G. When the coal shifted he climbed to a higher opening, descended a ladder to the stokehold plates and saw the red stop signal. **We can now reproduce the signal’s shape and test the line of sight. We still cannot place the ladder inside the bunker.**

![Firing floor plan and sightline across No. 4, a reconstruction of the two angled order faces, and a vertical comparison of the bunker and inspection grating](plan-597.svg)

## Two climbs and a watertight passage

* **Out of the coal.** Cavell’s account supports a doorway above his working position. It gives no frame, height, landing or indication that the doorway coincided with the Orlop. [Barrett, questions 1941–49](https://www.titanicinquiry.org/BOTInq/BOTInq03Barrett01.php), could see into a different, empty bunker from the plates. This supports a low view through a firing opening. The [inspection space at X1870](sprint593.md) remains a model allowance for that view.
* **Out of the boiler room.** In [questions 4228–31](https://www.titanicinquiry.org/BOTInq/BOTInq05Cavell01.php) Cavell describes crossing above the boilers to reach the port working passage on E. [Barrett, questions 1991–94](https://www.titanicinquiry.org/BOTInq/BOTInq03Barrett02.php), describes an inclined iron ladder over a boiler. The [inquiry report on crew escape](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) and [Wilding, questions 19919–20](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), connect escape ladders in the boiler casings with E and Boat Deck. Neither locates Cavell’s bunker opening.
* **Between boiler rooms.** In questions 4268–74 and 4281 Cavell separately describes the after watertight door and its passage. The tunnel across the coal is a protected connection to an adjoining room. It supplies no evidence for a landing in the coal above.

From the receiver, step 2.74 m to starboard, follow the passage towards the bow to station 59.8124 m, then turn starboard to [the No. 4 ladder](https://rmstitanic.app/explore/?start=LADDER4S). This route stays on the firing floor. X1520 ends at a fitted grating. Walk aft to the [working passage cutaway](https://rmstitanic.app/explore/?start=WORK4) for the illustrative continuation to E. The walk between the boilers and the cutaway together do not recreate Cavell’s individual journey.

## Registering the coal independently at each height

On [Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up), with the bow right and port up, the three plans shift relative to one another. Use the 10,940 × 5,600 pixel scan. The table gives full-image crop origins and horizontal readings **within** each crop, on the starboard side. G in the column headings is the bulkhead. Scale each span against the [57 ft between F and G](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php).

| Plan | Crop origin and size in pixels | G | F | No. 4 after coal face | Distance forward of G |
| --- | --- | ---: | ---: | ---: | ---: |
| Tank top | (6038, 4790) · 822 × 647 | 30 | 688 | 138 | 2.85 m |
| Orlop | (6042, 3670) · 814 × 575 | 88 | 749 | 194 | 2.79 m |
| G Deck | (6055, 2270) · 817 × 591 | 110 | 769 | 219 | 2.87 m |

For example, the Orlop reading gives (194 − 88) × 17.3736 / (749 − 88) = 2.79 m. A shared origin would misplace the same bulkhead by as much as 97 pixels, roughly 2.56 m. These are three levels of one joint Olympic and Titanic drawing. Allow about 0.1 m per line reading and additional uncertainty from local changes in plating. All three readings suggest checking the [2.65 m after reservation](sprint574.md) again against a Titanic section before moving the slide, aisle and pipework.

[The Shipbuilder’s coal supply description](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n238/mode/1up) explains how coal passed from the wings to transverse storage and then to the furnaces. Orlop012 cuts through that storage. Orlop013 cuts through the machinery space between the two coal banks. The steam pipe passage at Orlop on Plate V gives no clear pedestrian stop on this after starboard face. X270–272 are unverified proposals at station 57.4092 m near F, over 13 m forward of the after slide. At the actual inspection recess the model overhead remains solid at −15.72 m. Finding a trimmer’s hatch, adjacent rungs and a supporting landing in a ship-specific section could change this result. **Orlop012 remains open for evidence.**

## Reading figure 69

[The Shipbuilder, June 1911, figure 69, p. 66](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n257/mode/1up) shows the transmitter on the left and the receiver on the right. Crop 1,480 × 1,440 pixels at (555, 517) on the 4,035 × 5,600 scan. The receiver spans about 1,190 pixels from cap to lower gland, with roughly 210 pixels between successive window centres. At the fitted height of 456 mm that projects to an 80 mm pitch. The two visible angled faces each show **four rectangular windows**. The [study 96](sprint96.md) circular case with three horizontal lights has been retired.

The adjacent transmitter identifies the orders from top to bottom as Stop, Slow, Half and Full. [Barrett, questions 1860–62](https://www.titanicinquiry.org/BOTInq/BOTInq03Barrett01.php), recalls a red stop indication, white for full and less certainly blue for slow. [Halpern, note 8](https://www.titanicology.com/Titanica/TitanicsPrimeMover.htm), flags green for half as an assumption. [Scott, questions 5803–05](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php), distinguishes this engine-room order from the bridge telegraph. The receiver stays unlit. No incident or engine state is recreated.

The [1911 machinery account](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) describes orders reaching eleven stokeholds. Halpern describes coverage of six boiler rooms. We retain one receiver per firing aisle as a working estimate. The 53 individual boiler ends are a different count. Figure 70 shows Kilroy’s separate firing timer, still to be placed. No evidence here establishes the exact number of cases, their backs, dimensions or mounting stations.

## Heights, clearance and verification

The twelve [inspection gratings](sprint531.md) sit at −15.62 m, 380 mm above the Orlop plane. The G datum in [the atlas generator](../plan/build.py) is −13.4112 m **before** adding sheer. Interpolating each wing bunker’s G strip at the model ladder head gives the following vertical differences. The evidence panel uses the local value on both sides.

| Boiler room | 6 | 5 | 4 | 3 | 2 | 1 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Grating below local G | 1.24 m | 1.01 m | 0.69 m | 0.48 m | 0.33 m | 0.27 m |

The earlier receivers crossed the forward steam branches. The six forward cases now sit 134 mm lower than their after counterparts. Their tops at 3.519 m clear the nearest branch by 28 mm. The lower glands at 3.063 m leave the same margin above the cleaning covers. The five after cases retain the [3.653 m upper limit](sprint100.md). Each fitted shoe beds 0.5 mm into the sloped shoulder. The mounting, glass recesses, fasteners, terminals and cable entries are estimates.

[Check 96](../viewer/check-96.mjs) measures the corners of all 88 windows in the streamed fittings. [Check 597](../viewer/check-597.mjs) tests 520 sightlines, including the four orders from the bunker approach at 1.15 and 1.65 m eye heights. It checks the clearances, the grating elevations and both walks between the after slide, the receiver and the starboard ladder at three speeds and frame rates. A clear ray establishes visibility of the window centre. It does not establish where Cavell was standing or whether letters were legible from that distance.
