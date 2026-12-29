# When two cabins share a washstand

[Visit B-18](https://rmstitanic.app/explore/?start=BCASE432). Its small download includes more than one type of fitting. Even if a bed and basin both contain repeated shapes, compressing them independently can cost more than compressing their original geometry together.

![Bytes saved per region and cost to obtain the shared templates](plan-592.svg)

## What the visitor would actually download

The [whole-file comparison](whole495.csv) measures the B Deck beds and basins separately, along with the E Deck mirror and basin sets. At B-18 the basin pass alone makes the file 587 bytes larger. The best self-contained alternative brings the file from 78,242 to 77,507 bytes. There is no further benefit here from the best shipwide dictionary.

The [joint comparison](cabin592.csv) measures 240 selections in each of 38 delivery files. We tried all 228 eligible shapes one at a time and groups defined by how many files shared them. We credited the best earlier treatment of each file first, including previous cabin and door trials. The resulting self-contained choices improve 24 files by a total of 15,648 bytes if all are requested.

## When does sharing pay?

The best shared selection contains 17 templates. It takes 3,653 bytes to download and 17,068 bytes unpacked. Fifteen files would use it. It saves a further 3,489 bytes if all fifteen load. Even the four largest benefits together fall short of the download price. The five largest would clear that price by only 252 bytes. Another itinerary may never recover the cost.

Keep the current delivery. Preserve fixture variants, mirror registration, door motion, feedback identities, collision and regional loading. These offline tests require byte-for-byte restoration. They do not establish that two cabins carried identical furniture in 1912. For historical context see [the washstand comparison](sprint395.md).

Run [the encoder](../viewer/check-503.mjs) with `--cabin592 --browser592` and [check 592](../viewer/check-592.mjs). Assembly timings cover restoration into a preallocated buffer after unpacking, excluding rendering and download time.

At B-18 the independent decoder used 57,696 bytes of reference data. The shared alternative used 53,960 plus 17,068 for the unpacked dictionary. At 390 and 1,200 pixels wide the 95th percentile for restoration was at most 0.2 ms in both cases over 20 timed runs after four warm-ups. These figures exclude the original and restored buffers. They cannot predict the wait for a cold download.
