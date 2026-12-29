# Can the two dining saloons share a table template?

The first-class dining fittings and [second-class long tables](https://rmstitanic.app/explore/?start=P4) repeat within their own files. We found no compatible template between the two families under the [existing precision and ownership checks](sprint495.md). Similar use does not establish identical construction.

![Dining files with local templates compared to delivered bytes](plan-555.svg)

## Cost in the complete regional files

| Fittings | Delivered bytes | Previous local trial | Local references in the new trial |
| --- | ---: | ---: | ---: |
| Dining25 · amidships | 127,569 | 113,810 | 113,812 |
| Second.LongTable · aft | 59,068 | 54,928 | 54,925 |

Using the smaller local encoding in each region would save 17,902 bytes over delivery for a visitor who loads both files. Only **three bytes** improve on the earlier local trial. Do not add those savings together. Neither region would have to fetch the other.

## Reproduction

After the [shipwide register](reuse.html), run `node viewer/check-503.mjs --dining555 --browser555` and `node viewer/check-555.mjs`. The [two measured rows](dining555.csv) use complete Brotli files including the cost of references. The test excludes ranges with more than one owner. Node and Chromium reconstructed the original bytes, preserving separate meshes and materials.

The mixed trial needed 1,030,576 reference bytes amidships and 634,016 aft before compression. There was no external dictionary. Each reconstruction also needs a destination the size of the unpacked model. In Chromium at 390 and 1,200 pixels, the 95th percentile over 20 timed repeats after four warm-ups was at most 1.0 ms per file. This measures restoration alone on the test machine. It excludes allocation, decompression, upload and drawing. The viewer still uses the original files. Further work should compare passenger tables and these families together before considering a decoder.
