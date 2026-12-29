# Three table families in four downloads

[Study 515](sprint515.md) measured passenger tables. [Study 555](sprint555.md) measured first-class dining fittings and [second-class long tables](https://rmstitanic.app/explore/?start=P4). Two of those families travel in the same amidships file. We can save **5,082 additional bytes** by encoding both at once in that file. Counting two separate savings against the same download would overstate the gain.

![Local trial compared with a common template file and its cost](plan-560.svg)

## Recheck with the [C Deck landing doors](sprint634.md)

With the revised aft file, the best separate download costs 679 bytes. A visit to one region costs at least 187 extra bytes. The best pair saves 76 bytes, and the best three save 205 bytes. The fourth adds no further saving. The table and diagram record the earlier trial.

## The best independent files

| Region and file | Delivered bytes | Best previous trial | Best local result now |
| --- | ---: | ---: | ---: |
| Aft cabins | 240,727 | 233,175 | 233,175 |
| Aft service | 59,068 | 54,925 | 54,925 |
| Amidships service | 127,569 | 113,810 | 108,728 |
| Bridge lower | 358,296 | 356,615 | 356,615 |

The two new families add no eligible shared shape to the seven already identified between regions. We tried every subset of those seven. The best pair, mask 24 in the [measurements](combined560.csv), costs 1,151 bytes compressed. Even its two largest gains together fall ten bytes short. Only a visitor who loads all three affected files could save the extra 118 bytes. The aft service file gains nothing from this pair. Embedding the shared shapes in individual files gives no further saving.

## Reproduction and limits

After refreshing the [whole-file register](reuse.html), run `node viewer/check-503.mjs --combined560 --browser560` and `node viewer/check-560.mjs`. These trials group records by file before opening the buffers. They skip ranges with multiple owners and restore the original bytes including coordinates, materials and indices. The 512 complete-file trials include the local control.

With the winning pair the shared buffer needs 5,712 bytes unpacked. The largest reference stream needs 1,104,560 bytes in addition to the model buffer. After four warm-ups, 20 repeats at 390 and 1,200 pixel widths gave a 95th percentile of at most 1.0 ms per tested file for restoration alone. The test excludes allocation, decompression and drawing. The narrow viewport uses the same computer. The extra request and decoder are hard to justify for 118 bytes, so the live format stays unchanged.
