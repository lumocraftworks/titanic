# RMS Titanic

This open-source project recreates RMS Titanic at full scale as she entered service in April 1912. Walk the ship in a browser, sit down to see what a passenger could see, or follow a steward’s route from the kitchen to the dining room.

**[Lumo Craftworks LLC](https://lumocraftworks.com/) created this digital reconstruction of RMS Titanic and offers it as a gift to humanity.** We hope that walking these decks brings you closer to the passengers and crew who sailed aboard Titanic. We invite you to [study the evidence](docs/sources.md), question our choices and [help us improve the reconstruction](#help-reconstruct-the-ship).

We thank everyone who contributes research, models and corrections to the project.

The [public explorer](https://rmstitanic.app/explore/) runs in a WebGL 2 browser.

| [Port bow](docs/form.md) | [Café Parisien · B Deck](docs/sprint22.md) | [Second-class library · C Deck](docs/sprint23.md) |
| --- | --- | --- |
| ![The hull and superstructure viewed from the port bow](docs/views/review16/PortBow.png) | ![Standing beside the café windows](docs/views/review22/R8-standing.png) | ![Standing in the second-class library](docs/views/review23/P3-standing.png) |

**The ship is a work in progress.** You can explore the exterior from bow to stern, both Grand Staircases, the second-class stairs and selected passenger and crew spaces. Our goal is to account for every space and how people reached it. We’re concentrating on dimensions, sightlines and connections between decks before textures and finished lighting.

[What’s New](https://rmstitanic.app/whats-new/) · [Run the viewer](#run-the-viewer) · [Help reconstruct the ship](#help-reconstruct-the-ship) · [Browse the evidence](docs/sources.md)

## Take a first walk

Choose **Viewpoints → Bow** or **Stern** for a [guided walk from the promenades](docs/sprint38.md). The menu shows whether you can start where you stand. Pause to look around, walk manually to take control or choose **Walk back** on arrival. The crew ladder route crosses restricted areas for inspection.

Open **Viewpoints** or press **⌘K / Ctrl+K**. Search by room, deck or code. The links below include plans and review images you can explore without installing anything.

| Start | Walk |
| --- | --- |
| **GSTORES** · [G Deck provisions](docs/sprint39.md) | Follow the port return to **FLOUR** or cross to starboard for **ELECTRIC**. The port stair leads up to E via F. |
| **ENTRY35** · [Boat Deck entrances](docs/sprint35.md) | Face the pair and tap **Open**. Cross the forward Grand to the opposite promenade. |
| **AFTERD** · [Aft stair hall](docs/sprint35.md#after-third-class-entrance-and-lower-landings) | Try both compartment doors. Turn aft to find the stairs to C and E. |
| **G1** · [Forward Grand Staircase](docs/sprint34.md) | Inspect **CLOCK**, **DOME** and **GATES**. Walk around the stationary lifts to reach the stairs. |
| **WELL3** · [After C Deck](docs/sprint34.md#after-c-deck-returns) | Pass beside the stairs to **GENERAL** and **PIANO** on starboard or **SMOKE3** on port. |
| **POOL** · [Swimming bath and Turkish suite](docs/sprint33.md) | Walk past the changing stalls, then turn aft through **BATHS** to **STEAM**. Try **FOUNTAIN** for the dressing table and screen. |
| **RACKETS** · [Squash court](docs/sprint33.md#squash-court) | Descend from D Deck to the **GALLERY**, then take the cross stair down to **COURT**. |
| **CAPT** · [Officers’ house](docs/sprint32.md) | Walk from the captain’s sitting room to the wireless passage. Try **RADIO**, **SILENT** and **BUNKS** for the three Marconi rooms. |
| **C39** · [Starboard cabins and gymnasium](docs/sprint31.md) | Follow the branch to C-37, then try **FIT** for the gymnasium and **CYCLE** for the paired machines. |
| **B51** · [Parlour suites and triple cabins](docs/sprint30.md) | Enter the private promenade through the sitting room. Try **B54** for the port bedroom or **C32** for a three-berth room. |
| **BAFT** · [After cabins and service rooms](docs/sprint43.md) | Turn outboard to B-93 and follow the passage to B-97. Search **WR58** for a walk-in wardrobe, **BSCULL** for the scullery or **BVESTP** for the second-class entrance. |
| **BPORT** · [Between the Grand Staircases](docs/sprint42.md) | Open the baize door with **E** or **Open**. Walk straight aft, then open the second door. Try **BSTBD** for the reverse walk, **BMID** for the crossing and **B58** for a twin cabin. |
| **BGRAND** · [Forward B Deck to the Grand Staircase](docs/sprint41.md) | Open the baize door and walk aft past the lifts. Turn inboard at the side flight for C or continue to the centre stair for A. Try **BHALL** for the reverse walk and **B22** for a three-berth cabin. |
| **BENTRY** · [Forward B Deck](docs/sprint40.md) | Open the port entrance and walk aft to **BCROSS**. Turn outboard for **B16**. Try **B17** on starboard. |
| **DOOR** · [Working doors and furniture](docs/sprint29.md) | Face C-69 and press **E** or tap **Open**. Step through and look back to close it. **Whole ship** can operate all registered doors at once. |
| **WINDLASS** · [C Deck machinery](docs/sprint46.md) | Walk forward between the shafts to **FOREPEAK**. At the other end, try **STEERING** behind the third-class general room and **WARP** by the after capstans. |
| **CREWPORT** · [Under the forecastle](docs/sprint45.md) | From the forward well follow the port passage to **COOK** and **SEAMEN**, or try **CREWSTBD** for **FIREMESS**. The inboard stairs lead down to **WATCH** on D Deck. |
| **CPORT** · [C Deck between the Grands](docs/sprint44.md) | Follow the port passage aft or start at **CSTBD** to return. Continue past **CAFT** for the doctors’ quarters. Search for **inner bathroom**, **barber shop** or **maids and valets saloon**. |
| **C69** · [C Deck accommodation](docs/sprint28.md) | Search for a number such as **C-69** or **C56**. The [room register](docs/spaces/cabins28.csv) distinguishes regular places from optional upper berths. |
| **W27** · [C-76 window](docs/sprint27.md) | Look through a port sidelight at standing and seated height. Compare the [shipwide glazing audit](docs/spaces/windows28.csv). |
| **C74** · [Port cabins](docs/sprint26.md) | Walk from the C Deck alley through the bedroom and bath passage to **C76**. Continue through C-78 and C-80. |
| **ENG** · [Machinery spaces](docs/sprint26.md#machinery-spaces) | Follow the central passage aft to the turbine. **EST** faces the gallery stair. This inspection area is separate from the passenger routes. |
| **D1** · [Reception and dining saloon](docs/sprint25.md) | Inspect the Steinway at the stair foot. At **D2** walk straight ahead to enter the saloon. Use **D4** to see the aft casing. |
| **PLATES** · [First-class pantry](docs/sprint47.md#first-class-pantry) | From the outer serving aisles visit **WINE** and **SALADS** on port, or **SALOONBAR** and **GLASS** on starboard. |
| **WATCHPORT** · [D Deck watches](docs/sprint47.md) | Try **WATCHSTBD** for the other side. Turn outboard at the aft end for **WASHPORT** or **WASHSTBD**. |
| **BOILER6** · [Machinery walk](docs/sprint48.md#watch-landing-to-generating-room) | Follow the starboard openings aft to **ENG**, **TUR** and **DYNAMO**. Use E or Open at each plate. |
| **WATCH** · [Crew spirals](docs/sprint37.md) | Face aft and walk into the outer half of a stair to descend. Cross the landing to the inner half to climb back. Try **PIPE** for the tunnel and **STOKE** for the double doors. |
| **SHOPSTAIR** · [Engineering stores](docs/sprint49.md) | Descend to the starboard workshop. Try **OILSTAIR** for the port stores. Both stair positions are inferred. |
| **CIRCULATOR** · [Pumps and tanks](docs/sprint49.md#engineering-auxiliaries) | Inspect the turbine-room drive and **AIRPUMP**, then try **FEEDPUMP** and **ASH**. |
| **ENGINELOOK** · [Machinery and crew spaces](docs/sprint50.md) | Look down from E Deck, then inspect **AUXCOND**, **HEATERS**, **EVAP** and **COOLERS** in the engine rooms. |
| **ENGINEEXIT** · [Engine ladder and tunnels](docs/sprint51.md) | Press **E** or tap **Climb** for the inferred E Deck connection. Try **HALL** for refrigeration, or walk aft from **DYNAMO** through N and O to **TAIL**. |
| **COAL** · [Boiler rooms](docs/sprint51.md#coal-passages-and-boiler-ladders) | Open a side door to inspect the coal pocket. **LADDER6P** starts at a trial ladder to a G Deck landing. Walk toward the opening to descend. |
| **BAGS** · [Baggage and berths](docs/sprint49.md#closing-the-remaining-separate-f-and-g-walks) | Walk aft to the mail stair. From **FPERM**, cross to port ahead of the fans. |
| **ENGPORT** · [Engineering accommodation](docs/sprint37.md) | Descend to the F Deck officers’ alley. Try **ENGSTBD** for the transverse stair on the other side. |
| **HOLD3** · [Cargo inspections](docs/sprint37.md) | Use **HOLD1**, **HOLD2**, **HOLD3**, **HOLD4P**, **HOLD4S**, **HOLD5** or **HOLD6** to inspect individual spaces. Access ladders remain unresolved. |
| **MAIL** · [Lower decks](docs/sprint36.md) | Descend to the post office. Try **FROOMS** for second-class cabins or **GSTORES** for the cold stores. **STORES** starts at their E Deck approach. |
| **K3** · [Shared galley](docs/sprint24.md) | Follow the D Deck pantry passages between the dining saloons. Try **K8** to climb the reconstructed spiral to the B Deck restaurant pantry or **K9** to descend. |
| **P3** · [Second-class library](docs/sprint23.md) | Walk aft to the after staircase. Descend on the starboard side, turn at the half landing and continue down on port. Walk forward through the D Deck dining saloon to the other staircase. |
| **R6** · [B Deck reception](docs/sprint22.md) | Enter the À la Carte Restaurant, turn to starboard at the sliding screen, then follow the windows back to reception. Try **R11** to approach the restaurant through the pantry instead. |
| **R2** · [D Deck reception](docs/sprint19.md) | Climb the forward Grand Staircase and explore the [A Deck public rooms](docs/sprint20.md). Look for the [projecting windows](docs/sprint21.md) at **A14**. |
| **0** · [Whole ship](docs/form.md) | Drag to orbit, right-drag to pan, scroll to zoom at the pointer and press **0** to recenter. Right-click the ship and choose **Copy location** to share a link to the current camera view and selected point. Choose **Copy coordinates** for [model coordinates](docs/form.md) in metres. Inspect the profile and underwater hull, then search for an exterior detail such as the propellers. |

While aboard, right-click or open **Viewpoints** and choose **Copy location**. The link restores your position, viewing direction and standing or seated posture. Finish a ladder climb or lift ride before copying.

Use **WASD** to walk and drag to look around, or use the touch controls. **Space** switches between sitting and standing. **Speed** starts at 6×. Try 1× for close inspection. Walk toward the top of a ladder to descend and use **E** or **Climb** to go up. The sun button or **Shift+F** toggles [inspection lighting](docs/inspection.md).

### What’s mapped and what’s walkable?

Choose **Viewpoints → My position & walking routes** while aboard and search for the swimming pool, gymnasium or a cargo hold. The [space register](docs/spaces/spaces.csv) reserves **959 volumes** and the [access register](docs/spaces/access.csv) places **1,885 markers** across 1,541 links as of [Sprint 69](docs/sprint69.md). Some volumes group cabins or represent shafts. A single room can span several volumes. A marker can represent a proposed doorway in an area you can’t walk through yet. See [how to read the plans](docs/sprint18.md).

Your blue arrow marks where you opened the plan and which way you were looking. Choose a destination and **Find a route here**. To start elsewhere, select a room and **Start at selected space**. Follow the deck buttons in order. The route is a guide to sampled areas. It assumes doors can open and may include restricted crew passages.

Search for **R36-001** to inspect one of the [311 inferred lower-deck outlines](docs/spaces/rooms36.csv) within those volumes. Select **Highlight gaps** to see areas with missing or separate walking routes, excluding the recessed pool and separately tested bath stair. Search for **No walking area** or **Standing point only** to narrow the [audit](docs/spaces/access35.csv). **Route sampled** means a test passed inside the plan rectangle. Some rectangles contain multiple spaces. See the [coverage register](docs/spaces/coverage34.csv).

The [door audit](docs/spaces/doors32.csv) tracks 1,357 assembly records, including cupboards and hull closures. See [how to interpret the results](docs/sprint32.md#door-audit) before using these counts to assess room coverage.

The [reconstruction plan](docs/reconstruction-plan.md) links the deck summaries, access queue, current evidence and next checks.

Choose **Viewpoints → Shipwide review** to filter [six checks](docs/sprint69.md) by stage and deck. The [progress register](docs/spaces/progress69.csv) reports atlas spaces separately from fitted rooms. [Access checks](docs/spaces/exceptions69.csv) lists unsampled markers and the next question for each.

The [accuracy register](docs/spaces/accuracy.csv) separates reviewed elements, closed doors, lifts and proposed connections. The [research guide](docs/spaces/evidence.md) shows how to identify individual cabins, closets and machinery using plans and inquiry records.

## Help reconstruct the ship

**You can contribute without using Blender.** A source that settles the position of one doorway or a report of a blocked stair can change how an entire route fits together.

- **Research a detail.** Can you place the doors on either side of the [second-class library bookcase](docs/plan-23.svg)? The current positions are inferred. Share the ship, date, archive reference, page or figure and the feature you used to align it. Link to scans when redistribution rights are uncertain.
- **Test a walk.** Try the same doorway in both directions. In a [GitHub issue](https://github.com/lumocraftworks/titanic/issues), include the start code, direction, device, speed and what you expected to happen. In the local viewer, **Comment** or **K** opens a note. Enter saves the viewpoint locally and copies it for sharing. Revisit or export observations from **Notebook**. Attach a PDF or image as evidence. Copy all notes or clear them from this browser. [How feedback is stored and shared](docs/community-feedback.md).
- **Model a connection.** Can you establish whether the [restaurant spiral](docs/sprint24.md#restaurant-spiral) had a C Deck entrance? Compare the plans with the adjacent spaces, document uncertain measurements and keep them adjustable in the [model controls](exterior/controls.json). Include the editable source, seated and standing views and a walk through the changed opening.
- **Improve the viewer.** Test [section loading](viewer/sections.js) on a phone. Record the device, browser, route and whether a pause happens on the first crossing or every time. The [transition study](docs/sprint23.md#streaming-check) gives a baseline.

### How we judge historical accuracy

Start with the [source register](docs/sources.md). Distinguish evidence for Titanic as fitted from design drawings, later revisions and comparisons with Olympic or Britannic. Explain which dimensions come from a source, which you inferred and what evidence could change the model.

For example, the [second-class dining saloon study](docs/sprint23.md#what-the-evidence-supports) compares a 70-foot inquiry measurement with a 71-foot published account. The model uses approximately 70 feet between wall centres. The clear distance depends on the lining thickness, which remains uncertain. Walking the room successfully verifies clearance. It can’t resolve that historical question.

**Include evidence with each commit.** Include an `Evidence:` explanation and a direct public `Source:` URL in every commit body, separate documented facts from comparisons and estimates, and describe how you checked the change. See the [example commit](CONTRIBUTING.md#evidence-belongs-with-each-commit) and [asset standards](docs/asset-standards.md).

For exterior work, see the studies of the [hull](docs/form.md), [shell openings](docs/skin.md), [boats and davits](docs/outfit.md), [cargo gear and pipework](docs/fittings.md), [promenades](docs/sprint17.md) and [crew access](docs/sprint16.md).

## Run the viewer

Use Blender 4.5 LTS, a recent Node.js with npm (tested on 25.9.0) and a WebGL 2 browser. Run these commands from the repository root. On macOS, substitute `/Applications/Blender.app/Contents/MacOS/Blender` for `blender` if it isn’t on your PATH.

**Before rebuilding**, save any manual changes to `exterior/Outfit.blend` elsewhere. The Blender script regenerates that tracked scene and exports the geometry and route data needed by the viewer.

```sh
npm ci
blender -b blockout/forecastle.blend --python-exit-code 1 -P exterior/build.py
npm run build
npm start
```

Open [the bow](http://127.0.0.1:4176/) or [the library](http://127.0.0.1:4176/?start=P3). The Three.js viewer loads nearby sections as you move. The build also produces a standalone ship viewer at `dist/form/Exterior.html` and a separate deck atlas at `dist/form/Plan.html`.

After changing [geometry](exterior/build.py), repeat the Blender export and viewer build. For [viewer](viewer/) edits alone, rerun `npm run build` and refresh the page. The build validates the GLB files. Run the following checks for the second-class rooms, dining spaces and shipwide routes.

```sh
node viewer/check-23.mjs
node viewer/check-24.mjs
node viewer/check-25.mjs
node viewer/check-26.mjs
node viewer/check-27.mjs
node viewer/check-28.mjs
node viewer/reach-28.mjs
python3 plan/cabins.py
node viewer/window-audit.mjs
python3 plan/audit.py
node viewer/check-34.mjs
node viewer/check-35.mjs
python3 plan/rooms36.py
node viewer/check-36.mjs
node viewer/check-37.mjs
node viewer/door-audit.mjs
node viewer/check-routes.mjs --survey
python3 plan/access35.py
python3 plan/paths37.py
node viewer/check-38.mjs
node viewer/check-39.mjs
node viewer/check-forward40.mjs
node viewer/check-40.mjs
node viewer/check-41.mjs
node viewer/check-42.mjs
node viewer/check-43.mjs
node viewer/check-44.mjs
node viewer/check-45.mjs
python3 plan/gaps36.py
npm run build
```

The [homepage camera](site/cinematic.js) cuts between a waterline tracking shot, a boat deck flyover and a stern pass before pulling back to show the whole ship. The Pages build bundles it with esbuild and serves the same shell asset for both views. Water and sunlight are presentation choices. Visitors who prefer reduced motion or request data savings start with the [still](site/titanic-aerial.webp) and can opt in to the live view.

To refresh the still, use the Pages workflow’s Blender 4.5 export and run `npm run build -- --static` followed by `node site/render-home.mjs` with Playwright Chromium installed. Inspect the colors and framing before committing the image. The separate `site/render_aerial.py` script produces a Blender alternative.

## License

The [MIT license](LICENSE) lets anyone use, study, modify, share and sell copies of the original project code, models and documentation. Keep the copyright and permission notices with copies or substantial portions. External references retain their own terms. See the [source register](docs/sources.md) for provenance.

## Website change history

Run `npm run news` from a full checkout with Node 25 to build the homepage and What’s New in `dist/pages`. Each change appears once, by commit date in Pacific time. The 170 summaries through `24535b2` live in [the archive](site/archive.txt). New entries use [commit fields](CONTRIBUTING.md#evidence-belongs-with-each-commit), falling back to the subject if no visitor summary is supplied. The Pages build adds the explorer and publishes the site on pushes to main. Run `node tools/test-evidence.mjs` and, with Playwright Chromium installed, `node site/test-news.mjs` to check it locally.

See the [website backlog](docs/website-backlog.md) for the research archive and early sprint backfill.
