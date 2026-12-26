# When a shared wardrobe costs more to download

[Open B-12](https://rmstitanic.app/explore/?start=BPRESS511) and compare its wardrobe with [B-18](https://rmstitanic.app/explore/?start=BCASE432). Both have moving mirrored doors. The viewer receives the first as complete geometry and rebuilds repeated parts of the second. The difference is in the download. The placement and historical qualifications in [study 412](sprint412.md) still apply.

![The smaller file wins without sharing in bay 5 and with sharing in bay 6](plan-511.svg)

## Compare the same fittings

We measured 33 files containing repeatable parts of washstands, baths, beds and wardrobes. Each file went through the same [mesh encoder](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) and [Brotli](https://www.rfc-editor.org/rfc/rfc7932.html) at quality 7 twice. Once with the original geometry, then with shared parts and the instructions needed to put them back.

| Delivery choice | Compressed bytes |
| --- | ---: |
| Keep everything separate | 5,678,383 |
| Share in all 33 files | 4,730,319 |
| Share in 32 and keep bay 5 intact | 4,728,704 |

That saves **949,679 bytes** against the independent versions. Only 1,615 bytes are new savings in this release. The largest single gain is 117,260 bytes in room-after-9. A walk requests a subset of the files. Server compression and caching also affect transfers. The earlier gzip trial measured a different stage and its savings cannot be added here.

The [ranked register](https://rmstitanic.app/research/reuse.html#delivery) includes the losing trial. Rebuild it with `node viewer/reuse414.mjs --write414 --whole495`. The delivery test compares the recorded choice with both prices for every file and flags changes for review.

## Check the moving glass

Run `node viewer/test-fixtures395.mjs --comparison511 --wardrobe=5`, then repeat for 6 and with `--compact`. Chromium alternates both encodings, discards four warmups and measures twenty runs each. At 1200 and 390 pixels the B-12 file took a median 0.3–0.4 ms to parse intact and 0.5 ms with sharing. In the wider view the intact version had a slower 95th percentile, 2.1 ms against 0.8 ms. These short timings vary by run. The byte comparison determined the choice.

Each B-12 version had eight selectable objects and 436,128 bytes of geometry buffers after loading. B-18 had eight and 861,792 bytes. Three picks on each mirror returned the same face in both versions. These measurements exclude network time and do not measure peak device memory. The compact viewport runs on the same computer.

## Walk the streamed version

The 6× B Deck walk crosses twelve changes of furniture groups in both desktop and compact Chromium. It requests wardrobe bays 4, 5, 6 and 8. Both walks finished with no recorded loading failures. One separate B-18 viewpoint check recorded a timeout on the neighbouring furniture file bridge-deck-fit-b8 while other browser tests were running. Two further cold B-18 checks passed at both eye heights. Keep monitoring this start under load.
