# Study 503 · Should the firing floors share one set of parts?

**After the [bunker correction](sprint574.md)** the refreshed register still favours local reuse. With six files required the dictionary costs 2,645 bytes against at most 1,157 bytes saved. At seven or eight files the best shortfall is 172 bytes. The table and diagram below record the original export.

[Visit boiler room 6](https://rmstitanic.app/explore/?start=BOILER6). Its furnace doors repeat across several boiler rooms. We tried storing the common pieces once for all eight files that carry them. **Every shared set cost more to download than it could save against the best file-local alternative.** The explorer keeps its current delivery format.

![Cold cost of each dictionary compared with maximum recoverable savings across eight files](plan-503.svg)

## The comparison

[Study 499](sprint499.md) split the forward firing floors so a cabin visit can skip them. [Study 495](sprint495.md) found that repeated parts within a file offered savings. A common set introduces another download, so we priced whole files again.

| Files required for a template to qualify | Templates | Download | Maximum saving against local | Shortfall |
| --- | ---: | ---: | ---: | ---: |
| 2, 3, 4 or 5 | 19 | 3,880 B | 1,679 B | 2,201 B |
| 6 | 10 | 2,628 B | 1,679 B | 949 B |
| 7 or 8 | 1 | 303 B | 162 B | 141 B |

For each file we allowed a free choice between local copies, shared templates and a mixture. We added **only the positive savings** across all eight files. Every trip using a subset of those files can save at most that much on a first download. The calculation counts one copy of each required file and excludes request headers and decoder code. Repeated eviction or a dictionary retained from a previous visit would change that comparison.

The [two forward viewpoints](sprint499.md) show why the distinction matters. Room 6 alone requires 65,188 bytes of firing equipment, or 63,737 in the local trial. With the full shared set it takes 69,896 bytes cold and 66,016 with the set already cached. The overlap at [room 5](https://rmstitanic.app/explore/?start=BOILER5) takes 138,006 bytes today, 134,221 locally and 143,900 with the full shared set cold. These figures cover the required firing files at rest, excluding the common hold and advance loading.

## What was measured

The [register](https://rmstitanic.app/research/furnace503.csv) records all 56 file and threshold combinations. Each shared template preserves material, normals, winding and index width. The test restores translated vertices with exact corrections for floating-point differences. It rejects overlapping use of the same geometry range and compares every restored byte against the original. File sizes include [Meshopt](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) and [Brotli](https://www.rfc-editor.org/rfc/rfc7932.html) at quality seven.

Run `node viewer/check-503.mjs --browser503` after the local Blender export. The full dictionary occupies 27,768 bytes decoded. Its file-specific reference data adds 101,720 to 207,864 bytes during restoration. Chromium on the Mac mini restored the geometry in 0.1–0.2 ms per file at the median of 20 runs after four warm-ups, at both 1,200 and 390 pixels wide. This measures just the extra reconstruction step, excluding network, initial decompression and rendering. The compact test simulates a mobile layout.

The result applies to the seven tested selection rules and the current geometry. Smaller hand-picked subsets and better local encoding remain open. No historical geometry, movement, picking or collision data changed in this trial.
