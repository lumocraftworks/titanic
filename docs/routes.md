# Exterior study 02 · stairs and deck geometry

See [study 04](raised-decks.md) for updated stair positions, after entrance, camber and roofs. The [hull study](form.md) supersedes the shell and water plane below. This record preserves the study 02 route evidence. [Study 630](sprint630.md) revises the port stair axis from −4.05 to −3.6576 m.

[Blender scene](../exterior/Routes.blend) · [Shared controls](../exterior/controls.json) · [Deck generator](../exterior/decks.py) · [Walkthrough](walkthrough.md)

This study supersedes the trial stairs and parallel flat deck levels of [study 01](exterior.md). It tests physical connections on the April 1912 ship. It allows crew access for inspection and does not simulate class restrictions, staff, locked gates, or emergency arrangements. The second-class stair is included only between B and Boat Deck to connect the exterior routes. No public passage from the bow all the way to the stern is claimed.

## What changed the layout

The [1912 inquiry, description of the ship](https://titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) gives the vertical intervals. The [accommodation report](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes where passengers and crew could change decks. The [court exhibit, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) locates many of the same openings. The exhibit is a schematic arrangement, revision unconfirmed. An arrangement symbol documents the drawn connection. It rarely fixes an exact tread or opening dimension.

Coordinates follow the [bow study](forecastle.md). X is starboard, s is metres aft from the forecastle break and equals −Y. Positive and negative transverse offsets are given as ± for paired flights. On the 13,249 × 11,481 scan, u increases to the right toward the bow and v down the sheet toward starboard. Use approximately 40.8 pixels per metre across the local centreline and 40–42 along it. Register each row at its own deck ends, house edges and matching symbols. Do not project a single scan column through all four plans. Registration differences of metres remain possible.

### Vertical controls

| Evidence | Adopted dimension | Status |
| --- | --- | --- |
| BOT-1912 description, principal dimensions, C to B and B to A | 9 ft each = 2.7432 m each | Documented |
| Same table, A to Boat | 9 ft 6 in = 2.8956 m | Documented |
| Same table, keel to lowest C beam | 64 ft 9 in = 19.7358 m | Documented. NARA title says 64 ft 6 in. A 3 in discrepancy remains. Use the inquiry for this study. |
| Same report, D relative to 34 ft 7 in waterline, amidships / bow / stern | 20 / 33 / 25 ft. Add D to C intervals of 10 ft 6 in / 9 ft / 9 ft 6 in in the D Deck paragraph | C rises by about 11 ft 6 in (3.5052 m) at bow and 4 ft (1.2192 m) at stern relative to amidships. Inferred from rounded figures. |
| B origin to nominal lowest B | −1.9452 m | Inferred, from the previous bow anchor and trial interpolation. Lowest station s = 112 m is provisional. |
| Local keel and review water plane | −24.4242 m, −13.988 m | Keel follows the previous rows. Water plane approximates the above draught referenced to that datum. Unresolved moulded and loaded condition. |

The shared sheer curve in controls.json interpolates these anchors. It does not claim exact offsets. Original local camber is retained on the forecastle and forward well. The central and aft decks still lack calibrated camber. Deck beams, plating and top-of-finish heights have not been resolved. NARA profile near the stern shows a counter above the waterline and an inset sternpost. The new shell uses a stepped set of longitudinal setbacks for that shape and a modest stem rake. Below-water sections remain schematic. Obtain HNW-LINES before deriving hydrostatics, frame cuts or fair hull surfaces.

### Route register

In the table, each lower-to-upper run is in metres. Widths, offsets, rail profiles, step counts, landing dimensions and headroom are **inferred** or **unresolved** even where a connection is documented. The editable list in controls.json uses name, lower level, upper level, X, lower s, upper s and width.

| Route and evidence | Working model |
| --- | --- |
| Forecastle to forward well · NARA B and C paired stair symbols, see [forecastle](forecastle.md) | Retain ±5.25 m flights at s = 0 to 1.8. These are different from the single stair at the opposite end of the well. |
| Forward well to B · BOT B Deck describes one ladderway. NARA B, at the forward face beside B2, shows DOWN on port. C beside C2 shows UP, about 160 px port of CL. No matching starboard symbol. | One port flight X −4.05, s 13.61 → 15.24. About 65 px run. No starboard duplicate. |
| Forward B to A to Boat · BOT Boat and B paragraphs, both sides. B near B6/B10, A near A4/A8 and opposite, Boat beside officers' promenade and forward boats. B flight near u 9528–9622, A stair group about u 9416–9634, Boat opening around u 9410–9496. | ±10.18, s 21.72 → 24.00 and 25.10 → 27.35. The A landing opens outboard. Read's figure 2 supports the direction and intervening landing. The side opening and screen are shown open for inspection. The fitted sliding door arrangement is unresolved. |
| Midship A to Boat · BOT Boat paragraph, paired. A UP near cloak room at u 6110–6210, Boat DOWN near deck chairs, about 250 px off CL. | ±6.12, s 108.50 → 106.05. The high landing is forward of the low one. |
| A to Boat aft · BOT Boat paragraph explicitly specifies two vertical crew ladders. Compare NARA aft Boat corners and Read's ladder study figure 4. | ±9.35 at s 169.6, activated with E. No broad aft passenger flight. |
| Second-class entrance · BOT Boat, A and B paragraphs. NARA Boat entrance either side of lift, A enclosed stair behind verandah and B entrance near smoke room. Plan stair runs approximately 80 px either side of centreline lift. | Two pairs of return flights around the lift, X ±1.85, s 159.50–161.50. The A-level turn cannot exit to the promenade. B and Boat side entries open. Stair profile, hand and doors inferred. Lower continuation to F outside scope. The separate aft B stair to lower decks is not this trunk. |
| Aft B to after well · BOT B paragraph, NARA B beside second-class promenade, C beside crane bases. About 445 px off CL and 70 px long. | ±10.8, s 184.58 → 182.88. Cross the well to the other pair. No unsupported A–B staircase at the after end. |
| Aft well to poop · NARA B and C sides of No. 6 hatch. About 275 px off CL and 75 px long. | ±6.85, s 197.12 → 198.96. No separate iron ladder under the removable stairs is assumed from Olympic photographs. |
| Docking bridge · NARA B dashed platform near the two skylights and starboard UP, approximately u 1600–1700 and v 8240. Profile above stern near u 1630–1745 supports a raised platform. | X +4.35, s 220.90 → 218.88. Platform +2.42 m, estimated from the profile. Centreline marks are ambiguous. Access via the single visible inclined stair only. |

### Exterior limits

The three upper silhouettes now have different footprints. The A promenade narrows in steps aft, the Boat Deck terminates at the crew ladders, and the bridge projects into wings. The [period A sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planadeck.pdf) also shows the stepped run aft. It cannot settle Titanic's final screen arrangement. BOT A paragraph gives 192 ft (58.5216 m) for the forward screen. Windows and stanchion spacing are proxies. The boat layout represents 14 main boats, two outboard cutters and four folding boats, following BOT Boat paragraph and NARA. Crane bases, booms and docking-bridge fittings are volumes derived from plans and profile. Boom angles, mast rake, openings and exact clearances need fitted photographs or builder details.

The generator exports separate GLBs and a shared record of platforms, obstructions and stairs. The viewer keeps deck identity through overlapping floors. A flight is entered only at an end. The movement ramp smooths over discrete treads. The mesh tests cast down from 1.82 m above the expected surface along sample paths. They flag missing support within 0.31 m below that surface and obstructions rising more than 0.27 m above it. This is a sampled route check, not a full-body clearance guarantee. Decorative fittings, scale figures and rigging can still intersect a visitor.

Original work by Codex, subject to human review. No third-party images or plans are bundled.
