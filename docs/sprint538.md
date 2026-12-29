# Repeating parts in C Deck doors

Open a cabin door and its hinges, handle and panel have to move together. [The door builder](../exterior/doors29.py) groups the C Deck leaves in three regional files. We tested whether the same small shape could be sent once and reused across regions while keeping every door independently operable.

![Compressed size of the three room files as delivered, with local reuse, and with selected embedded shapes](plan-538.svg)

## Recheck with the [C Deck landing doors](sprint634.md)

The two-shape selection now saves 142 bytes aft and 4,284 by the bridge. After the 269-byte download, that leaves 4,157 bytes across both regions. Visiting the aft cabins alone would cost 127 bytes more. The figures below record the original trial.

## Where the savings came from

The best shared download saved 4,133 bytes across the three files compared with the local trial in [study 537](sprint537.md). Two different selections tied. A 152-byte shape helped only the bridge region. A 270-byte pair helped both the bridge and aft regions. The simpler choice for a visitor is to keep each region independent. Picking a different shape inside each file saved **4,425 bytes** against the same local trial.

| Region | Current bytes | Local trial | Selected shape inside file | Additional saving |
| --- | ---: | ---: | ---: | ---: |
| Aft | 240,727 | 236,924 | 236,906 | 18 |
| Amidships | 312,984 | 309,312 | 309,060 | 252 |
| Bridge | 426,207 | 419,358 | 415,203 | 4,155 |
| Total | 979,918 | 965,594 | 961,169 | 4,425 |

A cold visit to just the bridge would save about 11 kB against the current download. The two other regions would contribute nothing to that visit. These are offline experiments. The viewer still uses the current files.

## Checking the cost of restoration

Run `node viewer/check-503.mjs --room538 --browser538` after the whole-file survey. The [measurements](room538.csv) use the same [mesh compression](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) and [Brotli](https://www.rfc-editor.org/rfc/rfc7932.html) settings as the local trial. We tested the empty control, all 47 individual shapes, the full set, the 13 shapes found in every file and each pair containing the strongest individual shape. That makes 96 selections and 288 file comparisons. Other combinations remain untested.

In Chromium, restoration of the selected embedded layouts needed 1,002,024 to 2,552,680 bytes of working references per file, a shape of 552 to 1,128 bytes and a destination buffer. At 390 and 1,200 pixels wide, the 95th percentile of 20 timed restorations was at most 3.0 ms per selected file in this run. This excludes network time, scene construction and drawing. The memory cost is substantial beside the small transfer saving.

Restoration reproduced every original byte, including vertex positions, indices, normals and object metadata. A production change would still require testing door selection, hinges, collision, culling, feedback IDs and peak memory in the streamed viewer.
