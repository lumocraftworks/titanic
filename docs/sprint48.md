# Sprint 48 · Aft well, notebook and machinery routes

## Aft well C068

Open **AFTRECESS**. This reproduces the submitted standing pose from build f90c910, x +4.8635, station 194.3449 m, yaw 2.86019 and pitch −0.16017 radians. The ray hits the deck at +7.496, 203.452, just before the existing general room partition at 203.62. The gap under the stair is significant.

On the [C strip of exhibit 14b, NARA 5722336](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg), crop 1030 × 1020 from (1840,9140). Bow right, port above. The dotted break near column 669 and solid partition near 474 are about 4.7 m apart using the [local aft fit](sprint46.md). Retain the open front, the solid rear and paired access from the entrance hall. Closing the recess would obstruct the [two well approaches](sprint34.md). The exposed beams, knees, lining and kick plate are inferred.

X811–812 formerly had static leaves permanently parked open. They now operate individually. The paired leaves at X690 and X694 had opposite face normals, which displaced the panels and reversed one set of mouldings. Mirror the hinges, jambs and panels together so each pair faces outboard. Open both front doors and side pairs, walk from the well through the hall and return through each recess. Run `node viewer/check-34.mjs` for two-sided targeting, swings and walking speeds, and `node viewer/check-29.mjs` for GLB binding.

## Notebook

[Feedback guide](community-feedback.md). Run `node viewer/test-comments.mjs` after a normal viewer build. The notebook stores optional evidence locally and can copy one note or every saved note. No screenshot is taken.

## Watch landing to generating room

Start at **WATCH**. Follow [the paired spirals](sprint37.md) to **PIPE**. Open both sliding leaves and continue aft from **STOKE**. Walk between the inner two boilers in No. 6, then turn starboard before the bunker. Keep to the starboard gap beside the central boiler in rooms 5 to 1. Through K turn inboard to the engine aisle. Pass through L, then follow the starboard side of the turbine to M. Turn inboard behind M to enter **DYNAMO**. Use **BOILER6** through **BOILER1**, **ENG** and **TUR** for shorter walks. Press E or tap Open at the plates. The shaft tunnels beyond N are still reservations.

**Documented.** The [inquiry on compartments](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives the six boiler rooms and the sequence of engine, turbine and electric compartments. The [machinery report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepMach.php) specifies 15 ft 9 in diameter, 24 double-ended boilers 20 ft long with six furnaces each, and five single-ended boilers 11 ft 9 in long with three each. That is 159 furnace mouths. [The electrical plant account](https://www.encyclopedia-titanica.org/titanic-prime-mover.html) describes four 400 kW machines driven by three-crank steam engines.

**Door survey.** The [tank-top table and offset discussion](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) put E–J at +9 ft 2 in, K at +8 ft 6 in, L at +4 ft and M at +11 ft. These replace the centreline markers, including the provisional L opening in [Study 26](sprint26.md). The longitudinal stations retain the project bulkhead schedule, including the existing 9 ft bunker allowance. The rectangular openings use the reported widths of 4 ft or 2 ft 9 in. The 5 ft 6 in height would intersect the viewer’s standing envelope. Lintels are raised to 2.09 m for inspection and the working floor continues the −21.35 m datum. Do not use these heights as shipyard dimensions.

**Inferred.** Shell spacing, supports, generator layout, uptake runs, switchboards, plate guides, raised floor and overhead clearances are fitted. Compare an original machinery general arrangement and longitudinal sections before adding individual pipe runs, auxiliary pumps or upper escape ladders. The passage through each bunker is isolated from the coal volume. A sampled crossing does not establish access to the coal itself. Missing intermediate platforms, the E Deck connections and the shaft tunnels need separate evidence.

Run `node viewer/check-48.mjs` for door targets, dimensions, walks, and the nine destinations in the route graph. Run `node viewer/check-routes.mjs --survey` after building the outfit to probe the actual mesh, including the G Deck stores above. Regenerate the planning layer, route graph and access audit before checking the viewer.

## D Deck shops and hospital

From the galley, use **SCULLERY** on the port side and **LARDER** and **VEG** on the starboard side. The port passage beside the casing has two openings onto a parallel lane serving **BAKERS** and **BUTCHER**. From the second-class service lobby turn starboard and then forward. **ISOLATION**, **WARD** and **HOSPITAL** are outboard. **ATTENDANT** and **SURGERY** are inboard. The connection goes around the casing.

The [D Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) uses the [Study 24 alignment](sprint24.md), bow right with port above. The pantry, galley, casing and second-class saloon breaks at 107.436, 124.51, 138.23 and 154.69 m anchor the fit. Compare the [inquiry accommodation account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) for the starboard hospital. This moves the bakehouse and butcher aft of the galley. The old D028 confectionery and D035 fish kitchen estimates are superseded by a scullery and larder. Separate confectionery, fish preparation and sanitary subdivisions remain unresolved.

The passage widths of 1.54 and 1.64 m, 0.94 m openings, internal subdivisions, hinges and furniture are inferred. The oven fronts, blocks, sink, shelves and ward beds illustrate function. Bed count and equipment detail require inventories or photographs. D079–083 cover the lanes, side ward and returns. Existing access IDs were retained where possible. Use the build ID when comparing older markers.

Run `node viewer/check-service48.mjs` after rebuilding the route graph. It tests the ten entrances from both sides and walks the thirteen paths in both directions at 1×, 3× and 6×.
