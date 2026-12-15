# Forecastle and forward well · volume study

Open [forecastle.blend](forecastle.blend). Frames 1 and 2 look aft from the bow. Frames 3 and 4 look forward from the starboard side of the well. Frame 5 is the overview. Each pair uses one position, direction and 22 mm lens with eye heights of 1.15 and 1.65 m above the actual mesh. These are review choices. The seated view has no chair.

## Adjustments

Edit [dimensions.json](dimensions.json) in metres, then run the command below from the repository root. This regenerates the scene and images, overwriting the generated files. Save manual changes in a separate blend file first. Omit the final two arguments to skip rendering. The Blender text block is a snapshot of the settings used.

```sh
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python-exit-code 1 -P blockout/build.py -- --render-views
```

[Plan controls and sources](../docs/forecastle.md) supply the break, centreline, 38.10 m run, approximate 15.24 m well and scan widths. +Y forward, +X starboard, +Z up. The local origin is B Deck centreline at the break. Length and width controls rescale the B outline. Object positions and camera XY are absolute metres, so recheck their fit after resizing.

## Assumptions to review

- The C surface sits 2.75 m below B at the break. B rises quadratically by 1.15 m toward the stem. Both surfaces fall 0.22 m from the centre to the B break edge on a parabola. The C surface has no longitudinal rise. These are trial values pending sections and frame offsets.
- Teal boxes mark hatch envelopes. No. 2 retains its 5 m input length but stops at the break, reducing its displayed length to 4.8 m. The top faces represent closed covers. Orange cylinders mark possible capstan volumes. Colours, heights, diameters and rail guides are visual aids.
- Paired stair proxies use the inferred 1.8 m run and 1.1 m width. The 13 steps are illustrative. No claim of route clearance, accessibility or collision testing. No doors or below-deck openings have been cut.
- The aft wall ends the study. The vertical dark skirt and sea plane provide context only. They do not establish hull form, waterline or freeboard. No historical finishes or detailed fittings are included.

Codex generated the Blender Python, scene and Cycles previews for human review. No archival images are embedded.
