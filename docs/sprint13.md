# Study 13 · From the promenade to the lower stairs

[Walk controls](walkthrough.md) · [98 connections](views/routes13.svg) · [Blender model](../exterior/Outfit.blend) · [Adjustable dimensions](../exterior/controls.json)

## Inspect A Deck first

![A Deck at the fitted Browne viewpoint](views/Browne13.png)

Compare [Father Browne’s photograph](https://commons.wikimedia.org/wiki/File:Titanic%27s_A_Deck_promenade_on_portside.png) with [study 12 at the same viewpoint](views/Browne12.png). In the viewer select **Whole ship → Browne**. Start at the right edge. The foot strip, lower plating, tapered webs, flanges, groups of rivets, sill and cap now have separate edges. Follow a beam inboard past the bolts, pipe collars and suspension straps. Look down the chair row for the folding pivots, slats and staggered plank ends. The smoking room farther aft has projecting glazed bays with angled returns.

The [camera fit](../viewer/browne.mjs) still uses the measured post and beam intersections. The photograph constrains their projected rhythm much better than the thickness of an individual bracket. The A Deck model uses 139.7 mm plank pitch, 6 mm joints and 6.4 m lengths on the outer A walks. These are estimates. Narrow strips sit 4 mm proud to avoid flicker. Exact butt locations, chair spacing, the inboard recesses and the far end of the view remain uncertain. The photograph includes people and a vessel beyond the rail, which are outside this study.

[The private B promenade](views/Gallery13.png) has framed diamond glazing, hinges, lower panels and latch plates. The open leaves and unoccupied seating show an inspection state. Other small changes include hull light retaining beads, stay pins and base bolts, davit quadrants and cheeks, gripe buckles and spring seats on the cargo winches. These are construction interpretations of the assemblies in [study 12](sprint12.md). Individual fasteners have no verified yard schedule.

## Walk the stairs

Use **Viewpoints** on touch devices. The keyboard shortcuts below also work as URL starts, for example `?start=G1`. Space alternates seated and standing eye height.

| Shortcut | Start | What to try |
| --- | --- | --- |
| Shift 3 · G1 | Forward Grand, A | Walk forward to the clock. Turn left or right at the landing to reach the Boat Deck. |
| Shift 4 · G2 | Forward Grand, Boat | Walk around the opening. Turn inboard through the gap at the head of a side flight, then aft down the centre stair. |
| Shift 5 · G3 | After Grand, A | Descend the separate A–B–C stack. Both A side doors lead to the promenade. |
| Shift 6 · G4 | Forward Grand, E | Climb to D. At each full landing go aft around the opening to take the next centre flight. On B cross to either boarding lobby. |
| Shift 7 · G5 | E working passage | Head aft. Follow the offset outboard and back around the machinery space. Return forward to find the port stair. |
| Shift 8 · G6 | Library entrance, C | Descend to the turn, cross and face aft for D. Continue to F. The other second-class entrance aft descends to G. |
| Shift 9 · G7 | Forward F | Take the single flight down to G. Return to F and go round the inner side of the flight for the stair to E. |

| Seated | Standing |
| --- | --- |
| ![Forward stair seated](views/G1-seated13.png) | ![Forward stair standing](views/G1-standing13.png) |
| ![Library descent seated](views/G6-seated13.png) | ![Library descent standing](views/G6-standing13.png) |

[Boat Deck landing](views/G2-standing13.png) · [After stair](views/G3-standing13.png) · [Working passage](views/G5-standing13.png)

## What the evidence supports

One Blender unit is one metre. Stations increase aft from the forecastle break. The centreline is X zero, starboard positive. Heights include the model’s sheer and deck crown. The two Grand openings and their turns share controls with navigation. The lower continuation model uses local landing heights. Differences between those heights matter when joining separate passages.

* The [1912 British report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives an 8 ft minimum effective width forward and three lifts ahead of the stairs between E and A. The centre flight measures 2.460 m between the lower A newel caps in the export. This tests one constriction. The side flights, landing depths, 60/40 rise split and tread counts remain fitted. Lift fronts are closed and the cars do not operate.
* [Court Exhibit 14, sheet 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) supplies the upper plan relationship between central runs, transverse returns, entrances and lift positions. Forward opening stations 50.40–55.49 m and after 130.00–134.27 m are estimates. The B crosswalk at 58.23 m is fitted to the existing outer boarding register. The clock surround, iron scrolls and ribbed domes are studies. Compare the [surviving Olympic oak moulding](https://www.titanicmuseum.org/artefacts/rms-olympic-grand-staircase-oak-moulding/) and [staircase overview](https://en.wikipedia.org/wiki/Grand_Staircase_of_the_Titanic). The carved figures, complete joinery and exterior skylight construction remain unresolved.
* The same inquiry distinguishes the forward double starboard stair to F and single continuation to G, the port pair at the aft end of the D promenade to F, and the after third-class stair narrowing from 16 ft above E to 8 ft between E and F. Carrying that pair through to G is provisional. Compare the Bäbler collection’s [D](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf), [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf), [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and [G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) sheets. These comparative drawings do not establish Titanic’s final tread directions, widths at every landing or door schedules. The lower second-class switchbacks repeat the upper axes provisionally.
* The report describes a port working passage about 8½ ft wide. The model uses 2.5908 m nominal width between wall axes and follows the E plan around the engine casing. Stations 15.24–164.80 m are the current extent. Pipework, frame spacing, rails, offset stations and closed emergency doors are estimates. The passage ends short of the after third-class entrance. Emergency connections, third-class dining stair, adjoining rooms and crew tunnels remain closed or unbuilt. These walks do not establish passenger access permissions in 1912.

## Checks

Blender 4.5.17 LTS saved and reopened the scene. All 16 GLBs passed validation with zero errors and warnings. Together they contain 1,744,454 triangles and 81,665,876 bytes. The always-loaded shell contains 250,434 triangles. The full payload is larger than study 12. Check streaming on a physical phone before using these figures to set a device budget.

The [route checks](../viewer/check-routes.mjs) sample 52,847 floor and headroom positions and 422,776 body probes. The 98 entries comprise 92 generated inclined flights, two forecastle stairs and four vertical ladders. Several flights make one journey. The [detail checks](../viewer/check-13.mjs) inspect exported groups, measure the newel gap, test side approaches and check the wall seam seen from the library. Chromium desktop and 390 × 844 touch emulation exercised the viewer. Neither software-rendering speed nor these checks establish historical accuracy.

Run after regenerating the model and exported sections.

```sh
npm run build
node viewer/check-routes.mjs --map
node viewer/check-13.mjs
node viewer/test.mjs http://127.0.0.1:4176/
node viewer/test-touch.mjs http://127.0.0.1:4176/
```
