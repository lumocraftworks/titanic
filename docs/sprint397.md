# From the third-class dining saloons to Scotland Road

Start at [the E Deck dining stair](https://rmstitanic.app/explore/?start=E3). Walk aft down either port flight to the after saloon. Return to E and use the starboard pair to descend forward. Each saloon has a way up to Scotland Road with both watertight doors between the rooms shut.

**Two proposed shortcuts started inside the F Deck casings.** X321 and X322 remain in the atlas for research. The connectivity check now excludes them. All four actual dining flights remain available. No wall, door or stair moved.

![F and E plans showing both dining rooms, two rejected ladder positions and the four opposed flights to the working passage](plan-397.svg)

## Which way to climb

| From F Deck | Side aisles | Stairs to E | Opening into Scotland Road |
| --- | --- | --- | --- |
| [Forward saloon](https://rmstitanic.app/explore/?start=E4), F042 and F043 | X880 or X881 to F044 | X086 or X087, starboard, climb aft | X114 at station 97.095 m |
| [After saloon](https://rmstitanic.app/explore/?start=E5), F045 and F046 | X882 or X883 to F047 | X084 or X085, port, climb forward | X113 at station 91.905 m |

Both pairs arrive at E057. The passage is E011. The forward saloon uses the after opening on E and the after saloon uses the forward opening. The four nominal flight widths add to 6.096 m, or 20 ft, before rail deductions.

## Historical controls

The [British inquiry, E and F Deck descriptions](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) identifies a central 20 ft ladderway from the working passage to the dining rooms below. The rooms occupied successive watertight compartments. The report describes direct access up from F spaces even with the watertight doors closed. [Third-class steward John Hart, questions 10132–36](https://www.titanicinquiry.org/BOTInq/BOTInq09Hart02.php) placed the dining room on F and recalled an open passage through a watertight bulkhead. He did not identify a particular gate. Closing both H gates here tests independent access.

Render the [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) and [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) sheets 6,500 pixels wide. Crop 835 × 490 from (2950, 135), bow right and port above. On E, inspect local columns 321–395 and rows 197–347 for the opposed pairs and approaches. On F, inspect columns 351–427 and rows 172–320 between the fans. The W.T.D. marks lie near (430, 95) and (430, 411). No separate passenger ladders through the two blocks can be identified here.

The [publisher’s note](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) cautions that the arrangements changed. [Study 287](sprint287.md) records the 3.7436 m difference between the nominal position of H and the fitted divider at 94.50 m. Keep those measurements separate. The checks establish the routes in the model. The exact alignment of the stairs, fans, uptakes and gates remains provisional.

## Testing the two proposals

Both E endpoints lie in the passage at x −5.78 m. Both F endpoints lie at x −3.00 m, 380 mm inside the port face of the modeled casing. At X321, station 87 m, the nearest casing end is 3.905 m away. At X322, station 99 m, it is 905 mm away. A visitor standing on E above either station could therefore appear close to a link that could never be used from below.

Run `node viewer/check-397.mjs` from the repository root after exporting the model and regenerating the atlas. Add `--write` to regenerate the diagram. The check fires rays from the F aisle at each proposed station and 370 mm to either side, at heights of 220, 1,200 and 1,960 mm above the floor. All 18 struck the port casing at x −3.38 m.

The walker covers each flight from both saloon aisles, in both directions, at 1×, 3× and 6×. All 48 trips used the assigned flight and passed through the E landing with X158 and X159 shut. Checks 15 and 287 separately cover the thresholds, seating, saloon aisles and both moving plates.
