# Study 364 · D Deck second-class tandem cabins

From [the inner cabin P2](https://rmstitanic.app/explore/?start=SC364P2), walk between the bunks and turn outboard at the end. You can reach the porthole without entering [the outer cabin P3](https://rmstitanic.app/explore/?start=SC364P3). Compare [S6](https://rmstitanic.app/explore/?start=SC364S6) across the ship. These codes identify model positions. Historical room numbers remain open.

![Second-class cabin layout and paired berths](plan-364.svg)

## Reading the plan

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places 38 rooms and sanitary spaces in the 88 feet aft of the saloon. This study covers **14 candidate rooms** between the first and second transverse passages. The [D drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) shows two rows of four-berth marks farther outboard and three two-berth spaces inboard on each side. The second row reaches the shell around the shorter outer rooms. Starboard marks are less distinct. Repeating the clearer pattern gives six doubles and eight fours, or 44 sleeping places. The [collection notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) caution that publication plans can predate changes. The full count discrepancy discussed in [study 308](sprint308.md) remains open.

Reproduce the crop with `pdftoppm -scale-to 13200 -singlefile -png -x 1970 -y 288 -W 708 -H 1300 research-local/planddeck.pdf output/control364`. Bow right, port above. Inspect columns 235–585 at rows 30–430 and 857–1240. Use the [study 307 scale and station register](sprint307.md), 0.9144 m per 44.16922 pixels here. The model retains the passage walls already fitted to the lights.

| Model positions on each side | Entrance | Fitted dimensions in metres |
| --- | --- | --- |
| 1, 2, 3 from inboard out | First branch, aft wall | Openings centred 5.15, 7.855, 10.48 off centreline |
| 4 | Longitudinal alley | Station 183.57 at 4.25 off centreline |
| 5, 6, 7 from inboard out | Second branch, forward wall | Same three offsets as the first branch |

Station limits are 180.305 to 187.495 port and 187.545 starboard. Partition axes lie at offsets 6.64 and 9.07. The division at 183.90 separates the two private extensions. The 11.90 lining simplifies the changing hull breadth. Splayed returns connect to the existing lights at 181.60 port or 181.65 starboard, then 183.45, 184.35 and 186.20 on both sides. Their allocation, the 0.70 door widths, hinge hands and wall dimensions are fitted estimates. D051 and D052 now identify P5 and S5. X1698–1711 record the fourteen working doors.

## What the photographs support

The [1911 Shipbuilder description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) explains the tandem daylight arrangement. Royal Museums Greenwich identifies [Olympic E-89](https://www.rmg.co.uk/collections/objects/rmgc-object-20503) as the inner cabin with a private passage and [E-90](https://www.rmg.co.uk/collections/objects/rmgc-object-20504) as its outer neighbour. These views on a different ship and deck guide the stacked berths, raised end boards, drawer fronts, curtain rods and washstands with basin, tap, shelves and mirror. The model uses 1.96 × 0.68 m berth frames. Exact orientation, pillow ends, washstand locations and small cupboard marks remain uncertain. No textures were added.

Run `node viewer/check-364.mjs` after regenerating the atlas, navigation graph and GLBs. It checks the stair routes manually and with guidance at three speeds, door sweeps, furniture, room starts, floor and ceiling intersections, mirrors and both directions through eight lights at seated and standing heights. Run `node viewer/check-220.mjs` to verify the reflecting surfaces.
