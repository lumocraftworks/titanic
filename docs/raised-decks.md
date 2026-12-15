# Exterior study 04 · raised decks and aft entrance

[Study 10](sprint10.md) updates the stewards’ stair station, officers’ roof access, covered C promenades and stern frame.

[Blender scene](../exterior/RaisedDecks.blend) · [Walkthrough](walkthrough.md) · [Original route register](routes.md) · [Hull study](form.md)

Start at **Whole ship → Amidships**. The two cutouts on the right and left aft corners of the lounge roof correspond to short sideways steps. Select **Viewpoints → Lounge roof · side steps** and push forward to climb. At **Compass platform · stair**, walk forward, then back down or turn around to descend. Select **Aft entrance · B to C** to go down the starboard flight, cross the landing to port, then turn toward the bow to descend to C. Side doors open into the covered promenades. Walk aft into the well and return to B by either outboard stair.

These routes are open for inspection. The model does not simulate class restrictions, locked doors or crew permissions. Only the portions of interior stairs relevant to the exterior are included. Earlier scenes remain separate.

## What controls the shape

Coordinates are metres, X to starboard and s aft from the forecastle break. Positive Z is up. Use [controls.json](../exterior/controls.json) with the [court exhibit, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) and [1912 accommodation report](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php). References to pixels use the full 13,249 × 11,481 exhibit scan, origin at top left. The bow points right and port is up. Each plan has its own centreline and horizontal displacement. Re-register locally at known breaks and stair landings. Values below are model inputs, not survey precision.

* **Crown.** The 1911 [Shipbuilder description of the hulls](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) specifies 3 inches of camber in its discussion of the 92 ft beams. The shared working curve lowers a point from the centreline by 0.0762 × (2X / 28.0416)² m. The parabola, constant curvature along the hull and extension to upper decks are inferences. The Blender builder removes the trial 0.22 m crown from the imported bow, so the earlier prototype remains independent. The viewer applies the same curve to floors, stairs and landings. The hull displacement calculation is unchanged.
* **Upper contour.** Compare Boat Deck near columns 6100–7550 with A near 6100–7500. The Reading and Writing Room projects on port, opposite the starboard setback. The first-class lounge has two faceted projections on each side. The roof bridges their recess. The new outlines, port reading bay, starboard gymnasium and deck-chair store replace symmetric blocks. Heights of glazing, roof-edge detail, skylights and stay anchors remain estimates.
* **Longitudinal alignment.** At about 40–42 px/m the aft edge of the lounge roof around u = 6260 fixes s ≈ 105.9. The compass around u = 6860 is about 15 m forward of that edge. The working station s = 90.9 is 71.1 m from the bridge face, consistent with the roughly 230 ft in [True Course, figure 6](https://www.encyclopedia-titanica.org/true-course.html). The aft roof uses the second-class entrance and stair enclosure as its local references. The after well uses the outer B break at s = 182.88 and poop at s = 198.96. The B break is near u = 3175 on B and u = 3205 on C. Do not apply the same scan column to both.

## Route decisions

| Evidence | Adopted geometry and uncertainty |
| --- | --- |
| Boat plan shows four UP groups around the lounge roof, two along the ship and two across it. The profile separates the raised surface from the boat promenade. | Port approach s 74.35–75.40, starboard 87.20–88.10. Side approaches at s 104.80, from absolute X 9.55 to 8.65. Approximate 0.61 m rise from the profile and short step groups. |
| Boat plan and profile show the standard compass between funnels 2 and 3 with an aft approach above the roof. The inquiry confirms the centreline platform. | Aft stair to the platform, s 93.60–91.78. Splayed supports and 3.048 m elevation above the roof estimated from the profile. Instrument, rails and step sizes provisional. |
| Paired A to Boat flights beside cloak rooms are separate from the short steps up onto the roof. The Boat plan shows a landing between the stair head and roof. | Retain X ±6.12. Move the runs to s 109.25–107.05 and preserve a 1.15 m landing. The earlier trial ended inside the clearance required by the roof. |
| Boat plan near u 5830 and A near u 5815, read with the inquiry's Boat and A passages. Service stair runs transversely between No. 3 funnel casing and reciprocating engine casing. | A port approach to Boat starboard, s 117.45, X −1.42 to +1.42. Direction inferred from UP and DOWN marks. The approach is simplified through an open doorway. The lower service stair to E is outside this exterior study. |
| Four short UP groups around the raised roof over the smoking room, approximately u 4160–5060. | Roof s 136.2–156.3, X ±8.45. Pairs at both ends, X ±4.85. Same trial rise as the lounge roof. |
| B and C plans show a second entrance aft of the smoke room and a stair around a small well. The report distinguishes it from the stair with the elevator leading up to Boat Deck. | The B house projects over the well. Descent starts to starboard at s 183.18 and turns at s 184.70. Port flight returns forward to C. This hand and the half-height landing are inferred. C side doors and the last bay of covered promenade allow a return by either outer stair. Continuation below C and the rest of the library promenade are omitted. |
| C plan at the tapered deck stores shows No. 5 against the house, No. 6 by the poop, a winch between them and crane circles on both sides. The mast centre appears forward of the aft stair well on A, B and C. | Moved No. 5 to s 187.47–190.93, No. 6 to 196.10–198.92, cranes to X ±7.86 at s 184.97 and mast foot to s 179.96. Volumes and tapered sides are approximate. |
| The forward second-class stair on Boat, A and B has wider paired runs either side of the lift. | Use 1.64 m working width based on about 70 px between boundaries. The turn at A remains enclosed with no promenade exit. |

## Limits and verification

[Roof generator](../exterior/roofs.py) · [Aft entrance](../exterior/afterwell.py) · [Deck cuts](../exterior/decks.py) · [Walking surfaces](../viewer/walk.js)

The routes file uses a final optional x flag for transverse flights. On these, the fixed coordinate is s and the endpoints are X. The same data control treads, apertures, movement and test paths. Short steps and openings are still simplified. Collision uses conservative rectangles at some faceted walls. Movement follows smooth ramps between treads.

After rebuilding, run `node viewer/check-form.mjs`, `node viewer/check-routes.mjs`, `node viewer/test-raised.mjs` and `node viewer/test-touch.mjs`. Both browser scripts accept the LAN URL. The route check samples exported triangles along the walks in both directions, including the return loops. The samples test floor support and headroom at the visitor centre. They cannot establish historical accuracy or guarantee body clearance at every point.

The strongest next evidence would be dimensioned, revision-dated yard sections through the lounge and smoking room, the compass support drawing, the two after entrance landings and fitted views of the stewards’ access. Sister-ship arrangements alone cannot resolve those details. The public exhibit is schematic and may precede final alterations. No scans are bundled. Geometry and scripts generated by Codex for review.
