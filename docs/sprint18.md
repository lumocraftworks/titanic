# Study 18 · Deck register and exterior inspection

In **Viewpoints**, choose **Explore deck plans and access**. The plan also opens independently as `dist/form/Plan.html` after the viewer build. Try **swimming pool**, **gymnasium**, **cargo hold** or a space ID. Choose a room to magnify it. Choose a marker or expand an access record to follow linked reservations. **Whole deck** restores context. The selected room is yellow. Forward is right and port is up.

[Register preview](views/review18/Register.png) · [Spaces](spaces/spaces.csv) · [Access points](spaces/access.csv) · [Hatch clearances](spaces/clearances.csv) · [Machine-readable register](spaces/manifest.json) · [Blender planning file](../exterior/Spaces.blend)

## What the register covers

600 planning envelopes include 562 non-void areas and 38 voids, casings or similar reserved volumes. Rooms with several wings or a change in breadth can occupy several entries. Most private cabins and some service rooms share a group envelope. Further subdivision, door swings, wall thicknesses and class or crew restrictions remain open. These totals do not count historical rooms or certify every entrance.

| Layer | Reserved areas to inspect |
| --- | --- |
| Platform and Roof | Compass platform, wheelhouse and deckhouse crowns, docking bridge |
| Boat | Bridge, officers, wireless suite, first-class entrance, gymnasium, boats and working walks, second-class stair head |
| A | Promenades and screens, stateroom banks, reading and writing room, lounge, smoking room, verandah cafés and palm courts |
| B | Forecastle, suites, private promenades, restaurant and kitchen, Café Parisien, second-class smoking room and promenades, poop |
| C | Crew messes, lamp room, wells, purser and enquiry offices, barber, maids and valets, library, third-class common rooms and steering machinery |
| D | Firemen, enclosed promenade, reception, dining saloons, galleys, pantries, hospitals and surgery |
| E | Crew quarters, working passage, cross passages and gangways, messes, passenger alleys, accommodation and machinery approaches |
| F | Swimming bath, changing rooms and showers, Turkish bath sequence, racquets gallery, third-class dining and galley, engineering and passenger quarters |
| G | Court, sea post office, baggage and mail, pool tank, bunkers, stores, workshops and third-class quarters |
| Orlop and Lower | Cargo, specie, provisions, cold stores, machinery upper volumes and the partial forward lower orlop |
| Tunnel and Hold | Firemen’s passage, peak tanks, holds, bunkers, six boiler rooms, engines, condensers, dynamos and shaft tunnels |

## How to read the evidence

The [British inquiry accommodation report](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) anchors uses and route destinations. The [compartment table](https://titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) supplies compartment lengths and door counts. The register fits these lengths from an estimated forward waterline station of −36.65 m. The 33 tabulated closures and the second D tunnel closure have provisional positions. The inquiry describes the after third-class rooms under the poop in the C section but refers to B in its wording. Their C reservation needs comparison with an as-fitted section.

The [Swiss Titanic Society plan collection](https://titanicverein.ch/titanic/bauplane-olympic-titanic/), including [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) and [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf), provides comparative arrangements. The [1911 accommodation account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) informs the 30 × 14 ft bath and 30 × 20 ft court. Earlier Olympic-class arrangements are evidence for patterns only. Recheck later Titanic alterations, especially B Deck, before fixing walls.

Metres throughout. Station zero is the forecastle break, 38.10 m aft of the stem. Station increases aft, x increases to starboard and z increases upward from the B datum. Blender uses (x, −station, z). The CSV gives nominal rectangular bounds. JSON strips follow the estimated hull breadth and sheer. **Plan envelope** means a broad arrangement based on deck and compartment evidence. **Estimate** flags especially uncertain subdivisions. Neither is a survey. IDs can change when the schedule is regenerated.

The separate Blender file opens with F visible. Enable the other deck collections in the Outliner. The coloured solids reserve volume only. Access markers are cubes for model controls and spheres for estimates. Larger flat boxes mark hatch allowances. Toggle the Openings collection for each deck. The walkable exterior does not load these planning solids.

## Access and outstanding conflicts

915 records have 1,232 points. Of those records, 242 reference model controls including closed leaves, 7 have modeled hatch mouths with inferred lower reaches, 34 estimate bulkhead closure positions, 18 use described routes with inferred landings and 614 are other inferences. The last group includes 199 adjacency suggestions. The model itself is a reconstruction. Blue does not mean proven by a photograph. Width is blank where unknown.

* All 102 existing flights and four vertical transfers have entries, including intermediate landings. Three first-class lift runs span E to A. The second-class run spans F to Boat and skips A. The second-class stair bypass at A has no public exit there.
* The report describes exits from boiler rooms via the fidleys and also to E, engine gratings to Boat, and escapes from generators and tunnels to the working passage. Markers reserve endpoints. The bends, heights, intermediate platforms and clear widths still need sections.
* A point inside a reservation records spatial association. A cargo trunk crossing a cabin bank does not give passengers access to it. The clearance table lists 75 intersections with projected hatch rectangles, including the mouths. Reserve that area before dividing the surrounding rooms. Check the twin No. 4 projections against the E starboard passage first. Lower hatches may step or narrow.
* The adjacency pass favours a shared edge with a corridor, then open decks. It avoids using machinery, storage and vertical voids as shortcuts for new public doors. The connectivity check includes proposed routes, hatches and machinery links. It cannot establish a continuous walk, legal passenger access, an independent exit from each cabin or the historical door count. Review proposed openings against bulkhead boundaries and closed class divisions before cutting walls. Verify F local ladders with watertight doors shut.
* The shipboard register has no claim to completeness for unlabelled cupboards, individual toilets, vents, manholes, individual cabin doors or alternate service routes. A room-by-room trace against an as-fitted set remains necessary.

## Exterior review

[Gymnasium](views/review18/Gym.png) · [Cradles](views/review18/Cradles.png) · [After staircase](views/review18/AftHall.png) · [Mooring deck](views/review18/Mooring.png)

[Bob Read’s window comparison](https://rms-titanic.fr/otb/glossaire/titanic_windows_boat_deck_first_cl_entrance_%26_gymnasium.pdf#page=7) informs five arched entrance lights to port and four to starboard. The starboard opening pattern has weaker evidence. Six gym side lights and the aft light include differentiated hardware. [Boxhall’s testimony](https://www.titanicinquiry.org/USInq/AmInq03Boxhall04.php) supports canvas on stowed boats. The crown and fastening spacing are estimates. Compare `?view=Cradles` with `?view=Cradles&boats=open`. The latter exposes the underlying gear for review.

Drainage runs, lamp housings, buoy racks, service boxes, stair feet, bench hardware, crane attachments, hatch dogs and deck gear are provisional detail. They retain the previous surface and illumination setup. The local viewer inbox contained no submitted notes during this pass. The test suite writes to a separate temporary inbox. New notes include the canvas and wire options.

## Reproduction

Use the existing exterior export first so that the controls, navigation data and GLBs agree. Run from the checkout with the project dependencies installed.

```sh
python3 plan/build.py
python3 plan/check.py
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python-exit-code 1 -P plan/blender.py
npm run build
node viewer/check-17.mjs
node viewer/check-18.mjs
node viewer/check-routes.mjs --survey
node viewer/survey-18.mjs
node viewer/test-atlas.mjs
node viewer/test-access16.mjs
node viewer/test-comments.mjs
```

Blender reopened 600 meshes and 1,232 markers. Route checks covered 782 directed traces with 61,911 floor and headroom samples and 495,288 body probes. Roughly every five metres, at level changes and at saved viewpoints, the survey collected 3,170 distinct stations. For each station it rendered 32 × 20 depth samples in four directions at 1.15 and 1.65 m. No frame was empty or had more than 40% of rays hit within 20 cm. This is a coarse geometric check. It cannot judge small fittings, visual quality or historical accuracy.

The PGM sheets in `output/depth18` start with the numbered station. Read four stations per row, seated above standing, forward, aft, port, starboard. Inspect `output/stations18.json` and `output/depth18/flags.json` alongside them. Browser captures sample actual streamed views separately.
