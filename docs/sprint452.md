# Where the third watch slept

[Stand at the port entrance on F Deck](https://rmstitanic.app/explore/?start=FWATCH452). Open the door and walk forward with No. 1 hatch to your right. Pass the two pairs of berths along the hull. The room opens out across the ship beyond the hatch. The separate starboard entrance leads to a much smaller room.

![The port entrance beside the spirals, four walking lanes between the forward bunks and a separate starboard annex](plan-452.svg)

## The missing entrance

The previous model placed a door at the forward end of the port passage. The [comparative F Deck drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) shows the dividing line and an entrance beside the stair landing at the **aft** end of No. 1 hatch. The port side continues into the forward sleeping room. The starboard side has a separate enclosure.

We moved the working port door 4.54 m aft to meet the landing and opened the former doorway into the full passage. We also closed the starboard corner and gave that room its own entrance. The few letters visible there suggest leading firemen. The [British inquiry’s accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places 15 leading firemen on G Deck alongside 30 greasers. We have kept the [G Deck allocation](sprint451.md) and left F086 as a crew annex of uncertain use.

The report gives **53 firemen in the third watch** on F Deck. The drawing also shows 53. This model has 28 places, up from 12. Six stacks in each of two rows forward and two more on the port side allow walking access to every ladder. The count of tiers, orientation of the bunks and position of the eight lockers remain estimates. Another 25 places have yet to be located.

## Which lines guided the fit

On the 6,500-pixel comparison drawing, take a 1,000 × 460 crop beginning at (5500, 170), bow right and port above. Columns 267 and 357 frame No. 1 hatch. Fitting those 90 pixels to the projected 12-foot opening gives 24.61 pixels per metre. For a local column *u*, the station in metres is −11.9212 − (*u* − 267) × 3.6576 / 90. The projected mouth supplies the scale, so its agreement with the drawing is not independent corroboration.

| Feature | Local reading | Fitted position | Uncertainty |
| --- | ---: | ---: | --- |
| Door line beside the stair landing | −11.92 m | −11.73 m | The casing allows about 19 cm beyond the hatch mouth. |
| Forward end of the starboard annex | −14.89 m | −16.27 m | The model uses the full flank for the enclosure. The shorter line near column 340 needs confirmation. |
| Aft edge of the chain locker | −24.15 m | −22.63 m | The local transfer disagrees with the compartment dimensions by 1.52 m. |

The [inquiry compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) and [study 445](sprint445.md) govern the forward limit. The room extends 689 mm farther forward to lower bulkhead A. The chain locker itself, the ladder enclosure beyond the wall and the connection between their different limits remain unresolved. There is no through door.

[Charles Hendrickson’s evidence, questions 4859–4869 and 4912–4918](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php), supports the spiral approach and proximity of sleeping quarters to a hatch. The hatch number in that exchange is ambiguous. The plan identifies No. 1. The [day 33 proceedings](https://www.titanicinquiry.org/BOTInq/BOTInq33Arguments03.php) distinguish proposals for watertight trunking from the arrangement adopted. We have reserved clearance around the opening without assigning a watertight rating to the casing.

## Walking and checking the fit

F085 connects the paired spirals to the port watch through X1790, the starboard annex through X1791 and the [two WC bays](sprint454.md) through X1792 and X1793. F084 reserves the hatch itself. The fitted room ledger records the entrance flank as R36-295. The atlas retains both parts of F002 so that the forward berths and their routes belong to the same room.

* `node viewer/check-452.mjs` walked to the rung side of each stack and into the annex, then returned to the landing. Ten approach points serve the fourteen stacks. The two central aisles each serve both sides. All 540 directional trials passed at two eye heights, three speeds and 20, 30 or 60 updates per second.
* `node viewer/check-179.mjs` sampled the actual hull, walls, floors, ceilings, frames, feet and rungs across six watches. Its 32,278 probes and 18 returns passed. The smallest sampled margin along the F watch was 334 mm.
* [Study 453](sprint453.md) checks sightlines through the revised rows. The [paired spirals](sprint37.md) and their onward connections remain in place.

The geometry tests establish what visitors can reach in this model. They do not establish the original berth arrangement.
