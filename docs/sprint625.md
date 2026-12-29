# Packing E Deck portlights beside the door frames

[Stand by the port engineers’ stair](https://rmstitanic.app/explore/?start=ENGPORT). The curved returns of the [E Deck lights](sprint244.md) and the fixed parts around [lower doors](sprint547.md) repeat throughout the ship. Their hosts have different curvatures and opening widths. We tested whether the browser could reproduce those differences from a smaller file while leaving each door operable.

![Measured saving in four files and price of a separate reference shape](plan-625.svg)

## Where the bytes go

On the export with the [forepeak beams](sprint631.md), comparing against the best earlier independent treatment of each file gave a further 1,348 compressed bytes of local savings. Four files improved. Three kept their previous choices. The E Deck lights on the aft lower deck alone account for 361 bytes. The bow and well benefit from testing the parts alongside moving leaves.

A fixed iron jamb component occurs five times in the bow and four in the well. Only the well file benefits from fetching it separately. The 142 bytes saved there would pay for a 141-byte template with just one byte left before request overhead. Keep each area independent.

## Repeating the test

Refresh the [file register](whole495.csv) and run [the encoder](../viewer/check-503.mjs) with `--rim625 --browser625` and [check 625](../viewer/check-625.mjs). The [1,897 comparisons](rim625.csv) cover seven files and 271 selections, including all 90 single shapes, the local control, three further frequency selections and 177 pairs involving the jamb or the earlier panel candidate. Other pairs remain open.

Restored bytes matched the original buffers, preserving appearance, opening movement and picking identifiers. The test Mac took at most 0.9 ms at the 95th percentile at widths of 390 and 1,200 pixels, with 20 trials after four warm-ups. The largest reference buffer took 852,016 bytes in addition to the file buffers and up to 648 template bytes. These measurements exclude loading, decompression and drawing. The live format remains unchanged.
