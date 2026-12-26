# Smaller machinery downloads at the same detail

Jump to [boiler room 6](https://rmstitanic.app/explore/?start=BOILER6), [boiler room 3](https://rmstitanic.app/explore/?start=BOILER3) or the [turbine](https://rmstitanic.app/explore/?start=TUR). Each region can load independently. The three machinery files together now transfer 1,488,860 bytes under Brotli, down from 3,886,585. The saving is 2,397,725 bytes, or 61.7% of these three files.

![Brotli download sizes of the forward, amidships and aft machinery regions](plan-447.svg)

## What stayed the same

The viewer already decodes the [Meshopt glTF extension](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) for the shell. We used that decoder for three more files. Each decoded buffer view must reproduce the same bytes as the existing delivery geometry. This preserves triangle order, face numbers, material owners and the shapes used by the feedback tool. The existing regional limits still apply to the full decoded geometry.

## Why the files stay independent

We compared repeated blocks inside each encoded file and across the three in alphabetical order. Sharing 23 local matches made the total **1,104 bytes larger** after recording how to restore the originals. Allowing references to earlier files saved just **660 bytes** across 63 matches, including local ones. A visitor jumping straight to boiler room 6 would need data from both other regions. We kept the files independent. See the [block trials](spaces/blocks447.csv), [compression register](spaces/codec418.csv) and [earlier lower deck experiment](sprint426.md).

## Browser cost

The table shows milliseconds to parse and assemble a file after fetching it. The first number uses the previous file and the second uses the new one. Each cell reports the median or 95th percentile of 20 runs after four warmups, with the order alternated. Chromium ran at 1,200 and 390 pixels on the Mac mini. The compact profile emulates mobile input. Performance on physical phones remains unmeasured.

| Region | Desktop median | Desktop P95 | Compact median | Compact P95 | Geometry buffers in bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Forward | 1.8 → 3.6 | 2.9 → 3.9 | 1.7 → 3.6 | 2.3 → 4.0 | 5,454,576 |
| Amidships | 3.7 → 6.2 | 5.0 → 6.7 | 3.8 → 6.1 | 5.1 → 6.7 | 7,547,544 |
| Aft | 5.3 → 9.9 | 5.9 → 10.3 | 5.2 → 9.6 | 6.0 → 10.4 | 14,230,952 |

The cost is largest aft. The desktop median rose by 4.6 ms there while the download fell by 1.20 MB. Geometry buffer sizes matched for every pair. These timings exclude network transfer, Brotli decompression and rendering. The memory figures exclude temporary decoder storage and GPU allocations.

## Repeating the comparison

After the static build, run `node viewer/check-418.mjs` for byte comparisons and `node viewer/test-418.mjs --hold` for the paired measurements. Run `node viewer/test-228.mjs URL --quick --machinery` with the explorer URL and repeat with `--compact`. Each test starts a fresh page for each region, walks forward at 6× and checks the loaded machinery file and copied diagnostics. The three walks are separate and make no claim about a continuous crossing of the watertight bulkheads.
