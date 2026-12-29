# Study 595 · Clearing the ladder approach at L

[Stand at the engine-room ladder](https://rmstitanic.app/explore/?start=ENGINEEXIT). Turn away from the ladder and step about a metre to port. Turn aft, pass behind the ladder, then cross toward the door at L. Open the door to visit the turbine room, or turn forward to return to the main aisle. Four pump placeholders previously occupied parts of this walk.

[Visit the forward port pump](https://rmstitanic.app/explore/?start=WING595). Looking forward, the new paired heads are visible beyond the pillar. Going aft, pass between the second set and the square tank, then turn inboard again to reach the [refrigerating engines](sprint584.md). In the [starboard wing](sprint590.md), turn outboard at the end of the square tank to pass between the paired sets and the condenser drives.

![Two measured wing approaches, four fitted pump beds and an enlarged diagram of the new walk behind the ladder to the L door](plan-595.svg)

## What justifies moving four pumps?

The [1911 account of the machinery arrangement](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) places bilge and ballast pumps in the wings. The [inquiry machinery report](https://titanicinquiry.org/BOTInq/BOTReport/botRepMach.php) assigns two ballast pumps and two bilge pumps to the reciprocating room. It distinguishes the 250 ton per hour combined sets from the 150 ton per hour bilge pumps. The [study 49](sprint49.md) positions, at 2.02 m either side of the centreline, were placeholders.

[Plate VIII](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n326/mode/1up) shows two paired symbols near the port feed group and two alongside the starboard condenser. They occupy the wings on the plan. Their individual duties are unlabelled. The reconstruction places one combined set and one bilge set on each side. The combined sets take the forward position in each pair provisionally. The four **other** sets farther aft on starboard remain a separate [sanitary supply hypothesis](sprint590.md). Piping diagrams or a labelled yard plan could change the assignments.

The eight positions in the original drainage inventory remain eight. Three combined units are allocated to the boiler rooms, four units are here and one is in the turbine room. The paired barrels on a single bed count as one pump. The model uses the [same geometry function](../exterior/auxiliary590.py) for both groups, retaining the provisional study 49 bores and strokes for the drainage sets. The valve chests, guide spacing and local connections are fitted. No flow rate was used to deduce a cylinder diameter.

## Repeating the fit

Use the 1,430 pixel wide crops in [584](sprint584.md) and [590](sprint590.md). For each, divide the [K–L distance of 69 ft](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) by the span in pixels. The port crop uses K at column 1,348, L at 79 and the centreline at row 937. For starboard use 1,335, 72 and 4. Add the scaled distance aft of K to 120.0172 m. Negative offsets are to port. The symbol centre represents the combined outline of the paired heads and rectangular chest.

| Bed | Column, row | Plan station, offset (m) | Model station, offset (m) |
|---|---|---|---|
| Port forward | 1,058, 400 | 124.82, −8.90 | 124.82, −9.22 |
| Port aft | 802, 400 | 129.07, −8.90 | 128.85, −8.62 |
| Starboard forward | 724, 558 | 130.19, +9.23 | 130.21, +9.22 |
| Starboard aft | 494, 539 | 134.02, +8.91 | 134.00, +9.22 |

Allow up to 0.32 m of transverse adjustment and 0.22 m along the ship in this fit. The beds clear the round pillar shoes and preserve the [lower approach to the brine room wall](sprint573.md). In particular the after port bed moves forward to keep the turn clear. These are fitted clearances, without evidence that a ladder existed there.

The condenser outline spans about 98 pixels from row 684 to 782, or 1.63 m. The former 2.16 m bed left too little space between a drive and the adjacent pump. The narrower fitted casing and 1.70 m bed move outboard by 250 mm. The [documented cooling surface](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) remains 3,600 square feet. It does not determine the shell breadth. The long inlet stays in place relative to the centre of the shell.

## What the walks establish

The 630 mm port gap is between the bed and the square tank. On starboard the pump and air set leave 590 mm. A 420 mm visitor centred there has 85 mm to either side. The walks now keep clear of the outboard frames, the edge of the plates at K, the projecting handwheels, the turning wheel and the webs by K and L.

The [new geometry test](../viewer/check-595.mjs) checks the four former positions, the replacement cylinders and bed corners, both eye heights, the ladder and the existing door at L. It runs 54 approaches with L closed and 18 through the open door. The [port](../viewer/check-584.mjs) and [starboard](../viewer/check-590.mjs) walks still return to the controls. The [historical door survey](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) and [study 48](sprint48.md) govern the door. Its inspection lintel remains raised. These floor tests establish neither the ladder’s historical position nor a route to the upper refrigeration spaces.
