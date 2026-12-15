# Study 14 · Promenade fittings and curved Grand Staircases

[Drag the promenade comparison](views/promenade14.html) · [Stair plan](views/grand14.svg) · [Walk map](views/routes14.svg) · [Blender scene](../exterior/Outfit.blend)

## Look along the port promenade

![Revised A Deck at the Browne viewpoint](views/Browne14.png)

Compare [Browne's photograph](https://commons.wikimedia.org/wiki/File:Titanic%27s_A_Deck_promenade_on_portside.png), the [previous render](views/Browne13.png) and the [one-wire version](views/Browne-single14.png). Each render uses the same 980 × 729 view. In the live viewer use `?view=browne` or `?view=browne&wires=1`. The switch hides only the lower span assemblies, including their eyes. A walk starts at `?start=-`.

* **Cable evidence.** The high row of eyes can be followed through consecutive bays. The [camera fit](../viewer/browne.mjs) puts the wire at 2.022 m. I could not identify another continuous run with comparable confidence. The default includes the requested lower cable at a provisional 1.55 m. Its spacing, diameter, sag and terminations are estimates. Set `lowerWire` to zero in the [controls](../exterior/controls.json) to omit it from a fresh export.
* **Metalwork.** Look at the nearest post on the right. Two angle legs replace the solid post. A thin plate and rolled edge join the upright to the lower beam flange. Below the rail the stiffeners narrow toward the cap and widen at the foot. The return uses estimated radii of 290 and 205 mm. Compare [Read's underside study](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Boat-Deck-Underside.pdf) and [Olympic, figure 4](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Davitplacement-Article.pdf#page=5). The latter distinguishes transverse beams from short fore-and-aft supports under the davits. Single supports are used at 72F, 61F and 79A. Paired supports, bolts and representative hydrant branches use the existing frame register.
* **Limit of the match.** The nearest post reads wider in the render. The chair spacing, recesses in the inboard wall and distant silhouette still differ. A port view gives limited evidence for the starboard services. The lighting and materials were left alone.

## Furniture and fixtures

The folding A Deck chairs now have capped arms, pinned braces and footboard pivots. The overall unfolded size follows the [Museum of the City of New York object record](https://collections.mcny.org/Collection/Deck-chair-24UAKVKOL0.html). The hinge construction and folding angles are inferred. Overhead light housings have rings and guards, with no active light sources.

![B promenade viewed through the diamond panes](views/Gallery14.png)

Compare the [period private promenade photograph](https://commons.wikimedia.org/wiki/File:B515355.jpg) with the [inventory and photographs](https://www.rmstitanicdesign.co.uk/articles/the-private-promenade). The model retains three square 30-inch tables, two 6 ft 6 in settees, five armchairs, five chairs and three reclining chairs per promenade. The pass adds cane bindings and ribs, table aprons and stretchers, twelve socket and bulb assemblies, two perforated heater fronts and four plant holders per side. The small trees are schematic. Positions, weave pattern, mounting hardware and mirrored layout remain provisional. Choose **Whole ship → Gallery** or start at either B boarding entrance with **Shift 1** or **Shift 2**.

## The two profiles

![Same-scale forward and after openings](views/grand14.svg)

[Exhibit 14, sheet 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) shows a broad round end on the Boat Deck forward and a flatter return on A aft. The central steps broaden toward the lower landing. The shell, landing rail paths and walking boundaries share the generated outlines. The tread noses, closed risers, soffits and sloping rails use the same fan geometry. The visitor's elevation varies across each bowed step.

| Model control | Forward | After |
| --- | ---: | ---: |
| Upper opening beyond the base station | 1.46 m | 0.86 m |
| Extra width at the foot on each side | 0.88 m | 0.72 m |
| Centre of first tread beyond its ends | 0.28 m | 0.18 m |
| Outer cap gap at foot | 4.22 m | 3.34 m |

These adjustable fits in `grandCurves` remain estimates. Lower flights repeat the family profile provisionally. The forward 4.22 m measurement spans the central rail. It does not describe one clear walking lane. The [inquiry's 8 ft minimum](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) concerns the effective stair width. A similar total of 2.46 m between the outer caps at the narrow end cannot by itself establish usable clear width after subdivision.

| Forward, A Deck seated | Forward, A Deck standing |
| --- | --- |
| ![Seated](views/G1-seated14.png) | ![Standing](views/G1-standing14.png) |

| Boat Deck looking down [seated](views/G2-seated14.png) or standing | After Grand, A Deck |
| --- | --- |
| ![Forward opening](views/G2-standing14.png) | ![After opening](views/G3-standing14.png) |

![D Deck candelabrum](views/G8-standing14.png)

The [stair descriptions](https://www.encyclopedia-titanica.org/titanic/grand-staircase/) identify the torchbearer and 21-light D fixture. The [comparative account](https://www.titanicpages.com/grandstaircase) includes Olympic photographs. The newels, lamp branches and torchbearer are studies. The casting, allegorical figures around the forward clock, aft landing clock and final ornamental joinery still need closer evidence. The extent of the D centre railing and arrangement of the 21 branches are inferred.

Try **Shift 3** and **Shift 0** to approach the two divided stairs. Both viewpoints start just to port of the central fitting. Move forward, turn outboard on the landing and follow the return. **Shift 4** and **Shift 5** show the two openings from above. On touch devices select the corresponding Grand Staircase in **Viewpoints**.

## Reproduction and checks

Blender 4.5.17 LTS saved and reopened the scene. The 16 GLBs passed validation without errors or warnings. Combined size is 91,020,312 bytes with 1,929,458 triangles. The always-loaded shell has 278,738 triangles. The extra mesh costs about 9.35 MB across all sections relative to study 13. A physical phone performance budget remains unverified.

Desktop Chromium and touch emulation passed the viewer tests. The [route suite](../viewer/check-routes.mjs) sampled 53,080 floor and headroom positions and 424,640 body positions. It checks approach lanes and rejected positions at the caps. The [study checks](../viewer/check-14.mjs) ray-test 168 cable crossings, compare the slab and walking boundaries at 40 positions around the two curved openings and walk both sides of the divided flights at three speeds. To regenerate the diagrams and comparisons after the [normal build](walkthrough.md), run from the repository root.

```sh
node viewer/check-routes.mjs --map
node viewer/check-14.mjs
node viewer/grand-plan.mjs
BROWNE=1 node viewer/test-outfit.mjs Browne
BROWNE=1 ONE_WIRE=1 node viewer/test-outfit.mjs Browne
node viewer/test-outfit.mjs G1 G2 G3 G8 Gallery
```
