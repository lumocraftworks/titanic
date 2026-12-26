# How C-83 regained its second sidelight

[Enter C-83](https://rmstitanic.app/explore/?start=C83) from beside the after Grand Staircase. The cabin now extends 950 mm farther aft, past its second large sidelight. Its bathroom opens from the cabin. In [C-85](https://rmstitanic.app/explore/?start=C85), turn forward to the other bathroom or [open the connecting door to C-87](https://rmstitanic.app/explore/?start=CLINK411). The [door from C-87 to C-89](sprint410.md) is a separate opening.

![Starboard C Deck plan showing four sidelights, opposite private bathrooms and the connection aft to C-87](plan-411.svg)

## Reading the drawing

On [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [NARA 5722336](https://catalog.archives.gov/id/5722336), inspect columns 4970–5435, rows 9950–10222 of the 13,249 × 11,481 scan. Forward is right. A continuous line runs beside the landing. Two bath labels sit either side of a diagonal running the opposite way to the [C-89 and C-91 pair](sprint407.md). Each bath shows a door swing from its own bedroom. The WC labels are clear. Their door marks remain uncertain.

[The Swiss C Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) offers a comparison. Its [publisher’s notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) explain limits on dating these drawings. [The Shipbuilder, June 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes connecting rooms and private baths in the Olympic class. [Steward Andrew Cunningham](https://www.titanicinquiry.org/USInq2/AmInq09Cunningham01.php) mentions C-85 and C-87 in his section. These sources leave the precise furniture arrangement and the state of the connecting door during the voyage unknown.

## Registration and remaining choices

The transverse partition at column 5268 lies aft of the landing front near 5299. In the previous model both landed at station 129 m, leaving a large sidelight inside a WC. With 100 mm partitions and the current light surrounds, stations 129.83–130.19 m leave both openings clear. The fit uses 129.95 m. It assigns the lights at 127.70 and 129.50 m to C-83, the one at 130.40 m to the outer WC, and the one at 132.25 m to the bath off C-85. All four existing hull openings remain in place.

Columns 5395, 5268, 5151 and 5017 correspond to stations 126.78, 129.95, 132.72 and 136.20 m. Local scales range from 23.7 to 26.0 mm per pixel. Rows 9989–10203 map to x +8.33–13.57 m. The starboard lining now continues at +8.33 m past the landing. Port remains at −8.85 m pending separate registration. The diagonal joins station 130.75 m at x +11.85 m to 131.89 m at +10.22 m.

| Opening | From → to | Station, m | x, m | Width, m | Basis |
| --- | --- | ---: | ---: | ---: | --- |
| X566 | Landing → C-83 | 129.36 | 8.33 | .86 | Swing near column 5294 |
| X587 | C-83 → bath C251 | 129.95 | 10.10 | .86 | Swing near row 10064 |
| X586 | Bath C251 → WC C250 | 131.89 | 9.65 | .66 | Inferred |
| X588 | Landing → C-85 | 133.63 | 8.33 | .86 | Swing near column 5111 |
| X1750 | C-85 → bath C375 | 132.72 | 11.55 | .86 | Swing near row 10120 |
| X1751 | Bath C375 → WC C376 | 130.75 | 12.42 | .66 | Inferred |
| X1749 | C-85 → C-87 | 136.20 | 9.82 | .76 | Swing near row 10045 |

All widths are estimates. The C-87 door swings aft on its outboard hinge. Its fitted centre is about 120 mm outboard of the scan reading. Each bedroom retains two 1.97 m beds and a washstand. Both WC doors open into the bathrooms. A 620 mm trial gate put the open handle inside the walking envelope. Moving the partition 50 mm forward permits a 660 mm opening beside a 1.54 × .69 m tub, with 514 mm between the tips of the two open leaves along the ship. Tub orientation, the location of each WC pan and the bed directions are reversible fits. The arc at the forward boundary of C-83 still needs a coordinated study of C-81 and its bed.

## Tests

Run `node viewer/check-411.mjs`. Six walks use the connecting door with both corridor doors closed. The exported moving geometry clears the furniture footprints by at least 133 mm across 181 angle samples. At the four sanitary openings, the open panels and hardware clear the centreline by 226 mm or more against a walking radius of 210 mm. Another 24 walks reach the four sanitary spaces in both directions at 1×, 3× and 6×. The test checks operation from both sides, lateral movement inside each WC, the four sidelight assignments, 54 rays across the skew partition and six across the former passage doors. [Study 94’s fixture register](spaces/returns94.csv) records the new approach points.

The four-direction C Deck flood test originally missed the turn between the open WC leaf and the diagonal wall in C-85. Sampling every 50 mm instead of 100 mm connects the turn while preserving the 210 mm body radius and prohibiting diagonal shortcuts. With room doors open, all tested thresholds and starts connect across 597,690 reachable samples.
