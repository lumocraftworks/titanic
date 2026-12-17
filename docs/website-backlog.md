# Website backlog

[Study 61](sprint61.md) adds the searchable archive and retrospective index. Remaining work includes claim-level source verification, fuller viewpoint mapping and a manual audit of superseded conclusions.

- [ ] **Publish a searchable research archive and backfill the early sprint studies.** Link it from the viewer and What’s New. Index the tracked studies, [source register](sources.md) and supporting commits. Let visitors search by space, deck, feature, sprint and source. Show the relevant passage, confidence, source links and any later correction. Link to a matching viewpoint where one exists.
  - [x] Inventory every sprint. At Sprint 46 the numbered studies cover 09–46. Reconstruct 01–08 from Git history and the early subject notes, including [forecastle](forecastle.md), [form](form.md), [fittings](fittings.md) and [routes](routes.md). Check later studies for missing evidence too.
  - [ ] Label retrospective notes, link the original revisions, and explicitly flag missing sources, uncertain sprint boundaries and superseded findings. Follow the [evidence rules](../CONTRIBUTING.md). Preserve original history.
  - [ ] Generate the index from public tracked material only. Verify that a new study appears on rebuild. Test keyboard and touch navigation, stable links, empty results and searches across early and recent work. Check that readers can follow a claim to the original evidence and its latest revision.

## Interactive systems and outstanding checks

- [ ] **Investigate the dark hull patch in Whole ship view.** The 17 December 2026 screenshot at 11:12 AM shows a darker strip directly below the gold stripe beneath the forward well deck crane. Its lower edge forms a hard line above the portholes, with abrupt changes at both ends. Reproduce from a low angle on both sides and compare near and distant views. Check material assignments, surface normals, overlapping geometry and shadows. Verify continuous shading across the hull while preserving the gold stripe, openings and real shadows. Save matching before-and-after views.

The [lift study](sprint218.md), [window study](sprint219.md) and [mirror study](sprint220.md) are implemented in the browser. The following checks track remaining scope.

- [x] Exercise 270 simulated passenger journeys across 21 landing fronts. Board, travel and exit from B to C in Chromium using keyboard and touch.
- [x] Verify 126 openings across 504 sightlines. Record all 84 promenade sashes in the window inventory.
- [x] Register 319 modeled looking glasses and test projection, allocation limits and eviction.
- [ ] Register the interior ends of 1,040 surface portlights before making hull cuts. The [window inventory](spaces/windows28.csv) records 65 on C, 351 on D, 270 on E, 263 on F and 91 on G. Also resolve the backed A and B Deck openings in study 219.
- [ ] Check lift approach options, memory and frame pacing on physical mobile hardware. Reconcile public-room mirror locations against plans and photographs.

### Original acceptance goals

- [ ] **218 · Ride the passenger lifts.** Start at the [forward Grand Staircase](sprint215.md). Call a car, watch the landing and car gates open, board, select a served deck, travel with the car and walk out. Cover all three first-class cars on A–E and the [second-class lift](sprint85.md) on Boat and B–F. Check stops against the plans before enabling each one. Keep the A half-landing closed for second class. Distinguish visitor controls from documented period fittings.
  - Test every stop in each direction with keyboard and touch. Interlock gates with a stationary, aligned car. Reopen on obstruction. Keep the car loaded during travel and prepare the destination before opening. Test 6× walking, repeated calls and leaving mid-journey via a viewpoint jump. Keep stair routes available.
- [ ] **219 · Replace opaque window blocks throughout the ship.** Inventory [hull openings](sprint27.md), promenade windows, interior partitions, skylights and glazed doors. Track each pane separately from its frame, backing and shutter. Start in C-9 and on the enclosed promenade. Check the view from both sides and cut through unintended backing geometry where sources support an opening. Preserve documented frosted, patterned, stained or covered panes and flag uncertain ones.
  - Check seated and standing views, moving leaves, overlapping panes and distant geometry as adjacent sections load and unload. Keep glass solid to walkers. List remaining opaque placeholders by location.
- [ ] **220 · Give every mirror a live reflection.** Start with the [C-9 and C-10 washstands](sprint214.md). Identify each reflective face explicitly before expanding to cabins, public rooms and service spaces. Match the reflected view to the visitor’s eye position and clip it to the frame. Test movement, reflected doors, opposing mirrors and objects behind the wall.
  - Prioritize visible nearby mirrors, reuse reflection buffers and limit repeated reflections. Measure frame time and memory on desktop and touch devices before expanding shipwide. Check the mirror inventory for missed surfaces and release resources when a section unloads.

For each sprint, record sources, assumptions, before-and-after views, performance measurements and unresolved exceptions. Keep the feature open until the shipwide inventory and route tests agree.
