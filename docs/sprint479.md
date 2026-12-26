# Streaming the optional details

[Inspect the forecastle](https://rmstitanic.app/explore/?start=3) or [enter the stern passage](https://rmstitanic.app/explore/?start=FSTERN). Optional geometry loads at low priority. The original distance thresholds, regional triangle ceilings and feedback face order stay in force.

![Equal-quality Brotli comparison of the six fine-detail files, with the two largest trials marked as deferred](plan-479.svg)

## What ships

All 27 optional files now have Brotli sidecars. The browser can request the plain GLB if it cannot use Brotli or if that request fails. Four fine-detail files also use [Meshopt](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression). They preserve the original floating-point normals and index order. Loading all four would cost 1,678,519 bytes after Brotli, down from 3,827,857 at the same quality. The other 23 files use their previous GLBs inside the new sidecars.

The [optional file register](spaces/fine479.csv) compares gzip and Brotli on the same files. For the entire optional set, gzip at level 6 measures 27,137,282 bytes, Brotli at quality 7 measures 18,301,881 before Meshopt, and the selected sidecars total 16,152,543. These are controlled comparisons. Actual transfer depends on browser support, server headers, caching and which details come into range.

The [repeated data trial](spaces/blocks479.csv) found 79 local matches worth 307 bytes. Across all four files, 111 matches could save 3,425 bytes. A dependency from the forward well to the stern would cost more to fetch than the savings. The four packs stay independent.

## Why defer two files?

In a separate warm-decoder trial, the after region reached 15.4 ms at the 95th percentile on a 390 px touch profile, and the bridge reached 16.0 ms at 1200 px. A single parse could take almost an entire 60 Hz frame before rendering. Both retain their existing encoding pending smaller independently loaded groups.

## Reproduction

Run `node viewer/check-479.mjs` for six buffer round trips and the optional register. After a static build, `node viewer/verify-225.mjs --published` checks the entire set of GLBs and sidecars. Run `node viewer/test-418.mjs --fine479` for the four selected files. Chromium alternates parsing order for four warm-ups and 20 measured pairs. These timings exclude transfer and rendering. The compact profile uses touch emulation on a desktop.

| File | Desktop median ms | Desktop p95 ms | Narrow median ms | Narrow p95 ms |
|---|---:|---:|---:|---:|
| fine-bow | 1.7 → 2.9 | 2.6 → 3.2 | 1.7 → 2.9 | 2.5 → 3.2 |
| fine-well | 1.4 → 2.3 | 1.7 → 2.6 | 1.3 → 2.3 | 2.1 → 2.6 |
| fine-stern | 2.9 → 5.2 | 3.5 → 5.7 | 3.0 → 5.3 | 3.6 → 5.6 |
| fine-amidships | 4.9 → 8.8 | 6.0 → 9.5 | 4.7 → 8.9 | 5.6 → 9.2 |

Each pair shows the original file followed by its encoded counterpart. For walking checks, run `node viewer/test-228.mjs URL --quick --court` and repeat with `--stern` in place of `--court`. Add `--compact` to each for the narrow profile. These four 6× walks used the GLB path because the test Chromium lacks native Brotli streams. All four finished without a streaming failure.

To test recovery on the static build, run `node viewer/test-228.mjs URL --quick --stern --fine-fault`. This profile alone supplies Node’s Brotli decoder when necessary. The test returns a simulated 503 for the stern sidecar, checks that diagnostics record that failure and requires a successful GLB response and a loaded stern group. This verifies fallback logic, leaving native Brotli timing on physical phones unmeasured.
