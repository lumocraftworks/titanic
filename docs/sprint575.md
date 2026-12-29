# Study 575 · Could the port shaft escape open into the working passage?

[Study 624](sprint624.md) fits the forward controls at N and O and checks two lower return flights. Both trials would interrupt the inspection walks. Hold020 remains separate.

**The port tunnel remains a separate inspection walk.** The inquiry describes a shaft escape, but the E Deck plans do not locate its landing. A straight climb at the fitted casing would miss the walk. The trial side exit clears the sampled geometry only after allowing cuts through several barriers, including a watertight roof.

[Start in the port shaft tunnel](https://rmstitanic.app/explore/?start=SHAFT122) and follow the centre shaft aft. [Compare the working passage above](https://rmstitanic.app/explore/?start=EO551). The survey reaches the E passage from the main walk. The lower approach near O belongs to a separate group of points confined to port. The sliding door across E at O is distinct from both the trial side exit and the lower machinery door.

![Plan at O with the two projected exits and a cross section of the remaining obstructions](plan-575.svg)

## Which part of the route is known?

[Wilding, answers 19923–25](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), distinguished the tunnel escape to the after end of the working passage from the electrical escape and the route to the steering gear house. [Scott, 5573–83](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott01.php), and [5718–21](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php), described reaching a ladder by the passage and descending to help open the last door. They give neither the side nor the form of the upper exit. A port descent alone would not explain access to the starboard controls.

[Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) shows small outlines immediately forward of O below E. Their estimated centres range from 2.22 to 2.58 m to port. A stroke in the [court section](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) may correspond to a trunk. [Study 571](sprint571.md) fits a closed 700 mm square at 2.23 m to port, station 193.62 m. A ventilation casing remains possible.

## Test the head against two E Deck plans

Use [study 542’s crop instructions](sprint542.md). Divide the [54 ft between N and O](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) by the column difference. Measure forward to the right from O at 194.0836 m and port upward from the local centreline. Project the casing limits and a trial mouth at stations 193.30–193.86 m. All coordinates below are pixels in those crops.

| E sheet | mm per pixel | Casing columns / rows | Mouth columns | Continuous dark rows at lining |
| --- | ---: | --- | --- | --- |
| [Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) | 25.76 | 1029–1057 / 486–513 | 1034–1055 | 489–492 |
| [Comparative E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) | 20.37 | 668–702 / 669–704 | 673–700 | 670–683 |

In the study rasters every pixel across each listed row has mean RGB below 155. The line runs past the attendant space. I find no clear door swing, hatch outline or ladder symbol at the projection. The comparative sheet carries a watertight annotation **across** the passage near O. That identifies a different boundary. Lettering, thick strokes and reproduction can conceal small openings. The [publisher](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) warns of changes and these plans may share an original. Continuous ink alone cannot rule out an exit.

## What fits in the model?

[Check 575](../viewer/check-575.mjs) uses the loaded meshes, with stations increasing aft. It changes no geometry.

* **Floor hatch.** Across the 700 mm square, 213 of 5,041 positions at 10 mm spacing meet E floor within 25 mm below to 15 mm above. All lie on the outermost three sample lines. Zero positions pass the E walking test. At station 193.58 m the deck starts 2.56 m to port. A centre first clears navigation at 2.82 m, then clears the 420 mm wide by 1.82 m tall body test at 2.88 m. At station 193.86 m that last figure becomes 3.03 m near the slide. These limits apply to the fitted casing and lining. Another shaft axis or a stepped landing could change them.
* **Side mouth.** Reuse the [39-rise trial](sprint552.md) at 2.23 m to port, station 193.58 m. The climb measures 11.601 m from the engine floor. For this calculation alone, allow intersections within the square at the tunnel roof, cold hold floor, stepped insulation, hold overhead and F and G plates and ceilings. At E, allow only the 560 mm stretch of lining, skirt and rail within a 220 mm deep band. The two uprights, 39 treads and 740 body positions then clear the remaining tested geometry. Those positions include 582 on the climb, 84 across the foot and 74 across the head, with shared endpoints. This test does not establish a closure, handholds, operating clearance or access to the opposite side.

The [official report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) identifies the Orlop tunnel roof as watertight. Any opening needs a defensible way to maintain that boundary. The atlas sketches X317 and X318 still point to station 184 m, 9.58 m forward of this trial. Both landing positions are inferred. X325 remains an unresolved crossing and Hold020 stays under review. Seek an E Deck escape detail or a labelled shaft arrangement showing the upper termination and the means of reaching the lower door.
