# How the trimmers reached their forward quarters

[Start at the E Deck spiral landing](https://rmstitanic.app/explore/?start=EWATCH448). Keep No. 1 hatch on your right and pass the entrance to the port watch. Just beyond the hatch, turn right and then left. The door ahead leads to the room above the chain locker. The corresponding passage on the starboard side ends at the hatch corner in this interpretation.

![Three fitted trimmers’ compartments with the route from the spiral landing around the port side of No. 1 hatch](plan-448.svg)

## Three rooms, 72 places

The [British inquiry’s description of E Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) records three separate trimmers’ compartments with 24 places each. The model shows **24 of those 72 places**. Twelve are in the forward room and six are in each side room. We moved existing pairs of berths to follow the new partitions. The position of the other 48 places, the original tier arrangements and the locker count remain open.

[Charles Hendrickson, questions 4859–4869 and 4912–4918](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php), described the spiral stairs and agreed that the hatch lay beside firemen on one deck and trimmers on another. He first called it No. 2. We used the drawing to identify No. 1 here. The [day 33 arguments](https://www.titanicinquiry.org/BOTInq/BOTInq33Arguments03.php) distinguish proposals for watertight trunking from what the builders adopted. The casing in this model protects the hatch clearance. Its height and construction remain estimates.

## Locating the partitions

The [comparative E drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) shows a forward compartment, two side compartments and a short central approach that turns to port. At 6,500 pixels wide, with the bow to the right, [study 163](sprint163.md) gives the conversion from column *u* to station in metres as 5.205 − (*u* − 5372) / 24.35.

| Drawing feature | Column | Registered station | Model decision |
| --- | ---: | ---: | --- |
| Aft edge of hatch | 5790 | −11.96 m | Retain projected mouth at −11.92 m |
| Forward edge of hatch | 5878 | −15.58 m | Retain projected mouth at −15.58 m |
| Division of forward watch | 6026 | −21.65 m | Fit the centre door on this line |
| Apparent boundary of stores | 6181 | −28.02 m | Retain upper A at −26.29 m |

The 1.73 m disagreement at the stores remains. [Study 445](sprint445.md) explains the preference for the shipyard’s twelve-foot offset and the profile in [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg). The floor now extends to that panel. No connecting door has been made through the collision bulkhead. Two small marks on the comparative drawing may relate to the chain locker below. They remain unassigned.

## What changed in the route record

The earlier broad side reservations overlapped the projected hatch. E113 now holds that clearance. E117 receives the four spiral links and opens to the two hatch passages, E115 and E116. Only the port passage connects to E114, the forward approach. The width of the turn and the stop on the starboard side are fitted from the drawing. A construction plan could change them.

| Watch | Fitted room | Working door | Position in metres |
| --- | --- | --- | --- |
| E002 forward | R36-294 | X1067 | Centreline at −21.65 |
| E003 port | R36-292 | X1783 | 3.69 to port at −12.695 |
| E004 starboard | R36-293 | X1784 | 3.69 to starboard at −12.695 |

The two side rooms turn inboard ahead of the hatch. One stack in each room now stands in that return. The aft partitions separate the [provisional wash places](sprint450.md) from the sleeping rooms. [Study 449](sprint449.md) treats the sidelights. Door hands, the 860 mm openings and the exact paths between the bunks are estimates.

## Verification

Run `node viewer/check-448.mjs` after the atlas and viewer exports. It checked 19 rectangles for overlap, matched the berth footprints to the three watches and walked 48 trips covering 432 segments at 1×, 3× and 6×. Each trip began and ended with a closed door. The test also checks the blocked starboard turn.

`node viewer/check-179.mjs` checked the revised walls, floors, ceilings, door frames and berth feet in the exported geometry. Its 27,108 probes and 18 landing returns include the F and G watches. The smallest sampled margin between the E forward room and hull was 159 mm. `node viewer/check-445.mjs` repeated 24 store walks on the far side of the panel. These checks establish clearance in the model. They cannot establish the original use of an individual fitting.
