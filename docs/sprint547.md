# Can the upper and lower doors share more parts?

**Update from [study 566](sprint566.md).** Repeating the measurement after the cargo refit found no extra saving on these nine files. The figures below describe the earlier [measured files](https://github.com/lumocraftworks/titanic/blob/2d0296d/docs/spaces/lower547.csv). The linked CSVs in the table follow the current build.

The [C Deck door trial](sprint538.md) found a small saving from repeated shapes. We tried the same approach on two more kinds of moving door. The best extra saving across all nine files was **461 bytes**. It came from a single shape in the bow. The viewer keeps its existing doors.

![Bytes saved after choosing the better local encoding for each region, with the shared download charged once](plan-547.svg)

## Comparing the same delivery files

We used the actual [normal packing](../viewer/pack-normals.mjs) and [fixture selection](../viewer/pack-fixtures.mjs) for each file. A primitive with a shared buffer range stays intact. Replacing it could change another object. The comparison starts with the smallest of the existing file and two local reuse trials. Savings below are additional to that choice. They do not describe a reduction in the live download.

| Moving parts | Files | Candidate shapes recurring across files | File trials | Separate shared download | Shapes embedded per file |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Upper doors](mid547.csv) | 3 | 29 | 96 | 0 B | 0 B |
| [Lower doors](lower547.csv) | 6 | 53 | 342 | 407 B | 461 B |

The [trial](../viewer/check-503.mjs) compares each single shape, the empty control and sets grouped by how many files use a shape. It skips duplicate sets. We use integer masks large enough to identify all 53 shapes independently. This search does not cover every combination.

A common lower door shape costs 143 bytes after compression. It saves 549 bytes in the bow and one in the well, leaving 407 bytes after paying for it once. Embedding a different shape in the bow takes its local trial from 1,169,443 to 1,168,982 bytes. The other five files show no additional saving from embedding shapes. A visitor who never loads the bow would see no benefit from that change.

## What restoration costs

The trial uses [mesh compression](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) and [Brotli](https://www.rfc-editor.org/rfc/rfc7932.html). Every restored file must match its input byte for byte. This preserves geometry, materials and node identifiers. A production decoder would also need tests of hinge and handle movement, collision, picking, visibility, feedback IDs and peak memory while streaming.

At widths of 390 and 1,200 pixels, Chromium restored the winning bow case in 0.2 ms at the 95th percentile of 20 timed runs after four warmups. It needed 190,792 bytes of references, a 648-byte template and an output buffer. The largest lower reference buffer was 680,200 bytes. These measurements exclude network transfer, mesh decoding and rendering. The small transfer saving does not justify adding a decoder.

Run the following on a fresh export after generating the [whole-file register](whole495.csv).

```sh
node viewer/check-503.mjs --mid547 --browser547
node viewer/check-503.mjs --lower547 --browser547
node viewer/check-547.mjs
```
