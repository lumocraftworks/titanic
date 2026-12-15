# Exterior study 05 · cargo handling and exposed services

[Study 10](sprint10.md) updates the stewards’ stair station, officers’ roof access, covered C promenades and stern frame.

[Editable scene](../exterior/Fittings.blend) · [Generator](../exterior/fittings.py) · [Route study](raised-decks.md) · [Viewer](walkthrough.md)

## Crane evidence and placement

The 1911 [Shipbuilder electrical equipment chapter, Electric Cargo Cranes and fig. 129](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) gives maker, capacity, radius and pulley height. [Bob Read's crane study, figs. 1 and 2](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Crane-article.pdf) shows the jib heel, sheaves, stays, driver's position on the left looking along the jib and features of the base. The [court exhibit, sheet 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) locates the crane circles, swing arcs and hatchways.

| Pair | Deck | Capacity per crane | Radius / deck to pulley centre | Trial centre (absolute X, s), m |
| --- | --- | ---: | ---: | ---: |
| 3 | Forward well C | 2½ tons | 27 / 29 ft | 7.04, 12.95 |
| 4 | A aft | 1½ tons | 21 / 20 ft | 11.36, 169.24 |
| 5 | After well C | 2½ tons | 28 / 27 ft | 7.86, 184.97 |
| 6 | Poop B | 2½ tons | 29 / 26 ft | 7.55, 202.45 |

The source pairs the two aft radii and heights in order. Assignment to 5 and 6 follows their listing and remains provisional. Slew headings show an outward inspection pose within the apparent arcs, with short suspended hooks. Pedestal profiles, mast and platform proportions, flange sizes, rigging thickness, access covers, handles and fastener count are inferred. No internal drive or moving mechanism is claimed.

On the C row, the forward bases lie about 280 px off centre and 95 px forward of the B break at roughly 41 px/m. The prior cylinders at X ±8.25 and s 14.25 encroached on the wall. New foundations use local deck height and stay upright independently of sheer. The radii, angles and positions are in [controls.json](../exterior/controls.json). Each record gives hold number, level, s, absolute X, pedestal radius, reach and height in feet, degrees from aft toward outboard and the detail section. A resident silhouette and a separately loaded set of mechanical details share one local frame.

## Forward crew landing

The [reproduced amended enclosure plan](https://titanic-cad-plans.website/wp-content/uploads/2025/03/Crew-Stairway-article.pdf#page=2) shows the February 1912 annotation. Read discusses a 31 inch opening and 27 inch clear width with a sliding door. Use 31 inches (0.7874 m) between jambs in the open inspection model, centred at s 24.55 on both sides, replacing the generic 1.10 m gap. This tests a proposed dimension. The presence, type and exact dimensions of the door remain unresolved.

## Yard references and what changed

The [National Museums NI archive](https://www.nationalmuseumsni.org/collections/hw-archive) has digitised designs for all three sisters. High-resolution files are available by request for a fee. The following observations come from published reproductions. No full yard set was acquired and no external image is included. The [archive enquiry](archive-request.md) remains a draft.

* [Boat Deck iron plan detail, figure 1](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic-stairway-article.pdf#page=1). The Olympic sheet carries a stair opening annotation for 401 at frame 26. The visible date looks like 26/9/11, while Read gives September 9. Check the master before relying on the day. The two 4 ft 3 in marks either side of the centreline give 8 ft 6 in (2.5908 m) across the ship. The prior opening measured 2.84 m. Use a provisional 3 ft fore-and-aft width by comparison with the adjacent 5 ft grid dimension. The longitudinal registration at s 117.45 still follows the court exhibit. The cutout does not settle tread pitch or nosing.
* [Olympic refit photograph, figure 2 and interpretation, figure 7](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic-stairway-article.pdf#page=2). The arch, reduced vent, pantry hoist access panel and guardrail are inferences from another ship. The starboard end stays open for inspection. The model represents the access panel as a fixture, with no passage behind it.
* [Boat Deck blueprint scan](https://commons.wikimedia.org/wiki/File:Titanic_Boat_Deck_plan_with_lifeboats.png). This reproduction has added boat markings and uncertain date. The aft smoking-room roof spans about 390 by 332 pixels on the 3000 px copy. Its proportions and four short end stair groups agree with the current 20.1 by 16.9 m envelope. At the lounge roof the fore steps are offset while the aft pair run across the ship. Kept those connections. No colour overlays used for boat placement.
* [Pumping plans and photographs, figures 1–10](https://www.titanic-cad-plans.website/wp-content/uploads/2023/06/An-Analysis-of-the-Layout-of-Water-Pipes-on-Titanic.pdf). Compare Olympic's outer loops with Titanic's port group in the two detail extracts on PDF page 8. The drawings are hydraulic schematics. Position and shape come from the photographs and Read's interpretation. The [funnel exterior study](https://titanic-cad-plans.website/wp-content/uploads/2026/08/Exterior-of-Funnels.pdf#page=11) estimates a 15 in aft steam escape. This pass models the third funnel only. Figures 6–8 distinguish pipe bores from insulated sizes. Each waterLoops row gives X centre, bend radius and top height above the casing in metres, lagged outside diameter in inches and clearance parameter in metres. The aft escape and nested water pipes follow the funnel rake. Return bends, clamps, insulation, roof penetrations and the simplified starboard return are estimates. The assembly is an exterior envelope, without internal plumbing.
* Court exhibit B and C show the centreline poop winch and two beside the bunker hatch. The simplified drum, shaft and enclosure shapes use the period description of enclosed electric winches. The aft-well winch remains a block. The walking line now passes beside the new poop winch.

## Repeatable fixture workflow

1. Register the photograph against three or more stable landmarks in the same revision. Record hard dimensions and leave uncertain geometry adjustable. Compare at least one second angle where possible.
2. Author one full-size assembly in its own coordinate system. Place variants from the control table. Keep the pivot, anchors and operating clearance distinct from the visible mechanism. Check inclined surfaces against gravity.
3. Retain the silhouette in the shared shell. Stream small parts by section. For repeated fittings with identical geometry, consider [Three.js instancing](https://threejs.org/docs/pages/InstancedMesh.html) after profiling. Current export batches by section and material.
4. Check the linked views at both eye heights, then measure the exported parts and rerun routes before committing. Later, use [mesh baking](https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/baking/how-to-bake-mesh-maps) for tiny surface relief. Keep walkable geometry, gaps, hooks, railings and important silhouettes in the mesh. No baking, texture or lighting pass in this study.

[Standing](views/forward.png) · [Seated](views/seated.png) · [Forward pair](views/Cranes.png) · [Pipe loops](views/Pipes.png) · [Stair cover](views/Cover.png)

After the normal build, run `node viewer/check-fittings.mjs`, `node viewer/check-routes.mjs`, `node viewer/test-fittings.mjs` and `node viewer/test-touch.mjs`. The last two accept a server URL. Checks on the Mini found all eight sheave centres inside their exported wheel meshes and a minimum of 2.09 m from the continuous stair ramp to the arch along three sampled tracks. This is a model check, not a measurement of the real ship. The walking checks used 8,330 sample positions. All seven GLBs passed validation. Codex generated the geometry, code and viewer captures.
