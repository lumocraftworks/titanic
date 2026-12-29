# How much do repeated doors and bunks cost?

In [the reuse register](reuse.html), room doors and lower doors both show thousands of repeated parts. Only some of those repetitions are worth sharing once we compress each complete file.

![Room doors and dining fittings lead the twelve new trials. Five families have no smaller file.](plan-537.svg)

## What a visitor would download

Each row tests one family at a time. The first number is the change in bytes if every tested file for that family uses the column format from [study 495](sprint495.md). Negative savings mean a larger download. The last column counts savings only where that file gets smaller. A visitor loads a subset of these files.

| Family | All files, bytes saved | Smaller files | Selective saving, bytes |
| --- | ---: | ---: | ---: |
| Room doors (`RoomLeaf`) | 14,324 | 3 of 3 | 14,324 |
| Dining saloon (`Dining25`) | 13,759 | 1 of 1 | 13,759 |
| Midship doors (`MidLeaf`) | 6,046 | 2 of 3 | 6,260 |
| Passage trim (`PassageTrim`) | 3,712 | 2 of 3 | 6,260 |
| Lower doors (`LowerLeaf`) | −11,572 | 2 of 6 | 6,011 |
| Second-class long tables (`Second.LongTable`) | 4,140 | 1 of 1 | 4,140 |
| Trim 130 (`Trim130`) | −2,137 | 6 of 12 | 2,502 |
| Watch racks (`WatchRack`) | −2,386 | 0 of 1 | 0 |
| Watch berths (`WatchBerth179`) | −14,243 | 0 of 1 | 0 |
| Third-class berths (`ThirdBerth59`) | −22,614 | 0 of 9 | 0 |
| Lower door trim (`Detail.DoorTrim.LowerLeaf`) | −50,467 | 0 of 6 | 0 |
| Cabin bunks (`CabinBunk63`) | −56,929 | 0 of 20 | 0 |

The rows cannot be added together. Two families may target the same file, and replacing one can change the compression of the other. Lower door trim and the berth families need another approach. The viewer keeps all moving leaves, collision checks and feedback identifiers in their current form.

## Reproduce the measurement

Run `node viewer/reuse414.mjs --whole495` on a fresh Blender export, then `node viewer/check-495.mjs`. The test preserves each primitive's original byte ranges, accounts for reference and correction data, and checks restoration before comparing the [mesh compression](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) and [Brotli](https://www.rfc-editor.org/rfc/rfc7932.html) totals. The [file measurements](whole495.csv) also show ordinary records and uncompressed reference sizes.

These trials measure transfer size. Runtime assembly, memory and decoder cost still need testing before any delivery change. The next comparison should price shared parts across regions against the best local choice for each door file.
