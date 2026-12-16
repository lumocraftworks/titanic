# Study 36 · Lower deck circulation

## Review the fit

Use K, then Enter to keep a local note. The [notebook](community-feedback.md) can copy all open notes for review. The labels in the walkthrough describe the fitted spaces. The plan register still groups many rooms together.

### F Deck and stern approaches

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives 64 second-class staterooms in three compartments and direct stair communication. The [comparative F plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) shows branches off both alleys, a jog around the turbine and sanitary rooms near the aft stair. Inspect x 1030–2350 of a 6500 px wide rendering, bow right. Use bulkheads L, M, N and O at model stations 141.0484, 158.422, 177.6244 and 194.0836. Start at FTURBINE and FROOMS.

The 24 + 24 + 16 allocation, 1.12 m branch widths and four sanitary compartments are adjustable inspection fits. The regularized pairs do not establish any cabin number, capacity, exact partition, swinging hand or fixture. The two stair approaches stay separate across N. The first mesh test intercepted the old 21 m machinery cap at station 157.59. The revised 12 m upper turbine casing follows the registered opening, with lower shoulders over the machinery. The framing heights are provisional.

Compare the [G plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) near x 320–770 and the F plate near x 330–880. FSTERN and GSTERN follow port and starboard alleys around No. 6 hatch. The fit connects the forward end of the existing stair return to the outer rooms at 194.24–202.38 m without a new through passage into the adjoining passenger division. G Deck follows a tighter hull limit. The four rooms per side per deck are a partial blockout. No. 6 hatch, aft sanitary partitions and remaining stern accommodation need separate registration.

The access survey now checks beyond the landing partition. It separately identifies the swimming basin and tests the sloping bath stair using the exported flight index. A sampled plan rectangle establishes neither historical accuracy nor complete access to every space inside.

### Reproduction

After Blender export, run python3 plan/rooms36.py, node viewer/check-36.mjs, node viewer/check-29.mjs, node viewer/check-26.mjs, node viewer/check-routes.mjs --survey, python3 plan/audit.py, python3 plan/access35.py, python3 plan/gaps36.py, node viewer/door-audit.mjs --write and npm run build. The route survey samples actual mesh support and a 420 mm torso envelope with leaves open. The door checks exercise closure, targeting and both directions at 1×, 3× and 6×. Preserve inferred dimensions in exterior/lower36.py.

### E Deck accommodation and F Deck service

Compare the [E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) at x 3820–5300 and 1970–3380 with the inquiry's account of the 8½ ft working passage, its engine-room jog and the opposite passenger alley. EMESS opens opposite the engineers’ mess in the port jog. ECABINS opens opposite the alternate-class bank. The 4 first-class, 8 interchangeable and 19 second-class rooms are count controls. The station cuts, crew groupings and number of doors per group are inspection hypotheses. The simplified frontages do not reproduce the individual interlocking cabin outlines. No public shortcut through the engine casing is assumed.

FGALLEY starts at the after saloon. The F plate at x 2100–3400 puts the third-class pantry and stewards to port, galley to starboard, with bakery service near the uptake. Follow the two openings at x ±4.32 m. The inquiry locates these uses in the compartment but does not document the service door widths or the internal fit. The revised F049 and F051 labels describe the approaches. Their outlines still group several uses. Check the plate and fitted door labels before placing equipment.

### Mail and forward approaches

MAIL and POST sit at opposite ends of X181, a 1.12 m wide stair between stations 14.02 and 16.96 at x +6.00. Compare the F plate x 4480–5990 and G plate x 4550–6110. The drawn service flight beside the court is distinct from the racquets stair. Its endpoints, direction, width and the landing connection to the forward F alley are inferred. The passage and the sorting room have separate tested approaches. The sorting room doorway is at x +5.41, station 12.7. X1080 marks the passage into the broad sorting reservation, not the moving leaf itself. The G plate labels first-class baggage on both sides and the inquiry describes first-class baggage here. The starboard second-class label lacked support. The deck register now follows that evidence and moves the E016 passenger alley outboard to the actual model lining.

GROOMS opens the G return near No. 5 hatch. The comparative plan shows after third-class accommodation here. The connection from the existing switchback is an inspection hypothesis. Historical segregation and stair allocation need verification. The regularized cabins beside this return and the forward stairs are partial. Use the inquiry's G targets of 26 forward rooms, seven near the court and 60 aft for further subdivision. Comparative open-berth outlines do not demonstrate Titanic's final partitions.

### Watches, service doors and stores

Compare the E plate x 5050–6440 with the [inquiry accommodation description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php). The three trimmers’ watches of 24 use one forward and two after spaces around No. 1. The inquiry also records 44 seamen, a watch of 53 firemen on F and 15 leading firemen to port and 30 greasers to starboard on G. The inspection rooms establish neither the berth arrangements nor the spiral connection. ECROSS starts in the forward E cross passage.

The [inquiry bulkhead table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives one opening each in D and E and two in F between F and E Decks. The F service walk models one per division on the port side. X149, X151 and X153 use offsets of −4.43, −5.03 and −5.23 m. Widths of 0.92 m, offsets and hinged leaves are provisional. The second opening at F and the actual watertight gear remain unresolved.

On the G plate inspect x 1980–2870 for the starboard workshop and port supplies, then x 1000–2190 for the port cold-store alley. GSTORES follows the latter. The machinery inspection walk passes outside the existing framing at 10.51 m from centre. The route width and store partitions are estimates. Seven rooms beside the court follow the inquiry count. Baggage, workshops and stores retain independent approaches pending evidence for the transfers.

### Coverage and limits

The [room schedule](spaces/rooms36.csv) lists 297 inferred fits inside the existing 909 planning volumes. Search by R36 identifier in the atlas. These are model identifiers for this build. Each fit has a door on its perimeter, clears the other fitted rectangles and avoids the registered [hatch projections](https://rms-titanic.fr/otb/armement/otb_ecoutilles.pdf). The check samples the plan hull limit at 13 stations per fit. It does not test all passage floors against hatch projections. In particular, the existing E starboard alley crosses the uncertain lower projection of No. 4. Verify the coaming and trunk extent before cutting that floor.

| Deck | Main group | Separate | No route sample | Special checks | Voids |
| --- | ---: | ---: | ---: | ---: | ---: |
| E | 66 | 3 | 19 | 0 | 0 |
| F | 57 | 5 | 7 | 2 | 7 |
| G | 18 | 23 | 18 | 0 | 9 |

Of 234 reservations, 75 still need [individual route review](spaces/gaps36.csv), down from 156 at the previous audit. Two of the 44 without a route sample have only a standing point. The other 31 have local samples disconnected from the main group. The two special checks cover the pool basin and bath flight. A path touching a reservation can miss most of it. For example G005 is sampled behind No. 2 at station 5.93, outside the hatch footprint. Bunkers, tanks and trunks require sections showing actual working access before a walk can be justified.

The exported mesh survey tested 2,486 directed routes. The lower-deck checks targeted 300 new moving panels from both sides and exercised 1,902 traversals across three speeds. Inspect MAIL and GSTORES visually too. A floor can pass the mesh probes while the ocean surface obscures it. The viewer now clips the ocean at the loft’s 10.541 m waterline.
