# Should the bow share rail and door parts?

[Walk the forecastle](https://rmstitanic.app/explore/?start=3). The fixed rails on the bow retain high-precision normals. Their bases do not match the four regions that shared a rail foot in [study 525](sprint525.md). The same download also carries lower doors tested in [study 547](sprint547.md). We priced both families on the actual delivery files.

**Study 635 recheck.** After the forepeak and cargo frame changes, the best local bow file measures 1,287,492 compressed bytes. A separate download saves at most 137 more bytes across all eight files. The original comparison follows.

![Separate downloads versus one combination shared across the ship](plan-582.svg)

## One file at a time

The prior [lower door trial](lower547.csv) took 1,177,216 bytes on the bow. Encoding both families with one door template in the file reduces that to **1,177,207 bytes**, a saving of nine bytes. Keep the earlier choices for the other seven files. These measurements do not change public downloads.

## What would another request buy?

We priced each recurring shape alone, each distinct threshold for the number of regions, and all pairs involving the rail foot. The [full results](rail582.csv) include 113 selections across eight files. We credited each file only once against the best self-contained option, including [the table trials](sprint576.md).

* A 242-byte rail template saves 200 bytes in aft main, 159 amidships, 165 in bridge weather and 169 in stern main. Net saving across those four downloads is 451 bytes.
* Add the door shape and the dictionary costs 474 bytes. The bow benefits by 241 bytes and the well by 70 before the charge. The combined net across all six reaches **530 bytes**. The door adds 79 bytes of savings. Loading only the bow would cost 233 bytes more.
* A visitor may never load all six files. Neither result justifies a new dependency.

The changed bridge file also affects previous comparisons. Repeating [515](sprint515.md) now leaves a deficit of 81 bytes on the tables alone. Repeating [560](sprint560.md) with dining tables included yields a saving of 47 bytes. Both use selection 24 with a 1,151-byte dictionary. Repeating [576](sprint576.md) now saves 92 bytes in its own shared trial and 220 bytes when combined with 560. The original studies record the earlier measurements.

## Repeat the measurement

Run [the encoder](../viewer/check-503.mjs) with `--rail582 --browser582`, then [check 582](../viewer/check-582.mjs). Both decoders restore complete file bytes, including the moving leaf and the fixed geometry. The tests skip ranges with more than one owner and keep part identities intact. They measure the restoration step separately from decompression and drawing.

In the bow pair trial the reference records took 194,352 bytes alongside the 1,824-byte unpacked dictionary. Restoring that bow file in Chromium took 0.2 ms at the 95th percentile of 20 runs after four warm-ups at both 390 and 1,200 pixels on the same machine. This excludes input allocation and draw calls.
