# Should wardrobe and cabin doors share a download?

[Open the wardrobe beside C-57](https://rmstitanic.app/explore/?start=PRESS494). The paired fronts move independently of the bedroom entrance. Compare [the D Deck side passage](https://rmstitanic.app/explore/?start=LANE320P1), where the cabin doors turn into separate rooms. Both systems repeat parts, but their leaves, handles and hinge points must keep their own identities.

![Comparison of the three encoding alternatives for the amidships cabin file and cost of two shared templates](plan-619.svg)

## Count the whole file once

We tested cupboard fronts and the door family introduced in [study 331](sprint331.md) with [the existing cabin leaves](sprint538.md). On the export with [the new promenade entrance](sprint618.md), treating cupboard fronts alone appears to save 1,042 bytes in the aft cabin file. The earlier [combination with tables and trim](sprint576.md) already saves 9,315 there. The new choices did not beat it.

Only one of five files improved. Amidships, the best independent choice dropped from 308,411 to 307,423 bytes. Sharing two recurring shapes reduced it to 306,824 bytes before paying 550 bytes for them. Those shapes came from ordinary room leaves. Despite matches in all three cabin regions, only the amidships file benefited. The extra request would save **49 bytes** in total. Keep the current viewer format.

## How to repeat the comparison

After rebuilding the [family register](whole495.csv), run the [encoder](../viewer/check-503.mjs) with `--press619 --browser619`, then [check the totals](../viewer/check-619.mjs). The [890 whole-file comparisons](press619.csv) cover the control, 88 individual templates, two further groups selected by frequency and 87 pairs involving the strongest individual choice. Other combinations remain untested.

The decoder restored the original buffers byte for byte, including moving geometry and materials. Restoring amidships took at most 2.1 ms at the 95th percentile in 20 runs after four warm-ups at widths of 390 and 1,200 pixels on the same Mac. It required 2,689,808 reference bytes and 2,256 template bytes alongside the file buffers. This excludes transfer, decompression and rendering. These measurements describe delivery options and do not establish the historical appearance of a door.
