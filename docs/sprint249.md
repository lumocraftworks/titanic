# Study 249 · Space for more detailed geometry

## Compare the same ship

The [previous deployment](https://github.com/lumocraftworks/titanic/actions/runs/50173602513) measured 8.97 MiB gzip against the permanent shell's 9 MiB limit. Compare both encodings on one fresh export of studies 250–252. Local gzip estimates vary across Node builds. The Linux deployment remains the release check.

| Local measure | Previous encoding | Packed normals |
|---|---:|---:|
| GLB bytes | 45,290,092 | 39,074,264 |
| Gzip bytes | 8,315,967 | 8,147,379 |
| Brotli bytes, quality 7 | 5,899,565 | 5,862,120 |
| Triangles | 845,754 | 845,754 |

Most of the saving is in the decoded buffer. This does not establish a frame-rate gain or a browser memory ceiling. No streaming limits, view distances, textures or mesh detail changed.

## Method

Follow [Khronos mesh quantization](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_mesh_quantization) for signed normalized 16-bit normals. Pad each three-component vector to eight bytes. Reserve three low bits for compression except at the signed endpoints. Maximum absolute component error is 4/32767 for inputs in [−1,1]. Leave positions and indices byte-identical.

Run `node viewer/check-249.mjs` on the fresh Blender export before the static build and again afterward. The first run compares all normal components with Blender, checks the remaining accessor data byte for byte and loads the result with Three.js. The second checks the packed file and repeat-build stability. Both loaded 1,558,042 normals. The static build validates the GLB, then checks the original transfer and triangle limits. Compare lighting at grazing angles against the full profile and inspect the new lights from inside.
