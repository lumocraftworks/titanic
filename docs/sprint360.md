# Four cabins on the aft side of the forward D Deck crossway

Open [D-12](https://rmstitanic.app/explore/?start=D12) on the port side or [D-9](https://rmstitanic.app/explore/?start=D9) to starboard. Walk out into the crossway and turn back to check the pair of doors. Eight marks for D-1 through D-8 across the passage remain under review.

![D Deck cabins beside P4 and S4](plan-360.svg)

## Reading the print

The [White Star first-class plan](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) is held by the Steamship Historical Society of America, Vincent M. Love Collection, L2021.003.002. On the [D Deck sheet](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg), bow right, inspect columns 3063–3287 and rows 1230–1612 and 2420–2798 of the 6000 × 4000 scan. Compare the [abbreviation key](https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg).

I read the numbers as three berths in each room, with 1 and 2 sharing a footprint. The model shows eight lower berths and four folded uppers. D-9 and D-10 have a dressing table and wardrobe near the entrance and a washstand aft. The two outer cabins have paired wardrobes, a short screening return and drawer units near the side. The drawer identification, pillow ends, hardware, upper berth mechanism and joinery dimensions remain provisional.

## Registration

Distances are metres. Station increases aft. The crossway wall is at 20.365 and the existing aft partition at 24.00. Clear depth runs from 20.405 to 23.95. Dividers sit 9.43 from centre and outer linings 12.35. Each outer room meets two existing hull lights at 21.70 and 23.55. Their positions and the curvature behind the lining need independent confirmation.

For the printed door marks, subtract 2015 from the scan row and divide by 60.40 pixels per metre to port or 60.66 to starboard. These are local estimates from the existing registration. The fitted centres allow for the furniture and a 700 mm inward swing.

| Cabin | Opening | Print x | Model x | Absolute difference |
| --- | --- | ---: | ---: | ---: |
| D-12 | X1675 | −10.613 | −10.730 | 117 mm |
| D-10 | X1674 | −7.682 | −7.820 | 138 mm |
| D-9 | X1676 | +7.534 | +7.760 | 226 mm |
| D-11 | X1677 | +10.798 | +10.730 | 68 mm |

The first fit missed D-9 by 396 mm. Moving both inner openings 170 mm towards the centre reduced that discrepancy. The outer leaves initially clipped the handle allowance. Moving their centres 50 mm outboard and narrowing the wardrobe units from 430 to 360 mm left a route to the aft lights. The swings and these dimensions are reconstruction choices. The print alone cannot establish the installed hinge positions.

## Reproduction

After export, run `node viewer/check-360.mjs` for the 24 aisle returns, graph connections, swing checks and 360 lining samples. The smallest sampled swing allowance was 24 mm including the handle envelope. The minimum lining margin was 184 mm. Run `node viewer/check-331.mjs` for the combined 28-door walking and sightline checks, then `python3 plan/diagram360.py` to redraw the fitted plan from the exported routes.
