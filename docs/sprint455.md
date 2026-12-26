# Smaller downloads for twelve F Deck cabin bays

[Walk the aft second-class branches](https://rmstitanic.app/explore/?start=FROOMS). Individual cabin groups can load as you approach them. Across the twelve measured files the browser now receives 438,132 bytes under Brotli, down from 1,822,347. That saves **1,384,215 bytes, or 76.0%**. Each walk needs only a subset.

![Paired bars showing Brotli transfer sizes for each F Deck bay in order of bytes saved](plan-455.svg)

## Preserving detail and independence

The [Meshopt extension](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) uses the same decoder as the hull. The comparison starts after normal packing. It checks the decoded buffer views byte for byte so that feedback face numbers, triangle order and furniture shapes survive the change. These files carry existing cabin furnishings. The forward watch changes in [452](sprint452.md), [453](sprint453.md) and [454](sprint454.md) load separately.

| Region and bay numbers | Before in bytes | After in bytes |
| --- | ---: | ---: |
| Forward 1–4 | 697,220 | 165,473 |
| Amidships 7–8 | 114,639 | 30,130 |
| Aft 15–20 | 1,010,488 | 242,529 |

The [block comparison](spaces/blocks455.csv) found seven repeated blocks inside files. Restoring them from references cost 148 additional bytes after compression. A second trial allowed matches with earlier files in alphabetical order. The 36 matches together saved 1,845 bytes if all dependencies were present. Forward bay 3 alone would need two aft files for a further saving of 130 bytes. We kept every bay independent. The [register](spaces/codec418.csv) lists the actual savings separately from unadopted trials.

## Browser checks

Run `node viewer/test-418.mjs --cabins455` after the static build. Chromium alternates the two versions for 20 pairs after four warmups at each width. The measurements include parsing and scene assembly after fetch. They exclude network time and GPU allocations. The 390 px profile emulates a touch browser on the Mac mini. Performance on a physical phone remains unmeasured.

| Bay | Desktop median ms | Desktop P95 ms | Compact median ms | Compact P95 ms | Geometry bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Forward 1 | 0.4 → 0.5 | 0.6 → 0.8 | 0.4 → 0.6 | 0.5 → 0.9 | 418,424 |
| Forward 2 | 0.7 → 1.3 | 0.8 → 1.4 | 0.7 → 1.3 | 0.9 → 1.5 | 1,660,640 |
| Forward 3 | 0.7 → 1.4 | 0.8 → 1.6 | 0.7 → 1.4 | 0.8 → 1.5 | 2,173,312 |
| Forward 4 | 0.3 → 0.6 | 0.5 → 0.7 | 0.3 → 0.6 | 0.4 → 0.7 | 673,504 |
| Amidships 7 | 0.3 → 0.6 | 0.4 → 0.7 | 0.3 → 0.5 | 0.4 → 0.6 | 702,240 |
| Amidships 8 | 0.2 → 0.2 | 0.2 → 0.3 | 0.1 → 0.2 | 0.2 → 0.2 | 140,160 |
| Aft 15 | 0.3 → 0.5 | 0.3 → 0.6 | 0.3 → 0.5 | 0.4 → 0.6 | 537,952 |
| Aft 16 | 0.6 → 1.1 | 0.7 → 1.2 | 0.6 → 1.1 | 0.6 → 1.2 | 1,750,912 |
| Aft 17 | 0.4 → 0.8 | 0.5 → 0.9 | 0.4 → 0.8 | 0.5 → 1.1 | 1,207,824 |
| Aft 18 | 0.5 → 1.1 | 0.7 → 1.2 | 0.6 → 1.1 | 0.7 → 1.3 | 1,785,176 |
| Aft 19 | 0.5 → 1.0 | 0.6 → 1.1 | 0.5 → 1.0 | 0.7 → 1.0 | 1,511,064 |
| Aft 20 | 0.3 → 0.5 | 0.4 → 0.5 | 0.3 → 0.4 | 0.4 → 0.6 | 537,952 |

The new files trade extra decoding time for lower transfer size. Geometry buffers stay at 13,099,160 bytes if all twelve bays are retained. The browser normally releases distant bays. The test also compares mesh names, materials and index counts. To check streaming at 6× use `node viewer/test-228.mjs --quick --aft` and repeat with `--compact` against the packaged viewer.
