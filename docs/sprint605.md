# No. 6 hatch at the end of the E Deck working passage

From [the working passage](https://rmstitanic.app/explore/?start=HATCH605), face starboard across the raised cargo opening. Walk aft to the turn towards the stair. On [F Deck](https://rmstitanic.app/explore/?start=HATCH602), look up to inspect the underside of the E cover.

![Measured opening beside the pantry and berths, showing the two walks, the new starboard return and three retained cabin door axes](plan-605.svg)

## What the two plans establish

Use the [1911 Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) and the [comparative E sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) with the [study 542 crops and orientation](sprint542.md). Set O at 194.0836 m. For each column left of O add [16.4592 m](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) divided by the distance between the N and O columns. Apply the horizontal scale to the row span as an approximation.

| Sheet | O, N columns | Hatch columns | Rows | Fore to aft, m | Width, m |
| --- | --- | --- | --- | --- | --- |
| Plate IV | 1025, 1664 | 830–950 | 492–699 | 196.02–199.11 | 5.33 |
| Comparison | 662, 1470 | 418–566 | 670–926 | 196.04–199.05 | 5.21 |
| Aligned fit | | | | 195.91–198.96 | 5.49 |

At five pixels per edge, reading uncertainty is about 0.10–0.13 m per edge. E reads narrower than [F](sprint602.md). The centreline of the hatch lies slightly farther aft on both sheets. Neither is a dimensioned detail. Retain the common cargo opening pending a yard section. The sheets may share an original and [subdivision differed between ships](https://titanicverein.ch/titanic/bauplane-olympic-titanic/).

On Plate IV, the two forward rooms each carry a 4. Aft are a pantry to port and another 4 to starboard. Their ends meet the hatch. The two passages run alongside it. The drawing gives no verified side door or ladder inside the opening. This change fits only the end walls facing the hatch. The pantry and cabin interiors beyond them still need a separate study.

## How to read the model

[Jay Roches, reply 2](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/), citing *Titanic: The Ship Magnificent* vol. 1 pp. 193–194, identifies fore and aft walls at No. 6 on E, F and G. His account describes wooden covers with portable transverse beams in passenger spaces, tarpaulins available at E and alternatives including grilles and chains. It does not identify E’s precise closure at No. 6. The [court profile](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) supplies no separate E step like the one at G.

The model uses **a possible closed state in passenger service** because the opening borders occupied cabins on both sides of the ship. The eight-inch coaming, 50 mm boards and beam section use the F estimate. No chain, grille or E strap layout is asserted. The 2.42 m head closes the model above E. A future D study must establish what belongs above it.

The port passage keeps its existing inner edge 2.90 m from centreline. On starboard the previous wall was 3.72 m out. The model adds 0.82 m of floor beside the hatch and ends it at the two walls. This makes the local starboard passage 1.92 m wide before trim, wider than the roughly 1.3 m suggested by Plate IV. The outer cabin line and three nearby doors remain fixed pending a berth survey. The new floor follows the sheer break at station 199 m. A visitor cannot step onto the covers. X337 stays proposed and the [hold inspection](sprint338.md) remains separate.

Run `node viewer/check-605.mjs` for 1,705 F-to-E overhead samples, seated and standing views, clearance above the new floor, two 6× stops at the coaming and twelve walks along the passages. Run `node viewer/check-545.mjs` for the full working route. It now checks the No. 6 guard low down and the clear sightline above it. The No. 5 wall test is unchanged.
