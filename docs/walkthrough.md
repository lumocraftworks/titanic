# Walk the exterior

Use the same-network server for on-demand downloading. The generated `dist/form/Exterior.html` also works directly in a WebGL 2 browser. The offline file contains all 16 assets, so it saves graphics memory by loading nearby meshes but cannot reduce the initial download.

| Control | Action |
| --- | --- |
| Sun button or Shift + F | Adjust [inspection lighting](inspection.md) or toggle it with the shortcut |
| Comment or Enter | Describe a concern and save the current view on the Mac mini. [Review and replay instructions](sprint17.md) |
| Shift + Z, X, C | Service stair from E, D landing, A descent (`?start=S1` to `?start=S3`) |
| Shift + V, B | Starboard and port wing cabins (`?start=S4`, `?start=S5`) |
| Shift + N, M | Wheelhouse and chart table (`?start=S6`, `?start=S7`) |
| Shift + A, S | Port and starboard verandah entrances (`?start=S8`, `?start=S9`) |
| Shift + left or right bracket | Working passage at the Grand door or the after landing (`?start=E1`, `?start=E2`) |
| Shift + comma or period | Dining stair top or forward dining room (`?start=E3`, `?start=E4`) |
| Shift + semicolon or apostrophe | After dining room or the E cross passage (`?start=E5`, `?start=E6`) |
| Shift + 3 to 6 | Forward A and Boat Deck, after A, forward E (`?start=G1` to `?start=G4`) |
| Shift + 0 | D Deck candelabrum and divided stair (`?start=G8`) |
| Shift + 7 to 9 | E working passage, C library descent, F forward stair (`?start=G5` to `?start=G7`) |
| Shift + 1, Shift + 2 | B Deck boarding entrances on port and starboard (`?start=B1`, `?start=B2`) |
| Semicolon | Forward D promenade, looking aft toward E stairs (`?start=%3B`) |
| Apostrophe | D below the poop, looking aft down to E (`?start=%27`) |
| Backquote | Starboard D, looking forward down to E (`?start=~`) |
| [ | Forward well, facing the doorway to D Deck (`?start=%5B`) |
| ] | Inside the poop, facing the descent to D Deck (`?start=%5D`) |
| , | After well, approaching the starboard entrance (`?start=,`) |
| . | Library stair, C Deck to B Deck (`?start=.`) |
| =, E | Officers’ roof ladder, climb up or down (`?start=%3D`) |
| / | Second-class covered promenade, C Deck (`?start=%2F`) |
| Q | Wheelhouse behind the main wheel (`?start=q`) |
| − (minus) | Port A Deck looking aft (`?start=-`) |
| Click, Esc | Capture or release the mouse. Drag and arrow keys also work. |
| WASD, Space | Walk, sit or stand. Walking automatically stands you up. |
| 1, 2 | Seated at the bow, looking aft or out to sea |
| 3, 4, 5 | Starboard stair top, forward well, port stair foot |
| 6, 7, M | Boat Deck, A Deck promenade, midship stair foot |
| 8, 9 | Aft well and stern |
| B, M | Forward crew stairs from B and midship stairs from A |
| L, E | Visit the starboard aft ladder, then climb up or down |
| N, V, G | Second-class entrance, aft B stairs and docking bridge approach |
| U, X, Y | Port and side steps to the lounge roof, aft steps to the smoking room roof |
| C, J | Compass platform approach and stewards’ stair on A |
| K, I | Aft entrance from B and C respectively |
| Z, O, T | Forward cargo crane, after cargo cranes and third funnel |
| 0 | Whole ship. Swipe the row of views on touch devices. Choose PortBow, Rudder, Gates, ShelterC, Couplings, Chains, Treads, Ladder, Joint or Roof for [study 10](sprint10.md). Choose Departure, Screws, Recess, Controller, Oars, Aerial, Shrouds, Bands, Bearings, Wheelhouse or Chairs for [study 09](sprint09.md). Choose Wings, Shelter, Passage, Sashes, Plating, Rivets, Gangways, Coal, BowName or Liverpool for [study 08](skin.md). Choose Anchor, Mooring, Reading, Galley, Engine, Lookout, Helm or Poop for [study 07](foredeck.md). Choose Boats, Davits, Vents, Forecastle or Funnels for [deck equipment](outfit.md). Choose Cranes, Pipes or Cover for [fixture inspection](fittings.md). Select Profile, Bow, Stern, Bridge, Amidships, Aft or Well. Dry dock hides the sea. Drag to orbit and scroll to zoom. |
| P, F, H, R | Performance, scale figures, hide controls, return to bow |

On touch devices use **Viewpoints** for the officers’ roof ladder, C Deck covered promenade, wheelhouse and port promenade. To approach the bridge from 6, turn toward the bow and walk to the gap behind the wing bulwark. Turn inboard, then forward around the end of the barrier. See the [route map](views/routes12.svg).

## Touch controls

On a phone or tablet, drag the lower-left thumbstick to walk. Push farther to move faster and release to stop. Tap **Speed** beside the sit/stand button to cycle through 1×, 3× and 6×. Hold Shift on a keyboard for a temporary 6× boost. Stairs are capped at twice their normal pace. Swipe elsewhere to look around, even while walking. Tap **Viewpoints** and choose **Starboard stairs** to try walking straight down to the forward well. At a vertical ladder tap **Climb**. In **Whole ship**, drag to orbit and pinch to zoom. Tap **Back aboard** to return to the bow.

Run `node viewer/test-touch.mjs` for Chromium touch emulation or append the LAN URL to test the served build.

## Rounded stairs and open promenade

Choose **Forward Grand · A Deck** or **Forward Grand · D Deck lamps**. Keep to either side of the centre newel as you climb, then turn outboard to the next deck. Compare the [two stair profiles](views/grand14.svg). In **Whole ship** choose **Browne** for the revised paired cables. Open `?view=browne&wires=1` for the upper wire alone. The [comparison slider](views/promenade14.html) works locally with the neighbouring PNGs.

## Private promenades and D to E

Choose **Viewpoints** and either **B Deck** boarding entrance. Go through the open partition, staying between the chairs. The doors through the ship’s side remain closed. For the photo comparisons choose **Whole ship**, then **Gallery** or **Browne**. Other inspection views include **Steam**, **Cowls**, **Winch** and **Drains**.

On **D promenade · aft to E**, walk straight past both hold trunks and down to E Deck. **D Deck · forward to E** and **D Deck · under poop to E** start under the upper flights. Continue around the stair to descend where available. See [the lower continuations](sprint13.md), [all 98 connections](views/routes13.svg), [the illustrated walks](sprint12.md) and [separate D and E panels](views/routes12.svg).

## Well decks and library stair

Choose **Viewpoints** then **Forward well · down to D** or **Under poop · down to D** and walk straight ahead. Go around the stair to continue across D Deck. From **Library stair · C to B**, go up, turn left across the landing and left again for the second flight. For cargo gear, use **Whole ship** and choose **Hatch1**, **Bunker**, **Stores** or **Hatch6**. The [illustrated walks](sprint11.md) and [map](views/routes12.svg) cover both ends.

## New upper and aft routes

Select **Viewpoints** on touch devices or append `?start=c` to the URL to face the compass stair. Substitute any viewpoint shortcut for c. For an overhead inspection use `?view=amidships`, `?view=aft` or `?view=well`. See [the new routes](raised-decks.md) for the after entrance loop and plan references.

## Suggested walk

For a guided walk, open **Viewpoints** and choose **Bow**, **Stern · stairs** or **Stern · crew ladder**. See [promenade approaches, transfers and limits](sprint38.md).

Start with 0 for orientation and 1 to sit down. Stand and pass to port of the hanging hook. Walk aft between the windlasses, then turn outboard before the hatch. Follow the sloping breakwater out toward the rail. Round its outer end and turn back in toward the stair opening. Press 3 for a direct start at the stair top. Hold W to reach the well.

From the forward well look aft and find the **single stair on port**, to your right. Press 4 to line up with it and walk up to B. Turn outboard along the front of the house and then aft around the corner. Both side passages have two flights with an A Deck landing between them. Press B to start at the port flight. On the landing, turn outboard through the doorway to enter A Deck or continue straight to the Boat Deck.

On A Deck, M faces one of the inclined stairs just aft of midships. The pair at the far aft end are vertical ladders. L places you at one of them. Press E to climb. The crew stair enclosure and ladders are open for inspection. This does not represent unrestricted passenger access.

To reach the stern, follow the outboard promenade past the lounge roof, then pass inboard of the after boats and enter the second-class house from either side. Press N for the top flight. Walk forward down the port flight, cross behind the lift, and descend aft on the starboard flight. At A height turn around the lift and repeat. **There is no exit to the A promenade from this staircase.** At B Deck exit sideways. Take the outer promenade aft past the smoke room. V faces the stair down to the well. Step inboard between the crane and hatch, then take the stairs up to the poop. Press 8 for this approach. G faces the starboard stair up to the docking bridge.

See [the route register](routes.md) for evidence and limitations. The second-class stair by the lift connects C, B and Boat Deck. Eye height is 1.15 m seated or 1.65 m standing. Walking speed defaults to 6×. Choose 1× for 1.4 m/s. A smoothed ramp follows each flight. Press H to hide the display.

## Rebuild on the Mini

Use Blender 4.5 LTS and Node 25 with npm. The [blockout](../blockout/README.md) stays independent. If its settings change, rebuild it first. Run from the repository root. Save manual edits separately because the Blender command overwrites the generated exterior.

```sh
npm ci
/Applications/Blender.app/Contents/MacOS/Blender -b blockout/forecastle.blend --python-exit-code 1 -P exterior/build.py
npm run build
npm start
```

Open http://127.0.0.1:4176/ locally. For a trusted LAN pass the Mini's private interface address to `npm start -- <address>`. Anyone who can reach that address can load the viewer and GLBs until the server stops. Only the HTML builds and GLBs named in the current build manifest are served. No archival scans are included. The previous bow-only build remains a separate local artifact.

Run `npx playwright install chromium` once. Run `npm test` offline and `npm test -- http://127.0.0.1:4176/` for the local server. Use the appropriate interface address for LAN testing. The movement tests walk the Boat Deck route on both sides and branch onto A Deck to check the amidships connections. Browser tests walk the starboard flight, check viewpoints and controls, verify the overview releases detail groups and check network requests on return. They do not constitute a real-time end-to-end walk on the Air.

## How the browser loads geometry

The viewer always keeps the shell, including the deck surfaces, deckhouses, simplified lifeboats, masts and funnels. Small procedural objects at the bow and scale figures are also resident. Collision stays active independently. Detail batches merge by material **inside each section**. [Section ranges](../viewer/sections.js) use metres aft of the forecastle break. [Streaming code](../viewer/stream.js) prioritises the current interval and its neighbours within 28 m. It retains them 8 m farther to reduce cycling, with up to three ordinary regional groups plus optional fitting and funnel assets and two concurrent loads. At a missing boundary the visitor waits within 2 m until the section loads. Fetches are cancelled on long jumps and temporary failures retry after three seconds. Released groups dispose of their geometry and materials. Orbit, Profile and Departure use just the common model and procedural objects. Close inspection views load nearby sections.

The renderer samples frame times each second. Three consecutive intervals over 32 ms lower the pixel ratio by 0.2, down to 0.75. Eight intervals under 19 ms restore 0.1 up to the initial cap of 1.65 or device pixel ratio. Below 1.0 the prefetch distance shrinks to 17 m. Press P for frame time, pixel ratio, draw counts, submitted triangles, geometry and texture counts, processed GLB bytes and evictions. These are renderer counters, not VRAM measurements. The prototype has no image textures, shared texture cache or texture-resolution streaming.

### Study 16 walks

[Three guided walks and nine pairs of eye-level views](sprint16.md) · [106 mapped connections](views/routes16.svg) · [Photo comparisons](views/review16/index.html)

Choose **Working passage · crew ascent** in Viewpoints to start on E Deck. Climb from port toward starboard. Take the aft return around each flight to get back to port and climb again. Descend from the starboard side. On the after promenade, enter either café from aft. To compare photographs in the viewer, select **Whole ship** and choose Gym, Browne, AftCourt, Spedden, WingCab, Gallery, BowWell, Wake, Counter, Departure, PortBow or Cobh. Direct links such as `?view=Gym` accept either case.

### Study 15 test record

[Six viewpoints and construction notes](sprint15.md) · [Walk map](views/routes15.svg)

Run `node viewer/check-15.mjs` after building. The route suite checks 59,388 floor and headroom positions. The touch-emulated browser descended to the after dining room and entered the forward Grand from the working passage. Use **Viewpoints** on touch devices to repeat the walks.

### Study 14 test record

[Study 14](sprint14.md) records the promenade and stair checks. Run `node viewer/check-14.mjs` after the build. Desktop Chromium and touch emulation passed, including both lamp approaches in the touch run.

### Study 13 test record

See [the photo comparison, seated and standing views and route tests](sprint13.md). Run `node viewer/check-13.mjs` after the build to verify the trim, stair clearances and approaches.

### Study 12 test record

Blender 4.5.17 LTS saved and reopened Outfit.blend. All 16 GLBs passed validation without errors or warnings. The shell has 223,670 triangles in 10,258,436 bytes. The complete set has 1,305,042 triangles in 59,197,624 bytes. Walks passed 38,686 floor and headroom samples and 309,488 body probes. The [additional checks](../viewer/check-12.mjs) compare 60 D and E elevations with the exported mesh.

Desktop and touch-emulated Chromium 160 passed over the LAN using SwiftShader. Both E ends were reached on desktop. Touch reached the after E landing and the starboard private promenade. The desktop test verified shell-only overview, loading, eviction and subsequent detail requests. Physical phone performance remains untested.

### Study 11 test record

Blender 4.5.17 LTS saved and reopened Outfit.blend. All 16 GLBs passed validation without errors or warnings. The shell has 216,584 triangles in 9,879,416 bytes. The complete set has 1,137,480 triangles in 50,787,716 bytes. Route tests passed 34,624 floor and headroom samples and 276,992 body probes. Run `node viewer/check-11.mjs` for the landing and hatch checks.

### Study 10 test record

Blender 4.5.17 LTS saved and reopened Outfit.blend. All 16 GLBs passed glTF validation with zero errors or warnings. The shell is 9,614,152 bytes and 211,660 triangles. The complete set is 48,446,892 bytes and 1,092,220 triangles. Small joint covers, stay pins and coupling details load with nearby fine geometry. Overview cameras PortBow and Departure use the shell alone.

Both directions of continuous bow-to-stern walks passed along with 31,089 floor and headroom samples and 248,712 body probes. Minimum measured cover clearance on the transverse stair was 2.09 m. See [study 10](sprint10.md) for sightline and clearance tests. Desktop and touch-emulated Chromium 160 passed over the LAN, including climbing onto the officers’ roof and returning. Software rendering does not predict physical phone performance.

### Study 09 test record

Blender 4.5.17 LTS saved and reopened Outfit.blend. All 16 GLBs passed Khronos validation with zero errors or warnings. The shell is 9,348,824 bytes and 206,586 triangles. The full set is 44,970,296 bytes and 1,022,314 triangles. Chair frames travel with the deck so obstacles remain visible while smaller parts download.

The [route checks](../viewer/check-routes.mjs) passed 10,598 floor and headroom samples, including both wheelhouse entrances and the promenade routes around the chairs. Run `node viewer/check-09.mjs` after export to check the new assemblies. LAN tests use Chromium with software rendering and emulated touch. They do not establish physical device performance or historical passenger access.

### Study 07 test record

Blender 4.5.17 saved and reopened Outfit.blend. Seven sections passed glTF validation. The route test sampled 9,202 positions, including the port offset under the anchor jib, both breakwater approaches, the port roof fan bypass and a crossing of the docking bridge. The LAN browser checks exercised the new inspection views and the seated and standing cameras at 1 and 9. Chromium touch emulation covered the landscape inspection strip, selecting Helm, pinching, returning to the deck and changing speed. The physical phone and tablet have not been tested. Run `node viewer/check-outfit.mjs` for equipment checks after export.

### Study 06 test record

Blender 4.5.17 saved and reopened Outfit.blend. Seven exports passed glTF validation. Run `node viewer/check-outfit.mjs` to check exported boat dimensions, davit and funnel counts and anchor collisions. Both sides and the added bow passage passed 8,595 sampled route checks. The LAN viewer passed streamed close views, seated and standing checks at 1 and 6, and Chromium touch emulation. See [deck equipment](outfit.md) for outstanding assumptions.

### Study 04 test record

Blender 4.5.17 saved and reopened RaisedDecks.blend. All seven GLBs passed validation. The route checks covered 28 generated flights in both directions, the two original forecastle flights and ladder endpoints. There were 7,851 floor and headroom probes. The browser reached all seven new destinations and passed the touch walking and ladder tests in Chromium emulation.

### Study 03 test record

See [hull evidence and checks](form.md). Blender saved and reopened Form.blend, seven GLBs passed validation, and the browser inspection tests passed offline and over LAN. Both route directions and 5,719 headroom and floor checks passed. Port 4176 serves this build.

### Study 02 test record

Blender 4.5.17 on the M4 Pro Mini saved and reopened Routes.blend. All seven GLBs passed Khronos validation with zero warnings and errors. The test walked both sides via shared movement code, exercised both directions of each generated stair and cast 5,719 sample rays against the exported meshes. Additional checks cover the original bow stairs and blocked routes. A LAN browser run on Chromium 160 with SwiftShader reached both ends, the midship stairs, ladder, aft well, docking bridge and first second-class turn. The entire return staircase was checked with scripted movement and mesh probes. The tests measure model consistency, not historical certainty or hardware performance on the Air.

Codex generated the viewer, source scripts, test code and trial geometry. No textures or lighting were developed in this revision.

## Riding a lift

Search Viewpoints for **Forward lifts** or **Second-class lift**. Approach a gate and press **E** or tap **Call lift**. Choose **Board lift**, then tap the destination or press its displayed number. Use **E** while closing to reopen, or after arrival to leave. Jumping to another viewpoint ends the ride. Use 1× for the [documented speed](sprint218.md). The second-class car passes A without a stop.

Search for **Projecting bay** to look across the promenade, or **C-9 washstand** to inspect a reflection. The viewer draws nearby mirrors selectively. The [window study](sprint219.md) identifies unconfirmed openings that remain backed.
