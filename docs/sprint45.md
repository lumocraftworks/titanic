# Sprint 45 · Crew spaces beneath the forecastle

[Study 616](sprint616.md) updates the straight well boundary, crew door axes, hospital rooms and adjacent furniture. The two crew starts now sit just inside the recessed entrances.

Start at **CREWPORT** or **CREWSTBD** just inside the forward well doors. Walk forward beside the hospital rooms. The port door marked **Crew galley** and the starboard **Firemen’s mess** door both lead to stairs down to D Deck. Turn inboard at the foot to reach the [crew spiral landing](sprint37.md). For the seamen’s mess keep going forward along the port passage. Cross to starboard ahead of No. 1 hatch. Use **E** or **Open** at a closed door.

## Evidence and fit

Use the [C Deck strip of court exhibit 14b, NARA 5722336](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg). On the 13,249 px scan inspect a 1,550 × 1,020 crop from (10400, 9140). The bow is right and port is up. The aft break is near column 114. The lamp partition near 226 and the crew galley end near 484 give about 43–44 px/m using the [lamp room](sprint33.md) as a control. The fore end of No. 1 is near 755. The existing hatch bounds take precedence over that local approximation.

The [comparative D Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) shows paired stair symbols outboard of the spiral heads. Compare x 5660–5890 on the 6500 px rendering. [Hendrickson’s testimony, questions 4859–4866](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php) supports the lower crew circulation. It does not fix the C stair dimensions.

| Group | Fitted model in metres | Evidence limits |
| --- | --- | --- |
| Forward well | Two 0.90 m rough openings at x ±3.59 inboard of the third-class stairs. Passage boundaries at ±2.32 and ±4.315. | The plate shows two independent approaches. Widths, hinge sides and offsets clear the existing No. 2 coaming and passenger stairs. |
| Centre | Two hospital rooms, surgery and galley store aft. Stair enclosure, fan and carpenter’s shop ahead. No. 1 trunk spans −15.65 to −11.85. | The rooms follow the labels. The central stair enclosure and fan remain closed. The transverse passage ahead of the hatch stops at −18.55. |
| Port | Galley behind the lamp room, seamen’s mess forward of −8.55, two deck hands farther forward. | The bread locker is represented by shelving. Range plates, table, benches and bedding are inferred. |
| Starboard | Firemen’s mess, greasers’ mess and lamp trimmer and storekeeper compartment. | The far aft strip is treated as a return of the mess. The old washroom assignment is superseded. The outboard linings step inside the shell. |
| Crew stairs | Axes ±5.10, 1.10 m wide. Descend forward from −8.24 to −10.57. Both turn inboard on D at −11.29. | The axes, tread count, direction and transverse landing are fitted between the existing passenger enclosure and spiral trunk. Access on the model is for inspection. |

## Register and checks

The old broad reservations are replaced in the atlas after the earlier link IDs are assigned. X1049–1053 and X1088 now follow the fitted compartments. X121 passes through C360. X326 is an inferred chain inspection position moved clear of the hatch to −20.00. The forepeak and chain-handling area forward of the modeled return remain reservations. The route does not establish a passage through them.

Rebuild the outfit, run `node viewer/check-routes.mjs --survey`, regenerate the Blender atlas and run `python3 plan/paths37.py`. Run `node viewer/check-45.mjs` for the new doors, sight targets, swings, both stair approaches and walking speeds. Use `node viewer/check-11.mjs` for the retained passenger flights and hatch clearances, `node viewer/check-29.mjs` for GLB moving assemblies, and `python3 plan/check.py` for the register.
