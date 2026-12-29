# How much can four dressing-table files share?

Open [B-20](https://rmstitanic.app/explore/?start=B20) and compare its dressing table with [the other B Deck fittings](sprint392.md). The [builder](../exterior/detail392.py) gives the tables different positions and orientations. Some parts repeat even where the whole piece of furniture differs.

![All four files save more than 300 bytes each. The shared data costs 481 bytes once.](plan-533.svg)

## A small gain after compression

We priced each room file after the viewer had already decided which other fittings to share. The comparison includes the [mesh compression](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) and [Brotli](https://www.rfc-editor.org/rfc/rfc7932.html) steps. For each file the local choice is the smallest of the current download and the two local trials.

| Room file suffix | Best local bytes | Two common shapes, bytes | Reduction |
| --- | ---: | ---: | ---: |
| 392-4 | 21,879 | 21,506 | 373 |
| 392-5 | 41,440 | 41,062 | 378 |
| 392-6 | 52,015 | 51,712 | 303 |
| 392-8 | 53,132 | 52,804 | 328 |

The four reductions add up to 1,382 bytes. Fetching the two shapes once costs 481 bytes, leaving **901 bytes saved** for a visit that loads all four files. A visit to just one of these regions would cost more. Including the same pair inside each download saved only three bytes even after keeping the better local option for each file. The viewer retains its current delivery format.

## How to check the result

Run `node viewer/check-503.mjs --dresser533 --browser533` on the Blender export. The [measurements](dresser533.csv) cover 377 selections across four files. They include an empty control, all 26 shapes together, every singleton, every pair and each possible third shape added to the leading pair. Larger combinations remain untested apart from the full set.

The best pair in this sample has mask 192. Only the first file uses those two shapes alone. The others also reuse parts inside each file. The offline decoder reproduced every byte before rendering, preserving face order, positions and feedback targets. On screens 390 and 1,200 pixels wide, each trial used 2,640 bytes of common data plus 1,272 to 29,824 bytes of references and a working copy of the room buffer. Allow for the extra request and decoder code before considering production use.
