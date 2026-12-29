# Which cabin fittings benefit from a shared download?

[Look at the bed beside the wardrobe in B-15](https://rmstitanic.app/explore/?start=BANGLE434). The [bedstead study](sprint382.md) separates documented room types from fitted details. Similarity between two bed ends in the model can save bytes without proving they were interchangeable aboard Titanic.

![Cumulative savings compared with one extra dictionary](plan-599.svg)

## Testing the whole file

The [earlier comparison](sprint592.md) included B Deck washstands and beds. This one adds single bedsteads, parlour suite beds, C Deck beds and third-class basins. We [priced each family](whole495.csv), then tested [126 selections in 17 files](berth599.csv). Both decoders must put every byte back in place. The baseline is the best independent treatment already measured for each file, including earlier fittings in the same room.

After the [No. 3 grating](sprint615.md) changed the well file, ten files improve by **10,067 bytes** in total. The biggest single improvement is 3,283 bytes in the bridge B7 file. The bridge B5 file illustrates why the earlier comparison matters. Isolating the bedsteads appears to save 1,077 bytes there, yet the previous option already saves 2,657. The two alternatives cannot both be counted.

## Would sharing help?

One 552-byte template compresses to 153 bytes. The two largest savings amount to just 148 bytes. All four beneficiaries together save 200 bytes before paying for the template. That leaves only 47 bytes before request overhead. Delivery file labels in the chart are independent of stateroom numbers. No loading sequence or visit frequency is assumed.

Keep the present delivery. Retain the different bed ends, moving doors, individual feedback identities and regional culling. Repeat [the encoder](../viewer/check-503.mjs) with `--berth599 --browser599` and [check the totals](../viewer/check-599.mjs).

On the four benefiting files and the bridge B7 control file, the 95th percentile for restoration after four warm-ups stayed at or below 0.2 ms over 20 timed runs per file at each width (390 and 1,200 pixels). The largest reference buffer in the shared trial used 184,328 bytes in C11, plus the 552-byte template. These measurements exclude decompression, drawing and the source and destination buffers.
