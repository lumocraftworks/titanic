# Sprint 26 · From a numbered cabin to the tank top

## C Deck port pilot

Start at **C74** in the port alley. Walk through the open door. Before the beds turn aft through the short passage to C-76. The wardrobe doors are inboard of the passage. The bath and WC open off its outboard wall. Continue aft through C-78 and C-80 and turn inboard to rejoin the alley. **CBATH** looks into the bath. All inner openings are available for inspection. Private arrangements and locked doors in service would have restricted that route.

The decisive source is [US National Archives 5722336](https://catalog.archives.gov/id/5722336), [exhibit 14b, full scan](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg). Read the port side of Shelter Deck C with the bow right, starting at pixel (6110,9000) on the 13249 × 11481 scan. The exhibit is labeled Titanic. Its revision and as-fitted status are unknown. [Dobbyn’s annotations](https://www.encyclopedia-titanica.org/rare-titanic-deck-plan-hints-at-astor-cabin-location.html) independently associate the pair and intervening bathroom with a planned booking. No occupancy claim follows.

| Port partition | Approximate scan column | Model station m |
| --- | ---: | ---: |
| C-74 forward | 6805 | 89.00 |
| Bath group forward | 6673 | 92.23 |
| C-76 forward | 6569 | 94.81 |
| C-78 forward | 6434 | 98.15 |
| C-80 forward | 6296 | 101.50 |
| C-80 aft | 6167 | 104.67 |

Use 0.0246 m per pixel longitudinally from [the exhibit study](exterior.md). Fit the first partition to the existing 89 m band boundary. The far end differs by 0.025 m from the resulting 15.695 m run. Cross passages opposite at u ≈ 6837 and 6587 project to 88.21 and 94.36 m versus 88.4 and 95.5 in the model. That 1.14 m disagreement matters. Keep absolute stations adjustable. The outboard strip between approximately v 9096 and 9325 suggests 5.61 m at 40.8 pixels/m. The current lining and alley give 5.24 m. The hull gap and cross-passage fit need a further check before repeating this pattern elsewhere.

Four two-berth rooms, two wardrobe rooms, WC, bath and short passage replace part of C026. The atlas uses generated IDs C076–C084. Search by the hyphenated historical name. X419–422 replace four speculative leaves and X1021–1028 cover internal thresholds. The plate supports adjacency. The sanitary subdivision, fixture positions, inner opening widths and some swings are inferred. The fore boundary toward C-72 remains closed pending that room.

[The Shipbuilder, 1911, figs 98–104](https://www.encyclopedia-titanica.org/passenger-accommodation.html) supports separate beds, dressing furniture, sofas, table and chair, wardrobe rooms and paired 22 × 17 in lights. The study repeats a common furniture family. The inserts are opaque with provisional centres. The inner doors have cased openings. An initial lengthwise bath obstructed entry. A shorter transverse tub now leaves the opening clear. Adjust cabinBounds and cabinWidths in [controls](../exterior/controls.json).

## Machinery spaces

**ENG** looks aft from the reciprocating engine room. Follow the central passage under the gallery and cross L into the turbine room. Turn either way immediately to pass beside the casing. **TUR** looks toward the turbine from the port approach. **EST** faces up the gallery stair and **CYL** looks across the working platform. Descend by walking forward toward the port stair from the gallery. This is an isolated inspection route. Access from the public decks and the escape paths still require intermediate platform evidence.

### Scale and alignment

The [1912 compartments report](https://titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) supplies compartment lengths and closure counts. K–L is 69 ft and L–M is 57 ft. The planning register places the boundaries at 120.0172, 141.0484 and 158.422 m. Those stations depend on the forward datum. The L opening (X162) stays on the assumed centreline with a 1.44 m width. K and M are closed study boundaries. The upper aft corner of the turbine room steps down to avoid the second-class F landing at 157.9 m. The first export crossed that landing.

- [The Shipbuilder fig. 53](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/53-SectionThroughReciprocatingEngineRoom.jpg) shows shaft centres at about u 326 and 672, centreline 497 and a local width near 948 pixels. With a 28.04 m beam, these are about 5.1 m off centre. The shaft near v 573 and inner bottom near 633 lie about 3.7 and 1.95 m above the keel near 699. Use ±5.13 m and 3.75 m, with the existing tank top about 1.925 m above keel. The crankshaft remains parallel to the centreline in the engine space.
- [Fig. 51](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/51-SectionThroughTurbineRoom.jpg) has centreline u 506, beam about 968 px, keel near v 718, turbine axis near 556 and condenser centres near u 253 and 758. The fitted centre axis is 4.71 m above keel and the two condensers are centred at ±7.31 m. Local scan scale, shell thickness and the precise section plane are uncertain. The centre shaft falls toward the existing screw and the wing shafts diverge toward the existing wing screws. Only the runs to M are modeled here. The projections do not settle the stern bearings or shaft tunnels.
- The [1912 machinery report](https://titanicinquiry.org/BOTInq/BOTReport/botRepMach.php) supplies cylinder bores and 75 in stroke. [The 1911 engineering chapter](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-04-PropellingMachinery.html) gives the fore-to-aft order of 97, 54, 84 and 97 inches, split columns, condenser shape and auxiliary arrangements. The model uses 0.9525 m crank throw. The outer casting radius adds 231 mm to half the bore. The crank phase, connecting rods, end fittings and casting thickness are visual estimates. This is a static assembly.
- The [erecting-shop photograph, fig. 54](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/54-OneSetOfReciprocatingEngines-500.jpg) shows a 400 marking. Use it as Olympic evidence for barrel seams, guides and the turning wheel. [Fig. 58](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/58-TurbineCasing-500.jpg) guides ribs, split flanges, external valves and the handwheel. Pipe routing, count of fasteners and auxiliary sizes are provisional. [The hull construction account](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) supports web frame pitches of 6 and 9 ft respectively. The inner envelope cuts off unmodeled outboard services.
- The 18-step inspection stair X1029 and gallery at −17.74 m are inferred. Both markers belong to the lower engine-room volume. The working floor at −21.35 m is raised above the tank top. This space uses keel-relative elevations without deck sheer. The web viewer hides its continuous sea plane while inspecting these rooms and waits for the section containing the machinery before allowing a walk.

Check [plant26.py](../exterior/plant26.py), [cabins26.py](../exterior/cabins26.py) and the [archive request](spaces/evidence.md#draft-archive-enquiry) before changing the estimates.

## Browser review

| Code and subject | Seated | Standing |
| --- | --- | --- |
| C74 · Port alley | [View](views/review26/C74-seated.png) | [View](views/review26/C74-standing.png) |
| C76 · Suite bedroom | [View](views/review26/C76-seated.png) | [View](views/review26/C76-standing.png) |
| CBATH · Bath passage | [View](views/review26/CBATH-seated.png) | [View](views/review26/CBATH-standing.png) |
| C78 · Communicating room | [View](views/review26/C78-seated.png) | [View](views/review26/C78-standing.png) |
| C80 · Stateroom | [View](views/review26/C80-seated.png) | [View](views/review26/C80-standing.png) |
| ENG · Engine floor | [View](views/review26/ENG-seated.png) | [View](views/review26/ENG-standing.png) |
| CYL · Upper gallery | [View](views/review26/CYL-seated.png) | [View](views/review26/CYL-standing.png) |
| TUR · Turbine casing | [View](views/review26/TUR-seated.png) | [View](views/review26/TUR-standing.png) |
| EST · Gallery stair | [View](views/review26/EST-seated.png) | [View](views/review26/EST-standing.png) |

### Verification

Blender 4.5 LTS saved and reopened both scenes. The viewer build validated the GLBs. Run `python3 plan/check.py` and `python3 plan/audit.py` to check the 638 reservations, 1,029 links and 1,348 markers. The [accuracy register](spaces/accuracy.csv) includes 52 scoped reviews.

- `node viewer/check-26.mjs` checks all cabin links both ways at three speeds, the eight exported cylinder rims, shaft projections, L doorway, levels and 18 stair treads.
- `node viewer/check-routes.mjs --survey` passed 1,066 directed routes with 81,940 floor and headroom probes and 655,520 body probes. The central machinery passage, port and starboard condenser approaches and gallery return are included.
- `node viewer/review-26.mjs http://127.0.0.1:4184/` covers cabins. Add `--plant` for machinery. Both the C-74 opening and gallery stair passed with keyboard and emulated touch in each direction at 1×, 3× and 6×. The browser uses exact codes first on Enter to disambiguate TUR from stair turns. Physical phones remain untested.
- `node viewer/survey-18.mjs` found no coarse obstruction flags at 4,211 sampled camera stations. This leaves untested positions between samples.
