# Smaller downloads for the saloon and three cabin regions

[Walk the starboard dining aisle](https://rmstitanic.app/explore/?start=SALOON418) from just inside the glazed doors. The place settings still occupy their original positions. The four [measured files](spaces/codec418.csv) together fell from 4,198,006 to 1,100,519 bytes with Brotli, a 74% reduction. Visitors save 3.10 MB if they fetch all four once. A shorter walk may load only one.

![Brotli sizes for the dining and service file and three cabin files](plan-418.svg)

## Why encode the files together with their local fittings?

The [shipwide inventory](https://rmstitanic.app/research/reuse.html) flagged repeating parts in Dining25 and the moving RoomLeaf doors. Sharing the same door object at runtime would require independent hinges, handles and feedback targets. Instead each file uses the [existing shell encoder](https://github.com/lumocraftworks/titanic/blob/f53322d82c0b50f71b6498ab79ab1a60cd5e0cbe/viewer/pack-shell.mjs) to compress the position and index streams before Brotli. The viewer already understands [EXT_meshopt_compression](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression).

Each file can still load on its own. This is a separate saving from shared basins, tubs and bed frames. The pre-codec estimates in [study 414](sprint414.md) overlap these files and cannot be added to the measured result. Compare future templates against this smaller baseline.

## What decoding costs

On the Mac mini, Chromium parsed each file six times per format in alternating order. We discarded the first pair and measured median milliseconds for parsing and world matrices with the decoder ready. The narrow test uses mobile emulation on the same CPU. A physical phone may take longer.

| File | Desktop before → after | 390 px before → after | Geometry bytes either way |
| --- | --- | --- | --- |
| Dining and service | 3.7 → 4.8 | 3.2 → 4.9 | 5,564,172 |
| Forward cabins | 3.7 → 6.8 | 4.1 → 6.7 | 10,297,232 |
| Amidships cabins | 2.9 → 5.4 | 2.6 → 5.5 | 10,365,536 |
| After cabins | 2.0 → 3.8 | 1.9 → 3.8 | 6,020,704 |

The memory column counts unique geometry buffers retained by Three.js. It excludes temporary decoder storage, the rest of the JavaScript heap and GPU memory. The build still charges each region for its expanded geometry and triangle count. A smaller download alone does not create rendering headroom.

## Repeat the comparison

Run `node viewer/verify-225.mjs --published` after the static build. It decodes the hosted files, compares every buffer with its inspection copy and checks the complete Brotli sizes. Run `node viewer/test-418.mjs` for the paired measurements, including ordered node names, materials and index counts.

Use `node viewer/test-228.mjs URL --quick --saloon` and `--quick --cabins` separately, then repeat with `--compact`. One walk follows the dining aisle from station 75 to 98 and back toward 77. The other crosses the forward streaming boundary in the C Deck port passage. Both run at 6× and check which files were actually requested.
