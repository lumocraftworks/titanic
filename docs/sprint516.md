# Study 516 · Down to the port provision stores

[Stand on G Deck by the ice machinery](https://rmstitanic.app/explore/?start=PROVISION516). Face aft. The outboard stair descends to the Orlop. The adjoining stair climbs to F. At the foot, continue half a metre, turn inboard and then turn aft along the [port provision aisle](https://rmstitanic.app/explore/?start=HOLD4P).

![Plan of the two approaches on G Deck overlaid with the two 1911 stair symbols, and a section of the fitted descent](plan-516.svg)

## Finding the stair on two decks

[Plate V of The Shipbuilder, June 1911](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) shows a port stair between the ice cream room and the ice-making machinery on G. The Orlop plan below shows a stair beside the wine and spirits store. A mark on G alone could represent the flight up to F. The matching stair below gives evidence for a descent into the provision rooms. This is a joint Olympic and Titanic drawing made before Titanic entered service. The [refrigeration account](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-05-Refrigeration.html) places stores on both decks. Its reduced illustration reproduces the same plate.

Use the [10,940 × 5,600 scan](https://archive.org/download/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up). Bow right, port up. The following pixel coordinates are local to each crop. Use the [inquiry compartment schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) for the 63 ft between M and N. Divide the distance between their columns by 19.2024 m. Count forward from N at model station 177.6244 m and outboard from the centreline.

| Plan | Crop origin and size | N and M columns | Centre row | Stair columns and rows | Centre in model metres |
| --- | --- | --- | --- | --- | --- |
| G | (1960, 1360), 1150 × 1230 | 220, 1000 | 970 | 823–932, 600–630 | 161.44 aft, 8.74 port |
| Orlop | (1380, 3020), 1580 × 1120 | 770, 1558 | 583 | 1381–1478, 204–249 | 161.55 aft, 8.69 port |

A five-pixel shift amounts to about 12 cm here. The symbols may show different parts of the flight. Applying the longitudinal scale across the ship adds uncertainty. The two centres are consistent within the reading precision.

## Why the model shifts the stair

Both projected centres fall inside the [existing G to F stair](sprint37.md). Giving both flights the same entrance on G would make the same forward step lead to two decks. The fitted descent uses the adjacent lane below the upper return. Compared with the Orlop symbol, its centre is about **1.59 m farther outboard and 0.89 m farther forward**. A common shaft with a different landing arrangement remains possible.

The flight runs from station 159.51 to 161.81 m, 10.28 m to port. The model floor at its head is −15.183 m after allowing for deck slope and crown. The level floor below is −18.45 m. The 3.267 m rise, 16 steps, 1.12 m width between walls and direction of descent are fitted choices. Only the port overhead and two transverse beams at 160.2508 and 161.1652 m are trimmed for the well. The drawing does not establish the details of those joints.

## Limits of the connection

X1855 links G046 to Orlop022. This changes the [earlier inspection guidance](sprint318.md) for **No. 4 port only**. From the port cover, return forward along the aisle to station 162.35 m, turn outboard and climb forward to G. All seven cargo covers remain shut. The [starboard store](https://rmstitanic.app/explore/?start=HOLD4S) still requires Viewpoints to leave. Neither the proposed goods transfer X327 nor the [refrigerator door at N](sprint321.md) is counted as a crew entrance here.

## Check the exported flight

Run `node viewer/check-516.mjs` after the Blender export. The stair passed 54 walks, covering both directions on three tracks at 1×, 3× and 6× with 20, 30 and 60 updates per second. At 1,963 sampled points, the minimum overhead clearance was 2.173 m. The ray test ignores the first 215 mm above the walking line to allow for the steps.

For a visual check, [look up from Orlop](https://rmstitanic.app/explore/?start=RETURN516) and follow the flight in both directions. Check both eye heights at the first and last treads. From the lower landing, look up at the trimmed beams and check that the route to the port aisle stays clear. Confirm that the neighbouring G to F stair still works independently.
