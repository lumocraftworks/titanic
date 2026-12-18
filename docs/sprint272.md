# Study 272 · Smaller deck downloads and rotating door normals

The hosted viewer uses the [shell conversion from study 249](sprint249.md) for the 16 deck files spanning the bridge, amidships and after regions. Each normal has three signed normalized 16-bit components with padding to eight bytes. The [glTF quantization extension](https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_mesh_quantization/README.md) defines that representation. Positions, triangle indices, deck boundaries, material assignments and all texture settings stay unchanged.

## Same geometry measured twice

Local comparison of the same Blender export before and after normal packing, refreshed after [study 273](sprint273.md). The original 16 files total 192,001,272 bytes and the packed files total 164,427,800 bytes. A visitor loads a subset. The regional figures below are peak sums for the deck pieces selected at one eye height, in MiB. Gzip is the build budget estimate. The deployed transfer size also depends on compression and caching.

| Region | Decoded before | Decoded after | Gzip before | Gzip after |
| --- | ---: | ---: | ---: | ---: |
| Bridge | 41.37 | 35.42 | 7.69 | 7.04 |
| Amidships | 43.19 | 36.99 | 7.83 | 7.19 |
| After | 48.34 | 41.39 | 8.85 | 8.18 |

The after region still peaks at 992,728 triangles against a limit of 1,050,000. The same triangle, decoded size and gzip limits apply. This change saves memory and transfer bytes. It does not establish a frame-rate improvement.

## Verification

Run `node viewer/check-272.mjs` immediately after the Blender export and again after `npm run build -- --static`. The first run compares all non-normal buffers byte for byte and bounds the component error of 6,908,432 normals. The second checks repeat conversion and [Three.js buffer attribute](https://threejs.org/docs/#BufferAttribute) loading. Check 77 separately matches each region against its unsplit export.

A rounded vector can be slightly longer than one. At a rotation maximum, a component stored in a signed short could therefore wrap and reverse the shading on a moving door. The door update now limits those rotated components to the signed normalized range. A 45° test uses an overlength diagonal and checks the resulting direction.
