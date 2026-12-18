# Study 351 · Which atlas openings really meet?

The two [reception arches](sprint337.md) exposed a flaw in the old reservation audit. A pair of spaces could have only one type of connection under the old check. On D Deck the passage into the lift landing is separate from the outboard entrance. Check the two actual pairs X350/X1665 and X353/X1666, require more than six metres of longitudinal separation, and continue flagging any other such duplication. The [White Star print](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg) supplies the wall and arch controls. The fitted widths remain adjustable.

## Two different position errors

* X038 is in the short return of Boat058. The main rectangle misses the stair by 780 mm. Include both return rectangles as the atlas already does. Leave the flight where it is.
* X221 is an estimated continuation of stokehold access from F. Its old E owner E056 now starts at 62.8 m. The projected station is 61.0092 m, inside E055, the Grand Staircase and lifts. Retain the coordinates for investigation, correct the owner and classify this as a review mark. The [comparative E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) supplies no justification here for opening a route into the Grand.

## Check the scope

Run `python3 plan/check.py` on a fresh register. Check the individual components left when shell points, review marks, closed boundaries and bulkhead doors are excluded. The nine bath and tank reservations then appear as one separate group even though X153 and X154 cross its boundary in the model. Inspect [the sliding doors](sprint327.md) independently. The A077 tank room still has no confirmed entry. The script identifies the other disconnected reservations by ID.

This is a test of atlas ownership and adjacency. A proposed route may still appear in that graph. Use the physical walking survey and door tests for passage, and retain the unknowns in the [progress register](spaces/progress69.csv).
