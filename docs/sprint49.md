# Sprint 49 · Engineering and lower passages

[Study 590](sprint590.md) revises the starboard equipment and [study 595](sprint595.md) moves four pump beds, tracing the walk behind the ladder to L.

## Workshop and oil stores

Start at **SHOPSTAIR** on F, walk forward down to G, turn outboard and then forward to the workshop door. **OILSTAIR** follows the port route. Walk aft up either stair, then use the [existing E connections](sprint37.md). Bulkhead L remains closed at G.

The [inquiry table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) and the [G plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) support the spaces between K and L. See [the measured G comparison](sprint39.md) and the [F plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf). Neither establishes these two descents. X194 and X283 are reversible inspection routes at the casing edge, inferred from the stacked working spaces. An approach from a machinery platform remains possible.

The adjustable shop49 control sets the centre offsets to ±9.78 m, run to 130.00–132.60 m and width to 1.08 m. The rise is 2.4384 m before sheer. The upper casing is recessed locally. The first mesh survey found framing in the head path because the rigid keel datum and curved G floor differ. The revised frame heads at 8.84 m above keel clear the lower landing. G069 and G070 record these small landings inside the larger void envelope. The initial route audit moved G038, G039 and G041 into the main connected group.

## Closing the remaining separate F and G walks

The [comparative F plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) at 6500 px wide, columns 4570–5200, shows a transverse space between the fans and the court end. The earlier F019 reserve extended all the way to the division. F079 occupies the first 2.004 m of that reserve in the new fit. From **FPERM**, cross to port at station 23.57 and turn forward through the existing door. The extra turn lets you pass the open leaf. There is no additional opening through D. The [inquiry door counts](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) constrain the division. The proposed X290 stair is still unconfirmed.

On the [G plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) at the same width, columns 5110–5360, a swing symbol at the end of the narrow passage connects the mail stair area with first-class baggage. X890 now represents that door rather than the old hatch-trunk estimate. Its centre at +3.91 m, station 11.58 m, width and swing are provisional. From **BAGS** go aft, open the door, then turn outboard behind the mail stair to climb. This is a service route. No general passenger access is implied.

Run `node viewer/check-36.mjs` for the lower doors and walking speeds, then `node viewer/check-49.mjs` against the regenerated graph. The six formerly separate E–G reservations are all in the main group. The remaining 41 entries in the [gap ledger](spaces/gaps36.csv) include 40 without a walking area and one standing point in E076. They include coal volumes, openings, tanks and machinery casings. Resolve the actual floors and maintenance access before assigning walking surfaces.

## Engineering auxiliaries

Four search starts show the new geometry. **FEEDPUMP** looks along the main engine aisle. **CIRCULATOR** faces the forward starboard compound drive. **AIRPUMP** looks into the space under the condenser shoulder. **ASH** faces the port ash hopper in No. 5.

The [1911 Shipbuilder machinery description](https://www.encyclopedia-titanica.org/the-propelling-machinery.html), especially figures 63–67, supplies comparative Olympic-class dimensions. The [British inquiry machinery report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepMach.php) is the Titanic check on compartment assignments, counts and bores. Nominal dimensions in the exported aux49 list are inches. Model positions and footprints are metres.

| Group | Quantity | Evidence and modeling choice |
| --- | ---: | --- |
| Main circulating sets | 4 | Two per condenser. The casing encloses a nominal 63 in impeller. The water connections use a 29 in bore plus an estimated wall. Compound drive, shaft, flanges and fasteners are visible. |
| Dual air pumps | 4 | Two per condenser. Each has two 36 in barrels, 21 in nominal stroke. The steam end and supporting columns are approximate. |
| Main feed pumps | 8 | Four pairs with 14 in water barrels, 28 in stroke and 19 in steam cylinders. The gallery aisle arrangement is provisional. |
| Hotwell pumps | 4 | Two per side with 14 in barrels and 24 in stroke. |
| Feed and control tanks | 2 each | Feed tanks abaft L, control tanks on the engine side. Rectangular envelopes inferred. |
| Feed filters | 4 | Existing drums at K now carry cover fasteners and upper connections. Identification follows the two-per-side account. |
| Combined ballast and bilge pumps | 5 | Two in the reciprocating room. Placement of the other three in Nos. 2, 4 and 6 is an adjustable hypothesis. |
| Bilge pumps | 3 | Two at the main engines and one at the turbine. All bilge and ballast pump cylinder sizes are placeholders. |
| Ash ejectors | 10 | The 1911 description gives two per large boiler room. The inquiry refers to one per large room in a passage also describing driving pumps. The paired hoppers follow the 1911 arrangement with lower confidence. Their driving pumps remain unresolved. |

The 46 positions include the four refined filter bodies. `viewer/check-49.mjs` checks nominal dimensions, quantity, blocking, equipment footprint separation and search starts. The route survey tests walking clearances against the exported triangles. These tests cannot establish historical placement or validate a complete pipe network. Only local pipe sections are represented. Compare original plates VI–VIII and Titanic revisions before extending the runs. Still outstanding are the distilling plant, auxiliary condenser, oil circulation and cooling, heaters, remote connections, intermediate machinery platforms, escape ladders and shaft tunnels.

## B016 boarding lobby correction

Open **B016** to replay the port observation from f90c910 at x −5.246213, station 62.663842 m, facing port. The report hit shell.LobbyLeaf.deck near station 62.6494. Compare X248 and its starboard counterpart X261 with [the B Deck study](sprint12.md) and [the door schedule](spaces/doors32.csv).

Both pivots already opened from the outside edges. The built hardware had the same handedness on both panels. Reflect one panel's complete assembly, including the grip on the inner face, hinge barrels, fixed jamb and streamed trim. Keep the opening free of a fixed centre post. The two panels now share one sill datum across the local sheer. The 1.75 m modeled opening carries two 872 mm leaves, with 1 mm at each jamb and 4 mm between them. These clearances and the hardware are inferred. The exhibit informs the entrance arrangement but cannot resolve these details.

Run `node viewer/check-29.mjs` to check the grip and hinge vertices on all four exported leaves. Run `node viewer/check-30.mjs` to test the centre gap, head alignment, paired motion and passage. The C Deck recess uses the same reflection helper and is covered by `node viewer/check-34.mjs`.
