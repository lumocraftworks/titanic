# Eleven G Deck sidelights beside No. 2 hatch and the baggage rooms

**Earlier layout.** [Study 481](sprint481.md) replaces the six-room trial below. The new port cabin start works standing. Use the [port spur](https://rmstitanic.app/explore/?start=GSPUR481) for a seated view. The three baggage-room checks still apply.

[Look through the port cabin light at station 0.25 m](https://rmstitanic.app/explore/?start=GPORT469). From this spot a standing visitor can see through light 165 by looking just below the middle of the glass. The former seated view 71 mm above centre was possible in this trial only. Farther aft on the same side, the bags block the standing view through lights 205 and 214. Sit at the positions in the [sightline register](spaces/sightlines469.csv) to see through them.

![Diagram of eight cabin sidelights, three baggage lights and a section through the inclined opening at light 198](plan-469.svg)

## What the plans can tell us

The [British inquiry’s G Deck description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) records 26 third-class rooms for 106 passengers in the compartment immediately aft of the greasers. The next compartment contained first-class baggage, the post office, the racquet court and another seven third-class rooms for 34 passengers.

The [comparative G Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) labels the space by No. 2 hatch as open third-class berths. It shows baggage to port and starboard beside the bunker hatch. This supports the broad placement of both groups. The open arrangement leaves the boundaries of Titanic’s 26 rooms uncertain. The [six trial cabins](sprint468.md) and [berth positions](sprint470.md) remain estimates. R36 numbers identify model rooms.

| Group | Port | Starboard | Distance from centreline to inner lining |
| --- | --- | --- | --- |
| Third-class accommodation | 165, 175, 184, 198 | 168, 176, 185, 195 | 7.643 m |
| First-class baggage | 205, 214 | 221 | 8.983 m |

The stair landing now has its own entry, G078. Lights 142, 151 and 156 still meet its outboard wall. The comparison plan shows the stair but gives us too little information to assign each light to the landing or another compartment. All three remain open questions.

## A ten-millimetre adjustment inside

The eleven exterior centres and nominal diameters follow the [registered profile](skin.md) based on [Bob Read’s modern drawings](https://titanic-cad-plans.website/titanic-plans/). These port marks are 220 mm in diameter. The starboard marks are 230 mm. We retained that difference.

At stations 3.60 and 6.15 m we tested changes to berth positions and pillow ends. They gave little improvement in the narrowest views. Instead, the inner rims of lights 184, 185, 195 and 198 sit 10 mm above their glass axes. The connecting sleeves and both cuts through the lining follow that incline. At 198 the glass is 2.311 m beyond the wall. The adjustment amounts to about a quarter of a degree. This is a provisional way to fit the model. We have no measured section confirming that angle aboard Titanic.

## Verification on the exported ship

From the recorded positions, all eight cabin lights and starboard baggage light 221 give standing views. Lights 165, 168, 205, 214 and 221 also give seated views. Light 198 has the smallest standing range, with 20 clear points from 79 to 60 mm below centre. Each scan samples a single vertical line at 1 mm intervals from −100 to +100 mm, so a zero applies only to that position and line. The minimum and maximum heights in the [register](spaces/sightlines469.csv) refer to the listed eye, either 1.65 m standing or 1.15 m seated.

* `node viewer/check-469.mjs` checks 814 rays through the panes in both directions, 396 rim and wall positions, 14 eye paths, 4,422 vertical samples and 88 body clearances with eight nearby doors opened individually. Use `--write469` to regenerate the register.
* `node viewer/check-119.mjs` and `node viewer/check-162.mjs` test the cabin, post and baggage rooms. `node viewer/check-244.mjs` checks the full depth of the openings.
* `node viewer/check-433.mjs` compares the new geometry with the [original survey](spaces/lining433.csv). The eleven openings reduced the [previous total](sprint465.md) from 162 to **151 unresolved observations**. Of these, 31 on E, 41 on F and 26 on G aligned with room walls. A further 53 needed individual assessment. [Study 473](sprint473.md) follows the marks near the court and post office.
