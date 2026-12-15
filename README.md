# Titanic 1912

An open-source, first-person reconstruction of RMS Titanic in her completed 1912 configuration. The goal is to open a webpage at seated eye height near the bow, stand up, and explore the ship at human scale. The full reconstruction includes passenger cabins and public rooms, crew and service areas, machinery spaces, holds, and spaces documented for inspection. The ship is the subject. The first release can use neutral daylight and an open horizon.

Use the **sun button** or **Shift+F** for [inspection lighting](docs/inspection.md). See the [Sprint 22 walk and review images](docs/sprint22.md) for the B Deck restaurant and café.

The viewer starts at **6×**. Tap Speed to switch to 1×, 3× or 6×. Walk toward the top of a crew ladder to descend. Use E or tap Climb to go up. The two-way manual control still works. Search **Viewpoints** with Cmd K or Ctrl K. Try P3 for the library or P4 for the dining saloon. See the [second-class walkthrough](docs/sprint23.md) and [feedback inbox guide](docs/community-feedback.md).

## First milestone

Build the forecastle and one documented route from the opening viewpoint to an adjacent space. Start by establishing the ship's shared reference geometry from the plans, so this section fits when the next deck and compartment arrive. Once the dimensions and passage route have been reviewed, finish a small set of benchmark materials and fittings at walking distance.

The milestone is complete when a visitor can start at seated eye height, stand, and walk the route in a browser. The review covers drawing overlays, close-up materials, lighting, collision, transitions, and the evidence for the modeled details.

## Project files

- [Source register and first research tasks](docs/sources.md)
- [Contribution workflow](CONTRIBUTING.md)
- [Modeling, materials, and browser standards](docs/asset-standards.md)
- [MIT license](LICENSE) for original project code, models, textures, and documentation. External reference material carries the terms recorded for that item.

## Toolchain

Blender LTS is the authoring tool. Editable source scenes are exported as glTF 2.0 binary files (GLB) for Three.js and WebGL 2. Blender's Python interface will support repeatable exports and validation. [Blender command-line documentation](https://docs.blender.org/manual/en/latest/advanced/command_line/index.html), [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html), [Three.js GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html).

The viewer streams nearby exterior geometry by section as visitors move through the ship. The first test target is a desktop browser with keyboard and mouse. A compartment inventory will track the geometry, sources, and access route for every space. Spaces that cannot be reached by a human walk can be inspected through a separate viewpoint reached from the relevant area.

[Study 21](docs/sprint21.md) corrects the after rooms on A Deck. Use A11 for the fireside settee, A12 for the bar, or A14 for the projecting windows. See the [revised route plan](docs/views/review21/plan.svg).

[Study 20](docs/sprint20.md) opens the A Deck public rooms. Start at A1 on the forward Grand, A4 in the lounge or A8 in the smoking room. The [route plan](docs/views/review20/plan.svg) shows the change from starboard to port.

Try [Study 19](docs/sprint19.md) to walk between the Grand Staircases. Start at R2 in D Deck reception, R4 in the C Deck alley or R8 in Café Parisien.

Open **Viewpoints → Explore deck plans and access** for the [Study 18 register](docs/sprint18.md), or inspect the [room schedule](docs/spaces/spaces.csv) and [access points](docs/spaces/access.csv).

Review [study 17, promenade comparisons and local viewer comments](docs/sprint17.md). Choose **Comment** in the viewer or press **Enter** to save an observation with the camera position and ship view.

Start with [study 16 on crew access, bridge wings, verandahs and deck fittings](docs/sprint16.md). [Compare twelve views](docs/views/review16/index.html) or [follow 106 mapped connections](docs/views/routes16.svg). See [study 15 on E Deck access and the third-class dining rooms](docs/sprint15.md) and its [102 mapped connections](docs/views/routes15.svg). See [study 14 on promenade fittings and the rounded staircases](docs/sprint14.md), the [interactive comparison](docs/views/promenade14.html) and the [route map](docs/views/routes14.svg). See [study 13 on the promenade and stairs down to G Deck](docs/sprint13.md) and the [98 mapped connections](docs/views/routes13.svg). See [study 12 on the private promenades, D and E routes and winches](docs/sprint12.md) and the [54 mapped connections](docs/views/routes12.svg). Earlier studies cover [well entrances and cargo hatches](docs/sprint11.md) and [exterior stairs and ladders](docs/sprint10.md).

See [shell openings, exterior joinery, bridge and lettering](docs/skin.md), [forecastle, stern, roof equipment and spars](docs/foredeck.md), [boats, davits, ventilation, guard rails, anchor gear and funnels](docs/outfit.md) and [cargo handling and exposed pipework](docs/fittings.md) for the evidence and inspection views.

The [raised decks and aft entrance study](docs/raised-decks.md) adds walkable roofs, the compass platform, transverse stairs and the second aft entrance. Use **Viewpoints** to try the individual routes.

The [hull and silhouette study](docs/form.md) compares the three sisters and records the limits of the hull estimates. Press **0**, then **Profile** and **Dry dock**, to inspect the whole hull.

The [first-person exterior study](docs/walkthrough.md) extends from bow to stern. Open the [Blender scene](exterior/Outfit.blend) or follow the walkthrough build instructions. See the [full-ship control measurements](docs/exterior.md) and [forecastle registration](docs/forecastle.md) before adopting any geometry. The [route register](docs/routes.md) explains the 1912 stair evidence, revised deck heights and remaining geometry estimates.
