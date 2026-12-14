# Asset standards

## Geometry and alignment

- Author at full scale in Blender with metric units and one Blender unit per metre. Use +Y forward, +X starboard, and +Z up. The standard Y-up GLB export maps these to −Z forward, +X starboard, and +Y up in the viewer.
- Record each drawing's original dimension and unit alongside converted values. Establish the project origin at the ship centerline, a documented longitudinal datum, and the documented moulded baseline. Choose the longitudinal datum after comparing the available lines and arrangement sheets. Publish it with the frame and deck coordinates before accepting independent section placement.
- Build the shared reference geometry from calibrated sections, profile, and deck plans. Check scale in both drawing directions with written dimensions. Record any distortion or conflicting measurements. Preserve deck camber and sheer where the evidence shows them.
- Keep one stable ID per compartment or fitting. A section record includes deck and frame range, dependencies, anchor position, source IDs, evidence status, and a collision model or traversal notes. Keep moving parts such as doors separate and set their pivots at the actual hinge or axis.

## Evidence

Assign a status to each important claim, including dimensions, placement, fittings, and finishes. A compartment may contain claims with different statuses.

| Status | Meaning |
| --- | --- |
| Documented | Titanic-specific evidence directly supports the claim for the target configuration. |
| Inferred | Evidence supports a reconstruction through a stated inference, such as a shared builder drawing or a comparable sister-ship fitting. |
| Unresolved | Available evidence is missing, contradictory, or too imprecise to support a decision. |

When sources disagree, record both and explain the chosen interpretation. Compare drawing revisions with dated photographs and survey records when the design and fitted ship may differ. Material and color claims need their own evidence.

## Materials and presentation

- Use physically based materials with consistent real-world texture scale. Keep base color in sRGB and data maps such as roughness, metallic, and normals in linear space. Store editable texture sources and list their origin.
- Calibrate wood, painted steel, brass, and glass under a shared neutral lighting setup. Review finishes at walking distance and in close-up. Keep wear consistent with the completed ship in 1912 and document any choices that rely on inference.
- Inspect silhouettes, bevels, UV seams, texel density, texture orientation, and material response in the browser. Use shared material definitions for recurring finishes and shared meshes for repeated fittings.

## Web export and review

- Export GLB from the editable Blender scene. Keep visual meshes and simplified collision meshes identifiable by stable IDs. Confirm scale, axes, normals, texture paths, and transform behavior in the browser.
- Partition the ship into sections that can load independently. Keep adjoining doors, landings, and stairs aligned as sections load. Check doorway clearance and camera clipping from standing and seated eye height.
- Report export size, texture memory, draw calls, and frame times on a named browser and device for the start view and walking route. Use the first benchmark section to set budgets for later sections.
