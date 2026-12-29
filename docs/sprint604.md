# How many times do the lifeboat frames travel?

[Walk aft on Boat Deck](https://rmstitanic.app/explore/?start=6). The fourteen 30 ft boats use one linked frame assembly in Blender. The explorer carries a copy near the bridge and another aft. A browser that visits both areas can receive the same geometry twice.

![Linked frame sets in the two upper detail files, with the actual savings from each itinerary](plan-604.svg)

## What is shared?

[Study 16](sprint16.md) describes the 39 fitted intermediate frames in each boat. [Bob Read’s comparison, page 2](https://titanic-cad-plans.website/wp-content/uploads/2024/10/30-ft.-lifeboat-article.pdf#page=2) gives the scantlings used for the reconstruction. The ends remain estimates. This trial concerns the linked framing alone. The cutters, collapsibles, individual boat positions, oars and davits stay separate.

[The Blender generator](../exterior/boats.py) makes a single mesh. In the exported upper detail files, boats 3–8 reference one copy and boats 9–16 reference another. Each copy holds 6,728 vertices and 3,988 triangles. The encoded positions, normals and indices match byte for byte even though the offsets in the two files differ.

## What would the second visit save?

We tested [all seven combinations](framing604.csv) of position data (1), normals (2) and indices (4). Add the numbers to identify the selection. The trial clears each selected range in a copy, prefixes a range count and a start and length for each range, then compresses each file again at the delivery quality. It charges the shared download once. [The check](../viewer/check-604.mjs) restores and compares every byte of each original file before parsing. That preserves the original node names, transforms, face order and independent loading boundaries.

With all three ranges shared, the two files and their shared data total 1,450,399 bytes, down from 1,463,151. The extra request costs 12,562 bytes. The bridge file alone saves 228 bytes after that charge. The after file alone grows by 38 bytes. A visit to both saves **12,752 bytes** before request overhead.

## Delivery decision

Keep the current viewer. The maximum saving is under 1% of the two compressed files. A visitor opening a single region would incur another dependency. This trial preserves the existing GPU and triangle costs and requires 120,181 bytes of shared data after decompression, plus a 25-byte range header per file.

Run the check with `--browser604` for assembly timings. At widths of 390 and 1,200 pixels the 95th percentile for copying all three ranges in place was at most 0.1 ms in 60 timed runs per file and width. Some copies finished within the timer resolution. That interval excludes network latency, decompression, parsing and drawing.

## What changed when No. 2 hold grew?

The [motor-car space](sprint601.md) changed the bow file. In the [rail and lower-door trials](sprint582.md), the cheapest embedded bow now takes 1,207,832 compressed bytes, down 170 bytes from the best earlier option on this export. Across eight files the rail alone saves 337 bytes after the dictionary on the [revised ship](sprint608.md). Pairing it with a door template (selection 9007199254740993) saves 361 bytes after a 369-byte dictionary. The extra 24 bytes would hardly justify another dependency. Both layouts restored the bow pair within 0.3 ms at the 95th percentile using 194,208 bytes of reference records and 1,488 bytes of templates.

These are comparisons of alternatives. The published ship keeps the existing format. [Download the rail measurements](rail582.csv) to compare each visitor’s route separately.
