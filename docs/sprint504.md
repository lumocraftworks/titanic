# Study 504 · Both turbine banks through one door

[Face forward on F Deck](https://rmstitanic.app/explore/?start=FM504). Open the port plate at M and walk past it. [Turn to starboard](https://rmstitanic.app/explore/?start=FTURN504). The lockers are on the left and the second-class stair enclosure is on the right. Twelve rooms on each side now share this approach from the stair.

![The two cabin alleys meet at a crossing ahead of bulkhead M](plan-504.svg)

## One door at this height

The M row on [page 14 of the US inquiry printing](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=14) gives one opening in machinery spaces, none between orlop and G, **one between F and E**, and two between E and D. The previous F Deck geometry allowed two unrestricted crossings at 6.78 m either side of centre. The marked position in the atlas met a solid partition. The separate engine-room opening X169 remains unchanged.

The [lateral-door table, F number 12](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) puts this door 12 ft 1½ in to port and gives a clear height of 6 ft 6 in and width of 3 ft. Use these secondary values for X170. The [inquiry account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) supports the operating principle. The parking direction, guide details and clipped wrench follow a fitted interpretation of [the hand-operated pattern](sprint333.md).

## Read the upper casing edge

On the [comparative F plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf), read the sheet at 13,000 pixels wide, bow right, crop origin (3140, 184). As in [study 500](sprint500.md), the 914 pixels from M to N represent 19.2024 m. M is at column 322 within the crop. The door symbol about 178 pixels above the centreline agrees within roughly 5 cm of the secondary offset. The line between the locker fronts and the stair continues across the ship.

The casing ends near column 418, or station 156.41 m. Move the **upper** step from 157.72 to 156.40 m and finish the lining at 156.46 m. Continue the low lid at 11.21 m above keel under the passage and bring the last transverse beam down against its underside. The main turbine, lower division and preceding beams stay in place. The [plate attribution](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) and [longitudinal registration](sprint321.md) make these approximate limits.

Seven divisions run roughly from row 420 to 832. Fit seven equal fronts from 3.15 m port to 5.46 m starboard. The printed locker projection appears about 0.75 m. The existing stair enclosure projects forward of M. To leave 0.85 m at the narrowest part of the crossing, the trial lockers project only 0.47 m including pulls. Their depth, internal subdivision and the stair return remain open to revision. The atlas keeps M at 158.422 m and the working seam of the two cabin banks at 158.43 m. F106 records the cross passage with two short returns beside the stair, meeting the banks at X1851 and X1852.

## Verify the crossing

Assembly 1617 slides outboard on the aft face. Its centre moves from 3.6957 to 4.7421 m port and the plate clears the opening by 96 mm. Inboard travel would run into the stair lining. Run `node viewer/check-504.mjs` for 54 positions of the assembly, targeting from both sides, 252 guided walks, 4,095 headroom probes through the door and 813 floor and ceiling checks along the crossing. Minimum sampled height through the opening is 1.9812 m. The test also samples the high roof, recessed lid and lowered beam. [The second-class route register](spaces/branches93.csv) records the revised stair walks to each cabin.
