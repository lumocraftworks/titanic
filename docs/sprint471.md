# Nineteen smaller regional downloads

[Start in the B Deck forward passage](https://rmstitanic.app/explore/?start=BGRAND). Its upper deck file is now 140,182 bytes over the wire. The nearby bathroom fittings remain in three separate files, so visiting one part of the passage need not fetch every fitting.

![Nineteen regional downloads ranked by savings. The after weather deck and service files account for the two largest reductions.](plan-471.svg)

## Transfer and reuse

Among the remaining deck files served with Brotli, these nineteen do not depend on shared fixture assembly. Their combined transfer fell from **2,799,093 to 1,141,534 bytes** after [Meshopt encoding](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression). The 59.2% reduction applies to these files together. A walk usually requests a subset. The figures exclude request headers.

The [reuse experiment](spaces/blocks471.csv) found 38 identical sections within files. Replacing them with references added 433 bytes. With cross-file reuse, 65 matches saved 2,337 bytes, about 0.2% of the encoded total. A dependency on files at the opposite end of the ship would quickly cost more. The viewer can still load and evict all nineteen independently.

## How to check

Run `node viewer/check-426.mjs` and `node viewer/check-471.mjs` for the reversible sharing trial and comparison with the [file register](spaces/codec418.csv). After a static build, `node viewer/test-418.mjs --regional471` checks decoded buffers and compares the loaded mesh records. It alternates parse order for four warm-up pairs followed by 20 measured pairs. Timings exclude network requests and GPU rendering. The 390 px profile uses touch emulation on desktop hardware.

The next group has shared fittings. Before adding compression there, compare restored geometries and the face numbers returned when a visitor selects a basin or wardrobe. Separate fine-detail files remain outstanding.

## Browser measurements

The arrows show parsing time before and after encoding. The slowest file at the 95th percentile was the after weather deck at 3.4 ms in the narrow profile. Several files can still arrive together.

| File | Desktop median ms | Desktop p95 ms | Narrow median ms | Narrow p95 ms |
|---|---:|---:|---:|---:|
| bridge-deck-upper | 1.1 → 1.9 | 1.4 → 2.1 | 1.1 → 1.9 | 1.4 → 2.2 |
| amidships-deck-main | 0.5 → 1.1 | 0.8 → 1.2 | 0.6 → 1.1 | 0.7 → 1.3 |
| amidships-deck-gym | 0.4 → 0.6 | 0.5 → 0.7 | 0.4 → 0.6 | 0.4 → 0.7 |
| amidships-deck-prom | 0.5 → 1.0 | 0.6 → 1.2 | 0.5 → 1.0 | 0.6 → 1.1 |
| after-deck-weather | 1.8 → 3.0 | 2.5 → 3.3 | 1.8 → 3.0 | 2.5 → 3.4 |
| after-deck-service | 1.8 → 2.3 | 2.0 → 2.5 | 1.8 → 2.3 | 2.0 → 2.4 |
| bridge-deck-fit-bath4 | 0.2 → 0.5 | 0.4 → 0.6 | 0.2 → 0.5 | 0.3 → 0.6 |
| bridge-deck-fit-bath5 | 0.2 → 0.4 | 0.3 → 0.4 | 0.2 → 0.4 | 0.3 → 0.4 |
| bridge-deck-fit-bath6 | 0.1 → 0.2 | 0.2 → 0.3 | 0.1 → 0.2 | 0.2 → 0.3 |
| bridge-deck-fit-t3 | 0.2 → 0.4 | 0.4 → 0.5 | 0.2 → 0.4 | 0.4 → 0.5 |
| bridge-deck-fit-t4 | 0.3 → 0.6 | 0.4 → 0.8 | 0.3 → 0.5 | 0.5 → 0.6 |
| bridge-deck-fit-t5 | 0.1 → 0.2 | 0.2 → 0.3 | 0.1 → 0.2 | 0.2 → 0.3 |
| amidships-deck-fit-b13 | 0.2 → 0.3 | 0.2 → 0.4 | 0.1 → 0.3 | 0.2 → 0.4 |
| amidships-deck-fit-b14 | 0.1 → 0.3 | 0.3 → 0.3 | 0.1 → 0.3 | 0.2 → 0.4 |
| amidships-deck-fit-b15 | 0.2 → 0.4 | 0.2 → 0.4 | 0.1 → 0.3 | 0.3 → 0.5 |
| amidships-deck-fit-c10 | 0.1 → 0.2 | 0.2 → 0.3 | 0.1 → 0.2 | 0.2 → 0.3 |
| amidships-deck-fit-c11 | 0.2 → 0.4 | 0.3 → 0.6 | 0.2 → 0.3 | 0.2 → 0.5 |
| after-deck-fit-g19 | 0.2 → 0.2 | 0.2 → 0.3 | 0.1 → 0.2 | 0.2 → 0.4 |
| after-deck-fit-g20 | 0.2 → 0.4 | 0.3 → 0.4 | 0.2 → 0.4 | 0.3 → 0.4 |

To repeat the streaming tests, run `node viewer/test-228.mjs URL --quick --bridge` and `node viewer/test-228.mjs URL --quick --g-crossing`. Repeat both with `--compact` for the seated touch profile. These check the required files at 6× on a long walk through the bridge region and on the short crossing beside No. 2 hatch.
