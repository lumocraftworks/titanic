# Study 515 · Do the dining tables save space across decks?

[Face the Café Parisien](https://rmstitanic.app/explore/?start=CAFE55). The tables in and around the café, restaurant and reception rooms share small pieces of geometry. A visitor approaching one room should be able to download it independently.

**Study 634 update.** The revised aft file changes the leading result. Selection 16 recovers 755 bytes against a 679-byte template. See the [combined comparison](sprint560.md) for visits spanning several regions.

**Study 547 update.** Repricing all 128 selections after the E Deck frame changes still favours selection 24 among nonempty sets. The new bridge file brings the possible saving to 1,141 bytes against the same 1,151-byte download. Keeping local copies still costs 10 bytes less. The chart below records the original comparison.

![Bar comparison showing 1,047 bytes recoverable versus 1,151 bytes for the common file](plan-515.svg)

## Which pieces should travel together?

We compared the three files containing the PassengerTable meshes with the [whole-file trials](sprint495.md). Those trials saved 7,552 bytes aft, 4,902 amidships and 1,911 by the bridge by repeating parts **inside** each file. These are candidate savings. The explorer still sends the existing tables.

Seven reusable shapes occur in multiple files. We tried every nonempty combination, plus a control without a common file. Each file could retain local references, use only the common shapes, or combine the two. We restored the original bytes and measured the complete [mesh-encoded](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) files after [Brotli](https://www.rfc-editor.org/rfc/rfc7932.html) compression at quality 7.

The closest result used two shapes, selection 24 in the [data](tables515.csv). Even letting each file take its cheapest option gave this result.

| File | Best local bytes | Best with common parts available | Saved |
| --- | ---: | ---: | ---: |
| Aft cabins | 233,175 | 232,830 | 345 |
| Amidships service | 122,667 | 122,667 | 0 |
| Bridge lower | 356,516 | 355,814 | 702 |

The common file costs 1,151 bytes on a first visit. Skipping any room cannot increase the recoverable 1,047 bytes. Already cached parts or a different compression scheme would change that comparison. Retain independent files.

## Check the result

Run `node viewer/check-503.mjs --tables515 --browser515` after the [reuse survey](reuse.html). Selection zero tests the local control with the experimental decoder. The first bit represents the first eligible shape encountered in file order. The final check compares every restored byte, including placement, normals and indices.

Chromium at 390 and 1,200 pixels restored the control and the closest pair in at most 0.2 ms at the 95th percentile across 20 timed repetitions per case. This isolates part restoration on the build Mac. It excludes downloads and drawing. For the closest pair the reference buffers ranged from 18,960 to 121,816 bytes per file, plus 5,712 bytes of uncompressed common data. No new decoder or dependency ships with this study.
