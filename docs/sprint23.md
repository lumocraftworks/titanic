# Sprint 23 · Second-class stairs and public rooms

Choose **Viewpoints** or press Cmd K or Ctrl K. Search for a room, deck, or one of the codes below. In whole-ship mode, the menu opens on Exterior. Searching includes both modes. Try “propellers” or “cafe parisien”. The [phone review](views/review23/picker-390.png) shows the menu at 390 pixels.

![Second-class routes and openings](plan-23.svg)

## Walk it

Start at P1 facing the lift. Go out to either side and turn aft through the corresponding smoking-room door. Return on the same side and use the port flight down to C. On C, the two doors either side of the bookcase lead through the library. Walk aft through the matching opening and approach the after stair. Take its starboard flight down, cross the half landing and return on port. Turn forward along the centre of the D Deck dining saloon to reach the lift stair again. For the serving route, start at P6, pass the doors and turn either way around the stair enclosure.

| Start | Seated | Standing |
|---|---|---|
| P1 · B Deck stair and electric lift | [View](views/review23/P1-seated.png) | [View](views/review23/P1-standing.png) |
| P2 · Smoking room | [View](views/review23/P2-seated.png) | [View](views/review23/P2-standing.png) |
| P3 · C Deck library | [View](views/review23/P3-seated.png) | [View](views/review23/P3-standing.png) |
| P4 · D Deck dining saloon | [View](views/review23/P4-seated.png) | [View](views/review23/P4-standing.png) |
| P5 · After stair | [View](views/review23/P5-seated.png) | [View](views/review23/P5-standing.png) |
| P6 · Service lobby | [View](views/review23/P6-seated.png) | [View](views/review23/P6-standing.png) |

## What the evidence supports

The [1912 British inquiry](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) anchors the separate Boat–F and B–G routes, the two stair approaches to the C promenade, the after well exits and the B smoking room behind the restaurant. The [1911 Shipbuilder study, figures 112–119](https://www.encyclopedia-titanica.org/passenger-accommodation.html) is comparative Olympic/Titanic evidence. It gives the centre lift, stair panelling, forward bookcase, long tables and revolving seats. It describes a shorter after stair than the later inquiry. The project retains the inquiry’s lower connection to G. The six lift stops and A bypass are reconstructed. The lift gates are fixed.

The comparative [B](https://titanicverein.ch/wp-content/uploads/2012/12/planbdeck.pdf), [C](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) and [D](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) plans are guides. The C plate suggests paired openings at the library ends. The former central points conflicted with the bookcase. No independent as-fitted survey fixes their coordinates. No verified Titanic photograph established all the window bays or exact seat positions.

| Control | Source and resulting fit |
|---|---|
| Stair axes | Existing landings retained at 161.50 and 183.18 m aft of the forecastle break. Both run at x ±1.85 m. No new survey of the turn positions, riser counts or landing widths. |
| B smoking room | 36 × 62 ft gives 10.9728 × 18.8976 m. Model clear width 18.898 m. Forward wall station retained at 164.60 m, after wall moved 0.2072 m forward. Side walls now at ±9.509 m. |
| C library | 40 × 58 ft gives 12.192 × 17.6784 m. Clear maximum 12.188 × 17.6792 m. Forward wall retained at 165.90 m. After wall moved 1.898 m aft. At 175.90 m the sides step in to clear both No. 4 stores hatch projections. This recess is inferred. |
| D saloon | Stations 154.69–176.03 m give 21.34 m between wall centres, close to the inquiry’s 70 ft (21.336 m). The 1911 account gives 71 ft. Inside faces reduce the clear span further. Exact lining thickness and longitudinal position remain open. |
| Saloon furniture | Sixteen transverse table groups reproduce the comparative total of 394 swivel seats using one linked mesh. This is a capacity study. Table distribution, individual end seats, columns, fittings and decorative profiles are estimates. |

The wall dimensions are model controls, not the precision of the historical measurements. Adjust [secondClass](../exterior/controls.json) and check [openings](spaces/access.csv) and [room reservations](spaces/spaces.csv) after rebuilding. All eleven new thresholds have inferred positions. The service lobby stops before the scullery and pantry. The rest of that route remains reserved. The D walking surface uses the existing second-class stair datum (−5.6388 m before sheer and camber), 0.3048 m above the general D atlas datum. Do not merge it into the first-class D floor without resolving the longitudinal transition. No textures added.

## Validation

The route suite followed 996 directed paths. The final mesh survey reported zero flags at 3,920 sampled camera stations. The 11 new doorways passed both directions at 1×, 3× and 6×. The checks cover both stair stacks to their current lower ends. A passing test verifies model clearance, not historical proof. Blender reopened both scenes. The atlas contains 624 envelopes and 1,328 access markers. The rebuilt GLBs passed validation.

Run node viewer/check-23.mjs for dimensions, starts, doors and seats. Run node viewer/check-routes.mjs --survey followed by node viewer/survey-18.mjs for clearance. Run node viewer/plan-23.mjs to refresh the diagram.

## Streaming check

The viewer now reuses static world-space vertex buffers. Run node viewer/probe-transitions.mjs with a running preview, adding --clone for the previous copy path. The probe samples the 65, 128 and 184 m boundaries in each direction with a repeat crossing. It deliberately jumps between stations and renders a small offscreen test in Chromium with SwiftShader. Costs are elapsed fetch, parse and preparation times in milliseconds. Draw times measure CPU submission only.

In one paired LAN run, median mesh preparation for the three large central regions fell from 32 to 7 ms in compact mode and from 29 to 6 ms in standard mode. The longest post-entry frame measured 34 and 35 ms respectively. Initial entries still reached 97 ms. This is a synthetic comparison. Physical phone performance and actual GPU completion times remain unmeasured.

See [community feedback](community-feedback.md) for the local inbox, HTTPS configuration and deployment limits.
