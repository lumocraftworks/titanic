# Which berth fittings travel together?

[Visit the forward cabins](https://rmstitanic.app/explore/?start=FD496) and compare their [permanent berths](sprint496.md) with [the second-class cabin fittings](sprint130.md). The little mouldings around the furniture repeat. Whether a shared copy would help depends on which parts of the ship a visitor loads.

![Five steps in the comparison and the break-even point after the third most profitable file](plan-629.svg)

## A walk through several rooms

The independent choices saved 178 bytes in the aft E16 file and 183 in the forward F4 file against the earlier local options. Across 15 files, only seven gained anything further from a separate download. All 20 shapes in that selection came from the second-class casework.

The shared shapes cost 1,379 compressed bytes. The two most favorable files, aft F18 and F16, would recover 607 and 502 bytes. Adding aft F15 would save 306 more, leaving **36 bytes** after the extra download. All seven together save 1,029. These are best-case combinations of files. A visitor exploring the forward berths alone would get no benefit. Keep independent loading.

## How we tested it

Run the [encoder](../viewer/check-503.mjs) with `--case629 --browser629` after refreshing the [family register](whole495.csv), then [check the comparison](../viewer/check-629.mjs). The [5,265 measurements](case629.csv) cover 351 choices per file. Starting with individual shapes and groups selected by frequency, we tried adding or removing each of 70 shapes from the best group. We repeated that search until no single change improved it. Other combinations may exist.

Both decoders reproduced the original buffers byte for byte. For 20 runs following four warm-ups, restoring the selected groups took at most 0.2 ms per file at the 95th percentile on the test Mac, at widths of 390 and 1,200 pixels. The largest reference buffer used 114,160 bytes in addition to the model buffers and 11,040 template bytes. Timing excludes allocation, transfer, decompression and drawing.
