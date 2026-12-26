# Reducing upper deck downloads

[Explore the amidships passage](https://rmstitanic.app/explore/?start=BMID) or [look along A Deck](https://rmstitanic.app/explore/?start=M). The explorer requests different files at each height. The browser can decode each one independently, including when it has evicted the neighbouring region.

![Compressed transfer for seven bridge, amidships and after files, with bytes saved per file](plan-467.svg)

## What the file comparison measures

Seven files without shared fixture dependencies shrank from **5,459,978 to 2,406,807 Brotli bytes** with [Meshopt compression](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression). This 55.9% saving applies when all seven files are requested. It excludes headers, shell, fine details and other packs. No room positions, materials, collision rules, visibility limits or triangle counts change in this trial.

The [independent reuse trial](spaces/blocks467.csv) then tested replacing identical sections of encoded data with references. There were 63 local matches, saving only 129 bytes in total. Allowing references between files raised that to 96 matches and 378 bytes saved. A bridge file could then require both an amidships file and an after file. The delivered files omit these dependencies. Only the first saving counts in the [compression register](spaces/codec418.csv).

The [shipwide inventory](spaces/reuse414.csv) still points to cabin components and moving door leaves. Its family estimates precede delivery compression. Do not add those estimates to the measured savings. Preserve leaf motion, face picking and the individual cabin variants when testing future sharing. The large fine-detail files need a separate test because their current delivery path differs.

## Reproduction

After the static build run `node viewer/check-426.mjs`, `node viewer/check-467.mjs` and `node viewer/test-418.mjs --upper467`. The first reconstructs the data byte for byte after each reuse trial. The second compares both registers. The last verifies the decoded buffers and compares browser node counts and buffer sizes with the original packs. Each Chromium profile alternates the two parse orders with four warm-ups and 20 measured runs. The 390 px touch viewport simulates a phone on desktop hardware. Timings exclude network transfer, GPU upload and rendering.

| File | Desktop median ms | Desktop p95 ms | Narrow median ms | Narrow p95 ms |
|---|---:|---:|---:|---:|
| after-deck-main | 1.3 → 3.2 | 1.9 → 3.7 | 1.5 → 3.4 | 1.8 → 3.6 |
| after-deck-prom | 1.3 → 3.0 | 1.6 → 3.1 | 1.5 → 3.1 | 2.0 → 3.3 |
| amidships-deck-weather | 1.7 → 3.6 | 2.6 → 4.1 | 1.9 → 3.8 | 2.3 → 4.3 |
| amidships-deck-upper | 1.1 → 2.6 | 1.3 → 2.8 | 1.2 → 2.6 | 1.3 → 3.0 |
| amidships-deck-lounge | 0.7 → 1.8 | 0.8 → 2.0 | 0.7 → 1.8 | 0.9 → 1.9 |
| bridge-deck-main | 1.2 → 2.6 | 1.8 → 2.7 | 1.3 → 2.7 | 1.6 → 2.9 |
| bridge-deck-weather | 2.8 → 4.6 | 3.5 → 5.2 | 2.9 → 4.8 | 3.3 → 5.3 |

The arrows compare parsing before and after encoding. All seven cost more CPU time. The largest individual 95th percentile was 5.3 ms in the narrow viewport. Several files can arrive together. Run `node viewer/test-228.mjs URL --quick --amidships` and repeat with `--compact` to check required files while crossing the accommodation at 6×. The separate `--crossing` route tests F Deck laterally in both directions.
