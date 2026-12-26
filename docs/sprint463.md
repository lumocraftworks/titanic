# Dividing the stern by height

[Walk the F Deck stern alley](https://rmstitanic.app/explore/?start=FSTERN). The shell, external fittings and working doors stay in view as the explorer requests interior objects by height.

![Stern delivery before and after splitting, with the contribution from each of the four independent files](plan-463.svg)

## What changed

[Study 459](sprint459.md) found a substantial saving from compressing the whole stern but measured a 16.8 ms desktop parse at the 95th percentile. This trial keeps each Blender object whole. Every deck gets the main file. Only nearby cabin, lower and hold groups are requested on board. The whole-ship view still uses all four.

| File | Triangles | Brotli bytes after encoding |
|---|---:|---:|
| Main | 205,160 | 810,255 |
| Cabins | 111,724 | 222,822 |
| Lower | 95,192 | 128,357 |
| Hold | 33,088 | 126,343 |

The former single file used 3,322,202 bytes. Splitting and packing normals brings that to 3,111,680 bytes. [Meshopt compression](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) brings the total to 1,287,777 bytes, **61.2% below the original**. These are file bytes, excluding request headers. Only the second saving of 1,823,903 bytes belongs in the compression register.

The [reuse trial](spaces/blocks463.csv) found 16 repeats within the files but referencing them cost 1,051 additional bytes. Even 27 matches with dependencies across files cost 893 extra bytes. The four files stay independent.

## Checks

Run `node viewer/check-463.mjs` on the Blender export. It compares all 283 objects, transforms, materials, vertex data at delivery precision and index order with the unsplit reference. The weighted peak for an onboard height is 412,076 of 445,164 triangles, within the 750,000 regional limit. The split changes no historical dimensions.

Run `node viewer/test-418.mjs --stern463` after a static build. Each profile uses four warm-ups then 20 timed samples per path in Chromium. These measurements isolate parsing with a warm decoder. They exclude downloads and rendering. The narrow viewport is a desktop simulation.

| File | Desktop median ms | Desktop p95 ms | Narrow median ms | Narrow p95 ms |
|---|---:|---:|---:|---:|
| Main | 3.2 → 6.4 | 4.7 → 7.1 | 3.3 → 6.4 | 5.0 → 6.9 |
| Cabins | 1.3 → 2.9 | 1.7 → 3.1 | 1.5 → 2.9 | 1.9 → 3.3 |
| Lower | 1.3 → 2.6 | 1.5 → 2.9 | 1.3 → 2.5 | 1.4 → 2.8 |
| Hold | 0.5 → 0.9 | 0.6 → 1.1 | 0.5 → 0.9 | 0.6 → 1.0 |

Each cell compares the normal-packed file with its compressed counterpart. Compression still costs CPU time. The largest individual desktop parse at p95 falls from 16.8 ms in the unsplit trial to 7.1 ms. Several files can still finish together. Use `node viewer/test-228.mjs URL --quick --stern` and repeat with `--compact` to test the alley out and back at 6×.
