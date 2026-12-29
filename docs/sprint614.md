# Packing the private promenade with the suite next door

[Start at the port boarding entrance](https://rmstitanic.app/explore/?start=B016). Follow the suite alley aft to the sitting room. The [period photograph](https://commons.wikimedia.org/wiki/File:B515355.jpg) helps identify the gallery furnishings. [Study 30](sprint30.md) explains the arrangement. The fitted tables and seats share a delivery file with beds behind the partitions.

![Savings in B13, B14 and B15 from combining two furniture families locally, then sharing a single repeated piece](plan-614.svg)

## What would a visitor download?

A separate test of the gallery furniture saves 548, 424 and 541 bytes in the three files. But in every file the bed trial already saves more. Adding both figures would count the same compressed file twice.

We tried encoding the two families together. The best local arrangements save **another 1,545 bytes** across three files relative to the strongest previous results. The file names describe delivery areas, not cabin numbers.

| File | Earlier local bytes | Both families locally | With one shared piece |
| --- | ---: | ---: | ---: |
| B13 | 30,007 | 29,465 | 29,344 |
| B14 | 26,626 | 26,146 | 26,039 |
| B15 | 27,976 | 27,453 | 27,321 |

One 12-triangle piece repeats four times in each gallery file. It occupies 552 bytes before compression and 139 in a separate download. Each file alone saves less than that. Even the best first visit costs 7 extra bytes. All three together save **221 bytes** after the charge, before request overhead.

## Which parts stayed separate?

The cane chairs and T-group seats did not improve the best existing choices for their six files. Keep the viewer unchanged. The [855 comparisons](seat614.csv) cover 95 selections in nine files. Both decoders restore the original bytes, leaving the viewer’s interactions and feedback identifiers intact. Variations between suites remain part of the model.

Repeat the [encoder](../viewer/check-503.mjs) with `--seat614 --browser614` and run [check 614](../viewer/check-614.mjs). At widths of 390 and 1,200 pixels on the test Mac, copying the shared selection back into each gallery file took at most 0.2 ms at the 95th percentile over 20 runs after four warmups. The largest reference buffer used 185,256 bytes alongside the 552-byte template. These figures exclude the source and destination buffers, transfer, decompression and drawing.

## Why a change in the hospital affects a table measurement

The surgery shares delivery files with unrelated fittings. Changing a wall or a basin can change the compression of an entire file. The earlier diagrams record the exports tested at the time. Repeating the measurements with [the hospital flight](sprint613.md) gave these results.

| Trial | Change in compressed bytes on this export |
| --- | --- |
| [Passenger tables](sprint515.md) | The two shared shapes cost 1,151 bytes and save 1,042, a loss of 109. |
| [Dining saloons](sprint555.md) | The existing local alternatives save 18,235 bytes in total. New local references add no saving. |
| [Combined tables](sprint560.md) | Encoding both families together amidships still saves 5,082 bytes locally. Selection 24 across all four files saves only 19 more after paying for the shapes. |
| [Room doors](sprint538.md) | Separate embedded choices save 4,407 bytes against the local trial. A single shared download saves 4,133 against that same baseline. |
| [Aft cabin doors and tables](sprint576.md) | Local references save another 1,386 bytes in the aft cabins. The best extra dictionary saves 22 bytes. Selection 24 loses 13 bytes when compared with the improved local choices. |
| [Rails and lower doors](sprint582.md) | Selection 281474976710657 saves 746 bytes across six files. Its dictionary costs 357, leaving 389. The rail alone saves 337. |

The files overlap across trials. Adding those results would count some of the same bytes twice.
