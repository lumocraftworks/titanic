# Study 36 · Lower deck circulation

## Review the fit

Use K, then Enter to keep a local note. The [notebook](community-feedback.md) can copy all open notes for review. The labels in the walkthrough describe the fitted spaces. The plan register still groups many rooms together.

### F Deck and stern approaches

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives 64 second-class staterooms in three compartments and direct stair communication. The [comparative F plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) shows branches off both alleys, a jog around the turbine and sanitary rooms near the aft stair. Inspect x 1030–2350 of a 6500 px wide rendering, bow right. Use bulkheads L, M, N and O at model stations 141.0484, 158.422, 177.6244 and 194.0836. Start at FTURBINE and FROOMS.

The 24 + 24 + 16 allocation, 1.12 m branch widths and four sanitary compartments are adjustable inspection fits. The regularized pairs do not establish any cabin number, capacity, exact partition, swinging hand or fixture. The two stair approaches stay separate across N. The first mesh test intercepted the old 21 m machinery cap at station 157.59. The revised 12 m upper turbine casing follows the registered opening, with lower shoulders over the machinery. The framing heights are provisional.

Compare the [G plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) near x 320–770 and the F plate near x 330–880. FSTERN and GSTERN follow port and starboard alleys around No. 6 hatch. The fit connects the forward end of the existing stair return to the outer rooms at 194.24–202.38 m without a new through passage into the adjoining passenger division. G Deck follows a tighter hull limit. The four rooms per side per deck are a partial blockout. No. 6 hatch, aft sanitary partitions and remaining stern accommodation need separate registration.

The access survey now checks beyond the landing partition. It separately identifies the swimming basin and tests the sloping bath stair using the exported flight index. A sampled plan rectangle establishes neither historical accuracy nor complete access to every space inside.

### Reproduction

After Blender export, run node viewer/check-36.mjs, node viewer/check-29.mjs, node viewer/check-26.mjs, node viewer/check-routes.mjs --survey, python3 plan/access35.py, node viewer/door-audit.mjs --write and npm run build. The route survey samples actual mesh support and a 420 mm torso envelope with leaves open. The door checks exercise closure, targeting and both directions at 1×, 3× and 6×. Preserve inferred dimensions in exterior/lower36.py.

### E Deck accommodation and F Deck service

Compare the [E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) at x 3820–5300 and 1970–3380 with the inquiry's account of the 8½ ft working passage, its engine-room jog and the opposite passenger alley. EMESS opens opposite the engineers’ mess in the port jog. ECABINS opens opposite the alternate-class bank. The 4 first-class, 8 interchangeable and 19 second-class rooms are count controls. The station cuts, crew groupings and number of doors per group are inspection hypotheses. The simplified frontages do not reproduce the individual interlocking cabin outlines. No public shortcut through the engine casing is assumed.

FGALLEY starts at the after saloon. The F plate at x 2100–3400 puts the third-class pantry and stewards to port, galley to starboard, with bakery service near the uptake. Follow the two openings at x ±4.32 m. The inquiry locates these uses in the compartment but does not document the service door widths or the internal fit. The older grouped rectangles for F049 and F051 are not reliable indications of use. Check the plate and fitted door labels before placing equipment.

### Mail and forward approaches

MAIL and POST sit at opposite ends of X181, a 1.12 m wide stair between stations 14.02 and 16.96 at x +6.00. Compare the F plate x 4480–5990 and G plate x 4550–6110. The drawn service flight beside the court is distinct from the racquets stair. Its endpoints, direction, width and the landing connection to the forward F alley are inferred. The passage and the sorting room have separate tested approaches. The sorting room doorway is at x +5.41, station 12.7. X1080 marks the passage into the broad sorting reservation, not the moving leaf itself. The G plate labels first-class baggage on both sides and the inquiry describes first-class baggage here. The starboard second-class label lacked support. The deck register now follows that evidence and moves the E016 passenger alley outboard to the actual model lining.

GROOMS opens the G return near No. 5 hatch. The comparative plan shows after third-class accommodation here. The connection from the existing switchback is an inspection hypothesis. Historical segregation and stair allocation need verification. The regularized cabins beside this return and the forward stairs are partial. Use the inquiry's G targets of 26 forward rooms, seven near the court and 60 aft for further subdivision. Comparative open-berth outlines do not demonstrate Titanic's final partitions.
