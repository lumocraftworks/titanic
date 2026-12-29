# D Deck forward third-class promenade

[Study 607](sprint607.md) replaces the full-height sides of No. 2 with a rounded rim and closed cover. [Study 610](sprint610.md) does the same for the bunker hatch. The side walks and ladder guards remain.

From [No. 2 hatch](https://rmstitanic.app/explore/?start=HATCH366), follow the port side of the cargo trunk aft. The crossway between Nos. 2 and 3 gives access to the opposite side. At the [starboard ladder](https://rmstitanic.app/explore/?start=RAILS366), approach from forward to descend to E. A continuous guard closes the back of each opening.

![Promenade, cargo trunks and double ladderways](plan-366.svg)

## Dimensions and limits of the evidence

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes four double ladderways with individual ladders four feet wide. The forward starboard connection continues below. The model retains the two paired runs up to C and three paired runs down to E. Each flight has a nominal width of 1.2192 m. The survey checks each independently so that a good route down one side cannot conceal an obstruction on the other.

The [D Deck comparison plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) guides the arrangement. Stations below use the existing model datum and remain adjustable. They are useful for checking the fit of the two sides.

| Part | Model fit in metres | Evidence limit |
| --- | --- | --- |
| Hatch trunks | Centres 2.69 and 9.30, half breadth 3.048, lengths 5.0292 and 3.6576 | Existing cargo openings retained. No passenger access through the trunks |
| Aft guards | Centres 6.34 either side, stations 10.48 to 13.36, rails at 0.48 and 0.96 above deck | Landing location constrained by the flight. Rail section, collars, post spacing and toe plate estimated |
| Beams | Nine stations starting at 0.47, spaced 1.8288 | Follows existing beam positions. Knees, angles, rivet count and flange dimensions inferred |
| Electrical branches | 8.66 either side, three fittings on each run | Conjectural routing, quantity and guard design. No active lights or textures added |

The 1911 *Shipbuilder* accounts of [hull construction](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) and [electrical equipment](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) support the construction methods. They do not establish a wiring plan or a rivet schedule for this particular space. A yard section and lighting plan would take precedence. [Project 401](https://titanichg.com/project-401) is a secondary visual comparison. No dimensions were taken from it.

## Verification

Run `node viewer/check-366.mjs` on the exported Blender meshes. It checks both sides of the hatch bands, the side and end guards, all six overhead fittings, and the inboard and outboard walking lanes. The 646 probes include head clearance to 1.91 m. The ten flights are walked in both directions at 1×, 3× and 6×. The shipwide survey also visits both inspection points from the promenade crossway.
