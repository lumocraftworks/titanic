# Smaller lower-deck downloads without borrowing from adjacent rooms

[Walk aft on E Deck](https://rmstitanic.app/explore/?start=LANE426) or [visit the firing floor of boiler room 3](https://rmstitanic.app/explore/?start=BOILER3). The viewer can still load the next set of berths or furnace fronts independently. Across the 24 files examined here, a complete download with Brotli fell from 3,282,393 to 1,293,838 bytes. A walk only needs a subset.

![Download sizes for three groups, followed by the cost of two additional sharing trials](plan-426.svg)

[Study 430](sprint430.md) retired one forward fitting file when the numbered E Deck cabins replaced that provisional room. The figures below record the original 24-file comparison. The live register follows the current export.

## What is in the viewer

These files use the [same position and index encoding as the dining saloon](sprint418.md). The [compression extension](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) preserves the order of the original triangles. The build checks every decoded buffer against the inspection file so a door can still move independently and a feedback note can still identify its face. Collision and visibility boundaries stay in place.

| Group | Files | Before, bytes | After, bytes | Saved, bytes |
| --- | ---: | ---: | ---: | ---: |
| Lower structures and doors | 3 | 1,608,129 | 586,337 | 1,021,792 |
| E Deck fittings | 15 | 937,605 | 391,131 | 546,474 |
| Furnace fittings | 6 | 736,659 | 316,370 | 420,289 |

These figures compare whole GLBs with Brotli quality 7 on both sides. We still budget for the full decoded geometry. The [live register](https://rmstitanic.app/research/reuse.html) updates after later exports.

## Browser cost

Chromium on the Mac mini retained 21,576,204 bytes of geometry buffers across the 24 models in either format. This is the sum for all files considered separately. A walk streams a subset. The measurement excludes temporary decoding space, other JavaScript objects and GPU memory.

Each file was parsed once for warmup and five more times per format with alternating order. At 1200 px the sum of per-file median assembly times rose from 10.1 to 17.3 ms. At 390 px with touch emulation it rose from 10.0 to 17.5 ms. The largest single median was 3.2 ms. These times cover parsing and world matrices on the same desktop CPU. They exclude transfer, drawing and the initial decoder startup. A physical phone may take longer.

## When copying costs less than sharing

A furnace door can share an index sequence with its neighbour even if their positions differ. We tried replacing identical blocks of at least 128 bytes with references. Each reference records the destination offset, length, source file and source offset in 16 bytes. A four-byte count precedes the references in a changed file. The trial rebuilds each complete file and requires identical bytes.

* **Inside each file**, the 14 matching blocks cost 348 additional bytes after compression. Brotli already handles much of this repetition.
* **Across files**, 201 matches including the internal copies saved another 19,767 bytes in an ideal cache. We sorted filenames alphabetically and assumed earlier files were available. For example, the forward lower structure would depend on nine other files to save just 535 bytes. Visitors can arrive there first.

Neither reference scheme is in the viewer. The second trial assumes a particular loading order and excludes cache management and extra downloads. It is an alternative to the first trial. The [comparison ledger](spaces/blocks426.csv) records each dependency. More complex repeated assemblies may still benefit from shared templates like the [washstands](sprint395.md).

## Repeat the measurements

Run `node viewer/reuse414.mjs --write414` after export to update the whole-ship register, including the two additional trials. Run `node viewer/check-426.mjs` to compare the 24 files against the saved ledger. After a static build run `node viewer/verify-225.mjs --published` and `node viewer/test-418.mjs`. The first checks the release files. The second compares browser assembly time and retained geometry buffers for both formats.

Run `node viewer/test-228.mjs URL --quick --lower` and `--quick --fire` separately. Repeat both with `--compact`. The first goes from station 148.1 to 175 m and returns toward 151 m. The second moves on the firing floor beside two streamed furnace groups. Both check that the browser requested the intended files.
