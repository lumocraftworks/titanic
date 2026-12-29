# Repeated equipment on the firing floor

[No. 3](https://rmstitanic.app/explore/?start=PUMP583) and [No. 6](https://rmstitanic.app/explore/?start=PUMP579) use the same drive in rooms of different widths. Even when the Blender generator is shared, vertex coordinates can differ between placements. A repeated cylinder does not automatically save a download.

![Five regional comparisons](plan-587.svg)

## Measuring an actual delivery

The [first comparison](whole495.csv) isolates eight families. The two engine sets, platforms, frames, watertight gates, bunker doors, ash ejectors and duplex pumps are compared inside the files containing them. The [joint trial](plant587.csv) tests recurring shapes individually, in pairs, and by the number of files that use them. It charges for address records, index offsets and corrections to vertex positions. The test rejects a change if even one byte is different after restoration.

The control for each file is its best self-contained trial, including the earlier [rail and door combinations](sprint582.md). A saving from a second encoder applied to the same file cannot be added to the first. We tested 255 selections against each of five files, for 1,275 comparisons. Combining templates within a file saves another **3,030 bytes**. Of that total, 1,903 bytes come from the bridge machinery file, 660 from amidships and 467 from the after machinery file. The other two keep earlier choices. The best shared request costs 146 bytes and saves just 78 elsewhere, a loss of 68 bytes.

For the bridge file the winning pair uses 150,296 bytes of reference records and 1,392 bytes of unpacked templates. After four warm-ups, the 95th percentile for restoration over 20 runs was 0.2 ms at both 390 and 1,200 pixels. These timings exclude allocation, decompression and drawing.

The new bridge and after files also changed prior trials. Selection 24 in [the table study](sprint515.md) now costs 143 bytes more than it saves. Including [the dining sets](sprint560.md) brings the loss down to 15 bytes. The [rail comparison](sprint582.md) now favors the rail alone at 448 bytes saved across the benefiting regions. Adding the former door shape reduces the saving to 346 bytes. The [aft comparison](sprint576.md) now favors a different pair (selection 4194320), saving 170 bytes after paying 931 bytes. The earlier pair saves 158 bytes when both dining encoders compete. These are separate comparisons with overlapping files.

## What stays independent

[No. 2](sprint578.md) and [No. 3](sprint583.md) retain individual door pivots, feedback identifiers and collision boundaries. The comparison leaves all production assets unchanged. Run [the encoder](../viewer/check-503.mjs) with `--plant587 --browser587` after [the file survey](../viewer/reuse414.mjs) and run [check 587](../viewer/check-587.mjs). Compare the scratch space for reference data and the raw dictionary at both widths separately from drawing time.
