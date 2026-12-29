# The Orlop crossing on twelve boiler-room ladders

[Study 620](sprint620.md) enlarges the two sets of rung marks in No. 2 and checks the model obstructions. The hand and transfer level of the aft flight remain unresolved.

[Climb the port ladder in No. 6](https://rmstitanic.app/explore/?start=LADDER6P) or [try the starboard side](https://rmstitanic.app/explore/?start=LADDER6S). On the way up you pass the height marked Orlop between the seventeenth and eighteenth rungs. You cannot step off there. The first place to stand is a small grating 380 mm higher. Walking back toward the opening starts the descent.

![A section through a model ladder and a comparison with the possible aft flight in No. 2](plan-531.svg)

## What the plans show

In [British inquiry question 19986](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding02.php), Edward Wilding explains where the partial deck continues. “The deck resumes again abaft the machinery space”. The [compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) lists the boiler rooms through both vertical ranges. [The Shipbuilder, June 1911, plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) names the rooms in the Orlop plan and shows their casings on G. The plan cuts through machinery, leaving room for individual platforms where evidence supports them.

[Wilding, questions 19919–20](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), places ladders in the air trunks at the funnel ends from the stokehold plates to Boat Deck, with access to the E Deck working passage. [Frederick Barrett, questions 1943–53](https://www.titanicinquiry.org/BOTInq/BOTInq03Barrett01.php), describes trying to descend toward No. 6 and returning by ladder to No. 5. The accounts leave the number of intermediate stops and precise transverse positions open.

## Where the viewer takes you

[Study 574](sprint574.md) moved both ladders in No. 6 forward by 2.65 m. Their former feet at station 37.5156 m would have been inside the after coal store. The table gives the revised stations. The proposed coal pocket access X329 is now recorded against Orlop010.

Each pair starts 7.04 m either side of the centreline. Read port first in each row. Stations increase aft from the forecastle break. All dimensions here describe the model. The ladder rises 5.73 m from −21.35 m to −15.62 m, crossing the atlas plane at −16 m. A horizontal transfer of 1.07 m puts the visitor on a plate 1.72 m wide and 1.84 m long. The atlas assigns it to a G bunker. Its height is about 2.21 m below the unadjusted G datum of −13.4112 m. After allowing for sheer, [study 597](sprint597.md) finds it only 0.27 to 1.24 m below the local G reference, depending on the boiler room.

| Reservation | Room | Physical links | Foot s | Landing s | Hold to G IDs | Unresolved proposals |
|---|---:|---|---:|---:|---|---|
| Orlop009 | 6 | X1515/16 | 34.8656 | 33.7956 | Hold006 to G016/018 | X215/216 |
| Orlop011 | 5 | X1517/18 | 42.4388 | 43.5088 | Hold008 to G019/022 | X219/220, X328 |
| Orlop013 | 4 | X1519/20 | 59.8124 | 60.8824 | Hold010 to G026/028 | X223/224 |
| Orlop015 | 3 | X1521/22 | 77.1860 | 78.2560 | Hold012 to G029/031 | X227/228 |
| Orlop017 | 2 | X1523/24 | 94.5596 | 95.6296 | Hold014 to G032/034 | X231/232 |
| Orlop019 | 1 | X1525/26 | 112.8476 | 113.9176 | Hold016 to G035/037 | X235/236 |

Continue 0.87 m along the grating away from the opening to reach a [study 52 cutaway](sprint52.md). The viewer offers Boat Deck on the port side and E on the starboard side. These assignments are illustrative. The connected walk ends at the grating. The proposed service openings and the [adjacent coal volumes](sprint535.md) remain separate reviews. This extends [study 517](sprint517.md) without adding any walkable Orlop floors.

## A possible aft ladder in No. 2

On [plate VI](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n322/mode/1up) crop 5,200 × 3,960 at (280, 1440) on the 10,710 × 5,600 scan. Resize to 1,360 pixels wide with bow right. No. 2’s boiler spans approximately columns 778–1038. Its [20 ft length and 15 ft 9 in diameter](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n235/mode/1up) imply about 42.65 pixels per metre horizontally and a consistent 205 pixels vertically. Taking column 548 as J at station 109.0444 m gives a trial station of 109.0444 + (548 − column) / 42.65.

Rung marks near columns 366, 685 and 1123 suggest a ladder forward of No. 1 and flights at **both ends of No. 2** near stations 105.8 and 95.6 m. Only the forward pair is modeled in No. 2. Piping overlaps the rung marks by the pump room. The joint Olympic and Titanic section leaves the ship, side, ash-ejector clearance and exact landing uncertain. At a trial station of 105.89 m and the current ±7.04 m offsets, both feet are clear but a solid ceiling interrupts each ascent at −15.72 m. The [reconstructed pump room](sprint578.md) sits beneath the coal by J. Neither its door nor the new bunker face establishes a landing above the trial position.

## Repeating the checks

Run `node viewer/check-531.mjs` after the regional export and route survey. The check verifies twelve direct ladder edges in the main graph, 228 rung contacts, 1,452 clear samples across the nominal Orlop plane, 17,388 body-clearance probes along reversible climbs and 5,508 support and clearance samples on the gratings. The 108 approaches and returns cover 1×, 3× and 6× at 20, 30 and 60 Hz. All six reviews retain their original IDs and remain pending for local landing evidence.
