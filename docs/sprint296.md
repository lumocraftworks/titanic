# Study 296 · A smaller download for the ship’s shell

The home page and the explorer load the same hull and permanent structure. The [previous Linux build](https://github.com/lumocraftworks/titanic/actions/runs/50217425990) used 8.97 of the 9 MiB gzip limit. That measurement is sensitive to the exporter and compression library. The comparison below uses the same Blender export and compressor for each column.

## Delivery measurements

The test input is the shell at [f3b4692](https://github.com/lumocraftworks/titanic/commit/f3b4692ff46557d1c8240978a0893be00d1c4853), after the [normal packing step](sprint249.md).

| Measurement | Previous | Meshopt |
| --- | ---: | ---: |
| Standalone GLB bytes | 39,856,196 | 24,330,476 |
| Local gzip estimate, bytes | 8,289,305 | 4,572,718 |
| Brotli transfer, bytes | 5,967,279 | 3,685,273 |
| Decoded budget, MiB | 38.01 | 38.01 |
| Triangles | 861,784 | 861,784 |
| Three.js meshes | 507 | 507 |

The first load saves 38% on the Brotli path. These are shell measurements. Other downloads, GPU memory, rendering cost and time to first frame need their own measurements.

## What travels over the network

[EXT_meshopt_compression](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) lets the two viewers expand individual sections of the GLB. Use the [meshoptimizer encoder](https://github.com/zeux/meshoptimizer/tree/v1.1/js) on position and index views of at least 1 KiB. Retain the exact order of individual indices so an observation still identifies the same face. The positions retain their original float bits. A trial encoding all views gave a larger Brotli file than leaving the already packed normals alone.

The [build](../viewer/build.mjs) keeps the ordinary inspection GLB in `dist/form` and writes the delivery copy to `dist/pages/explore`. Both the aerial and walkthrough load that copy through the [Three.js decoder](https://threejs.org/docs/#GLTFLoader). They require WebAssembly for the delivery copy. A browser without native Brotli support requests the standalone GLB. The uncompressed geometry still counts towards the decoded limit. None of the performance thresholds changed.

## Repeat the test

After a Blender export, run `npm run build -- --static`, `node viewer/verify-225.mjs --published` and `node viewer/check-296.mjs`. The generic glTF validator reports the compression extension as unsupported for inspection. The [packer](../viewer/pack-shell.mjs) therefore decodes and compares all 610 compressed views as well as every uncompressed view. The independent loader check compares transforms, materials, positions, normals and exact indices across both scenes.

Serve the assembled Pages folder locally, including the bundled cinematic script. Run `node viewer/test-296.mjs` with the site root and `node viewer/test-228.mjs` with the explorer URL. Check the aerial, promenade, cold 6× and 1× walks and the simulated-transfer retry. Recheck the published revision after deployment. The triangle count is still close to the ceiling. Continue assigning small fixtures to nearby detail files.

## Observed on the staged site

Both clients loaded the 24,330,476-byte standalone file. The cold walk at 6× reached a peak of two pending requests and a longest measured wait of 96 ms. At 1× the longest measured wait was zero. A separate 6× run recovered from the injected HTTP 503. These loopback measurements check the retry path and loading behavior. They do not predict a visitor’s network latency.
