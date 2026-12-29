# Study 552 · The shaft escape beside the lavatory and cabin

**Update from [study 557](sprint557.md).** The F and G floors and overheads now span the gap described below. Each level has a closed 700 mm square casing. The thirtieth rung of the test ladder intersects the new F floor. The old trial shows why a clear approach at either end cannot establish a working escape. Both new floors, the tunnel roof and the insulated hold cover remain intact.

[Walk aft through the port tunnel](https://rmstitanic.app/explore/?start=SHAFT122), then [stand in the E passage facing O](https://rmstitanic.app/explore/?start=EO551). Two approaches lead to the same narrow strip of the ship. There is still no continuous climb between them.

![Plan readings on F and G, trial shaft, ladder and sealed boundaries in section](plan-552.svg)

## What lies between the two walks?

[Scott’s account of descending a ladder](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott01.php), questions 5573–83, and his [route along the working passage](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php), 5718–21, establish a descent. [Wilding’s evidence](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), 19923–25, distinguishes the electrical escape, the shaft tunnel escape leading to the after end of the working passage and a separate route from beyond O to the steering gear house.

Look just forward of O on [1911 Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up). On F, a small rectangle lies at the corner of the ladies’ lavatory. An adjacent bathroom has its own passage door farther forward. On G, the same feature occupies the after port corner of a room marked for four berths. The room door appears on the forward face. No door into either space is discernible on the rectangle itself. A ventilation feature remains possible.

### Compare the published plans

The [Swiss plan collection](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) cautions that the published drawings differ from the finished ship. The plans may share a source with Plate V. They help us read the location but do not supply a separate identification.

Render the first page of each PDF at 13,000 pixels on the long edge. Crop from column 1,300 and row 550 with width 1,500 and height 250. The bow is to the right. All readings below use the crop origin.

| Sheet | Columns O / N | Centre row | Mark columns / rows | Centre port / station |
|---|---|---:|---|---|
| [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) | 458 / 1,250 | 196 | 458–508 / 65–101 | 2.35 m / 193.56 m |
| [G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) | 218 / 1,024 | 226 | 218–270 / 82–121 | 2.54 m / 193.55 m |

Divide the [54 ft N–O interval](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) by the pixel separation to estimate metres per pixel. Measure rightward from O at station 194.0836 m and upward from the centreline. Allow at least five to eight pixels of reading uncertainty, about 100–170 mm. The resulting centres overlap the range in [study 540](sprint540.md) within that uncertainty. The apparent 1.04 by 0.77 m outline cannot distinguish the casing, insulation or clear opening.

## Where the model stops

The 700 mm [trial envelope](sprint549.md) occupies stations 193.27–193.97 m and extends 1.88–2.58 m to port. The F and G reservations F068 and G062 include this corner. The built floors of their adjoining passages lie at −12.342 and −14.780 m near the proposed climb. Their inner walls face it at 2.863 m to port. The floors stop short. Empty space above the refrigerated hold gives no evidence of a landing.

The [tunnel roof must remain watertight](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php). A continuous enclosed trunk would have to meet that roof, the hold floor, both heights of the insulated overhead and the top of the hold. Carrying the full 190.4 mm [lining](sprint208.md) up beside the casing would intersect the last steel channel. A simulated 10 mm return immediately forward of the casing clears the beam. The thickness and joint need confirmation.

## Could a climber reach both ends?

* **Tunnel.** From the port inspection point, continue aft at 1.40 m to port. At 193.58 m turn outboard toward the trial foot, 2.23 m from centreline. This approach clears the centre shaft. How the crew reached the starboard controls of X178 remains unresolved.
* **Ladder.** The 11.601 m rise admits a trial of 39 equal steps of about 297 mm, comparable with the [engine ladder study](sprint51.md). A centred 510 mm top rung overlaps E trim. A 480 mm tread shifted 52 mm toward centreline clears it. There is 34 mm between the ladder and the aft edge of the 420 mm square used to represent the walker. These tests estimate space only. They do not determine the actual ladder or confirm safe use.
* **E.** Stand just forward of [the slide at O](sprint551.md), then turn inboard. A trial 560 mm side opening between stations 193.30 and 193.86 m meets solid lining across every probe. A projecting skirting and handrail also intervene. The opening would require a protected side step and closure clear of the slide. No wall or roof has been cut.

## Reproduction

After export run `node viewer/check-552.mjs`. It checks each approach in both directions at 1×, 3× and 6× and 20, 30 and 60 Hz with X179 closed. The 36 walks and 2,905 floor and headroom samples give a lowest measured overhead of 2.434 m. The test compares 581 body positions through the projected climb and 81 sideways positions at each end with the actual meshes. The boxes exist only during the test. [X317, X318 and X325](spaces/access.csv) retain their separate identities.
