# Crossing G Deck ahead of No. 2 hatch

[Start at the starboard end of the passage](https://rmstitanic.app/explore/?start=GCROSS468). Cross to port and turn left. Three working cabin doors line the alley to your right. To return to F Deck, retrace your steps to the single stair on the starboard side.

![Modelled G Deck passage ahead of the hatch, both cabin banks, the starboard stair and the unresolved forward area](plan-468.svg)

## Two different gaps

[Study 464](sprint464.md) exposed a discrepancy between the room register and the walkable model. The register connected the port cabins, G004, only by a proposed local ladder. A visitor could already reach them by going **behind** No. 2 hatch. Neither plan supports that crossing.

The [British inquiry’s accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the forward starboard stairs under D Deck. The paired stairs continue down to F and a single flight reaches G. The [comparative G Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) places No. 2 against the after division of the compartment, with open space towards the forward stairs. Its open sleeping area conflicts with the inquiry’s count of rooms. For the limits of this comparison see the [plan publisher’s notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/).

The [Titanic panel reproduced by Paul Lee](https://paullee.com/titanic/g_deck_comp.jpg) in [his comparison](https://paullee.com/titanic/switch.php) shows partitions and a strip directly **ahead** of the hatch linking the branches on either side. It is a small reproduction. The red outline marks the area under discussion and supplies no dimensions.

## Locating the crossing

Use the [study 176 registration](sprint176.md) on the 750 × 370 image, with bow right. The projected 16½ × 20 ft opening spans about 65 × 79 pixels. Using column 614.5 at station 2.69 m, the strip between columns 647 and 656 runs from about +0.18 to −0.52 m. Two pixels represent roughly 0.15 m. This reading supports the side of the hatch on which to cross more strongly than the precise width.

The fitted walls run at −0.780 and +0.115 m. They meet the existing cabin fronts and leave **821 mm clear**. The aft wall face stops 23 mm short of the projected opening. The hatch reservation previously overlapped each cabin bank by 48 mm. G005 now contains the entire projection. Its extent aft includes the closed former route and does not enlarge the opening itself.

The register now connects the stair landing G078 to the starboard aisle G076, the crossing G077 and the port aisle G075. Six entries match the working doors. X286 remains a record of the unconfirmed local ladder and contributes no connection.

## Can the remaining rooms fit?

The inquiry places **26 rooms for 106 people** in the compartment aft of the leading firemen and greasers. The seven rooms for 34 passengers by the court belong to the next compartment. The current trial has six rooms and 16 places. Keeping all six would leave 20 rooms and 90 places to locate.

| Model measurement or assumption | Area |
| --- | ---: |
| Inside the hull between B and C, before deductions | 253.35 m² |
| Portion forward of the six fitted rooms | 121.46 m² |
| Same portion after deducting the 5.68 × 3.71 m stair enclosure | 100.39 m² |
| Footprints of 45 more two-tier stacks at 1.95 × 0.64 m | 56.16 m² |

That would leave about 44 m² for every partition, passage, hull clearance and other fitting in the forward area. The hull narrows to about 6.73 m from centre at B, so the current outer lining at 7.68 m cannot continue straight forward. Before adding cabins, the branching passages and inboard rooms visible in the comparison need to be reconciled with the hull across the full compartment. The arithmetic alone cannot settle the layout.

## Verification

Run `node viewer/check-468.mjs`. Five walking lines at three speeds and three frame rates passed 45 round trips from the stair approach to the far end of the port alley. The exported geometry passed 2,385 body rays including seated and standing eye heights. The former crossing was blocked at 183 navigation samples and both new wall faces were checked at four heights. The area estimate integrates 201 transverse sections of the exported hull 50 mm above the G Deck floor between stations −8.9132 and +6.6316 m.
