# Crossing ahead of No. 2 hatch

[Face the crossing on F Deck](https://rmstitanic.app/explore/?start=FCROSS464). Walk across to port, turn left and follow the alley towards the after stairs. The short recess on your left between the hatch casings still ends at a wall.

![The passage links the starboard stairs and the port alley ahead of the projected hatch. The casing return aft of the hatch remains separate.](plan-464.svg)

## What the plans establish

The [British inquiry’s accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes a double stair down to F Deck on the forward starboard side, a single stair continuing to G and an after port stair to F. It records 147 ft of third-class accommodation in three watertight compartments behind the third watch.

The [comparative F Deck drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) shows an open strip ahead of No. 2 connecting the two alleys by the starboard stairs. A bank of small enclosures occupies the corresponding area aft of the hatch. See the [publisher’s description of the plans](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) for their limits. The old model marked two open edges in front of the actual alleys. There was no floor across the gap and both passage walls were solid.

## How far forward?

Render the comparison sheet at 6,500 pixels wide. Crop columns 4650–5820 and rows 65–765. The bow is to the right, port above. Use horizontal pixel coordinates relative to the left of this crop. The hatch extends from about 708 to 832, with the narrow passage between 832 and 852.

| Control | Estimated passage limits, metres aft of datum |
| --- | --- |
| No. 2 aft edge at 5.205 m, 24.35 pixels/m as in [study 163](sprint163.md) | −0.71 to +0.11 |
| Heavy divisions near 1024 and 708 registered to B and C at −8.9132 and +6.6316 m | −0.45 to +0.53 |
| Fitted wall axes | −0.730 to +0.115 |

The first control gives a 5.09 m hatch length, close to the 5.0292 m projected opening. The second would put the crossing partly inside that projection. We kept the full projection clear and moved the port alley end forward 110 mm. With 74 mm walls the model has **771 mm clear**. The aft wall ends at +0.152 m, 23 mm ahead of the projected opening. That margin describes the model only. Neither control establishes the original finished width.

The crossing now has its own floor, overhead and side returns. F015 covers the crossing alone. F089 and F090 reserve Nos. 2 and 3 vertically, F091 identifies the stair landing and F092 identifies the short port return. Six working doors now match their modelled thresholds. Moving the port partition between R36-182 and 183 forward 50 mm leaves 190 mm between its axis and the sidelight at station 1.90. Both doors stay in place.

## Still open

The drawing shows different cabin arrangements on either side. In particular, the larger outer port room marked 8 and the two rooms inboard do not match the three equal-depth bays now fitted. The forward banks remain reservations. Individual cabin assignments, berth capacities and the location of the C bulkhead passage need further evidence.

The proposed local ladder X286 was the only recorded connection for G004, a port cabin reservation below. The inquiry locates the stair to G on the opposite side. We retained the proposal for review and removed it from the connectivity count. G004 now stands alone in the reservation graph. The floor survey still reaches that area via a modelled crossing aft of No. 2 hatch. Its position and connection to the starboard landing need a separate comparison with the G plan.

## Verification

Run `node viewer/check-464.mjs`. Five walking lines, three speeds and three frame rates gave 45 round trips between the two stair approaches with closed-door collision active. Across three offset paths we checked the floor and 2,970 horizontal rays at five heights, including seated and standing eye level, against the exported shell, bow and well. These tests cover the current model. They do not establish the historical opening at C or whether it was usable during the sinking.
