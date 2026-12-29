# Should forward B Deck doors share parts with the other doors?

Inspect the [B Deck rooms near the forward staircase](https://rmstitanic.app/explore/?start=BANGLE434). The [forward partitions](sprint186.md) have their own door family. A few middle doors travel in the same download. Charging those two sets independently would count the same download twice.

![The bridge download with independent forward reuse, both families treated together, and no experimental reuse](plan-566.svg)

## Keep the local option

The bridge file takes 140,412 bytes today. Restoring repeated forward parts inside the file could bring that down to 129,490 bytes. Grouping the middle doors with those forward parts takes 129,776 bytes, 286 bytes more. These estimates exclude a decoder. No option changed the public viewer.

The [previous trial](sprint547.md) found 29 middle door shapes recurring across regions. Counting forward doors too gives 30, of which 16 appear on forward doors. The three regions are the bridge, amidships and aft. We tried the empty control, every single shape, both frequency thresholds, all 120 pairs among those 16 and all 29 pairs containing the closest single candidate. This leaves larger combinations untested.

The closest separate dictionary costs 159 bytes and saves only 72 bytes amidships. Loading it on that route loses 87 bytes. Even putting that shape inside the packet costs 63 extra bytes. Neither approach displaced the better local choices. When pricing a different route, charge for each region visited and count the dictionary once if used.

## What changed in the bow?

A repeat of the [lower door trial](sprint547.md) shows why the whole download matters. After the two forward hold changes, the previous 143-byte shape saves 54 bytes in the bow and one in the well. A saving of 55 bytes leaves an 88-byte deficit. No tested combination improved the local choices for those six files. The original trial had found up to 461 bytes of improvement. The [current measurements](lower547.csv) account for the changed compression of the surrounding geometry.

## Reproduction

Compare the [546 complete file trials](forward566.csv) with [local estimates](whole495.csv). Run the [encoder](../viewer/check-503.mjs) with `--forward566 --browser566` and the [independent comparison](../viewer/check-566.mjs) after export. Position, index and normal ranges with other owners stay intact. The experiment compares restored bytes before door assembly, collision or picking. Chromium checks the local and closest shared example at two screen widths. These checks concern delivery. See study 186 for the evidence behind the partitions.
