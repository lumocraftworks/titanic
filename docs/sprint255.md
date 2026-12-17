# Study 255 · F Deck wall ends and lower-deck sightlines

Stand in the [assistant engineers’ bay](https://rmstitanic.app/explore/?start=PORT255), then look inboard toward the existing door. The returned lining reaches forward of the light. Both door and berth remain in their previous positions. On the other side of the ship the first engineering officers’ bay has the same correction, with its own door station.

## Register the wall before cutting the steel

Review the [two side elevations](https://titanic-cad-plans.website/titanic-plans/) alongside the [F plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf), [G plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) and [1912 inquiry accommodation account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php). The inquiry puts stewards to port opposite the Turkish baths and engineering quarters alongside the reciprocating engine casing. It gives 64 second-class rooms in three compartments and seven third-class rooms alongside the court. It does not locate individual wall ends. [Project 401](https://titanichg.com/project-401) remains a visual comparison for fittings. No partition follows a rendering.

Render each comparative deck sheet 1,350 pixels wide, bow right and port above. Register locally between bulkheads. On F, K and L are near columns 550.5 and 447.5 at model stations 120.0172 and 141.0484 m. One image pixel represents about 0.20 m. The 120.35 m marks project near column 549. Similar areas around the two stairs have different partitions on the print. Keep the room labels and the five regular bays each side provisional. Do not infer subpixel offsets from that plate.

## Four trials retained

All distances are metres aft. The [station list](../exterior/ports255.json) uses the [study 251](sprint251.md) order. Positive mouth offsets point aft. Radii describe fitted cuts behind the glass. The exterior centre and diameter remain fixed. Each internal adjustment is reversible.

| Light and side | Station | Mouth offset | Radius | Change |
| --- | ---: | ---: | ---: | --- |
| 692 port | 62.850 | +0.023 | 0.115 | Common service division at 62.695 |
| 1317 port | 120.350 | 0 | 0.130 | R36-227 starts at 120.15 |
| 1320 starboard | 120.350 | 0 | 0.130 | R36-240 starts at 120.15 |
| 1662 starboard | 156.050 | −0.082 | 0.098 | Keep the 156.125 branch wall and return the lip into the aisle |

**Stewards.** The comparative F plate shows two electric baths on the port side. The Titanic panel of [Lee’s comparison](https://paullee.com/titanic/f_deck_comp.jpg) instead shows the service space described in [study 170](sprint170.md). Register column 491 between 584 at 56.0092 and 346 at 73.3828. This gives about 62.80 m with at least two pixels of uncertainty, approximately ±0.146 m. The old 74 mm wall left only 13 mm to the port centre. Moving its axis forward by 105 mm keeps the common end of R36-255, 256 and 312 within that uncertainty. The lip stops about 10 mm clear. X1076 at 63.90 and the second entrance at 68.13 still lead into the same room. Preserve both service doors at 59.76 and the pressing table.

**Engineering.** The previous side lining began at 120.40 and left both drawn marks outside the first bays. Advance the first partition and adjacent surfaces only. At 120.15 the new forward face is still about 96 mm abaft K. Keep the 11.09 m passage axes, doors at 121.934 and 122.113, the bedding and lockers in [study 143](sprint143.md), and the existing stair connections X193, X194, X282 and X283. No opening crosses K.

**Second class.** The starboard return leaves only 38 mm from wall face to profile centre. A local oblique sleeve preserves the 1.12 m branch between R36-082 and 084 and the route from the main stairs via X885. Its lip has about 8 mm to spare. Require the straight transverse centre ray in addition to a view down the sleeve. The fit is more eccentric than [study 251](sprint251.md). The 64-room arrangement remains an estimate per [study 93](sprint93.md). No additional stair at the proposed X285 has been inferred.

## Five remaining F or G wall conflicts

* F port 15.30, light 247. The first R36-186 wall is at 15.24 beside the double stair and the boundary of the well and bridge exports. Resolve the approach from X016 and X017, the stacked X1254 landing and the berth upright together.
* F starboard 61.05, light 667. The wall carrying bath arch X727 and changing-room door X728 meets the Cairo screen close to the fitting. Preserve the screen until the bay and room elevation can be registered.
* G port 11.65, light 228. The comparative sheet has open berths. [The Titanic comparison](https://paullee.com/titanic/g_deck_comp.jpg) shows a divided arrangement. The unresolved 1.64 m difference in the stair and aisle registration in [study 175](sprint175.md) makes a shift of R36-246/247 premature.
* G both 183.45, lights 1855 and 1856. On the G plate use columns 242 and 157.5 near N and O. The projected column near 212 falls beside a branch near No. 6 hatch. The model steps from a 10.02 m half-width to 8.53 between 183.47 and 183.55. Both marks coincide with the first wall thickness. Check R36-192/194 and 202/204 against the separate door branches at 181.30 and 185.625. X899 and X900 remain broad inferred markers.

## Verification

After Blender export run `python3 plan/rooms36.py` and `node viewer/check-255.mjs`. The export passed 200 two-way aperture rays, 96 lip and lining pairs, six fixed entrance checks and four standing sightlines. Repeat checks 246, 170, 167, 143, 93, 130, 37 and 36. The measured routes cover 30 engineering landing returns, nine stewards’ doorway returns and 192 second-class stair-to-room round trips. They test present-day model clearance only.
