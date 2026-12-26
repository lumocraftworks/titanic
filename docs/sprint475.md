# Compressing files with shared fittings

[Enter B Deck amidships](https://rmstitanic.app/explore/?start=BMID). The three groups tested here are the bridge cabin bays, the amidships cabin bays and the after upper decks. Each file carries its own fixture references. Evicting a distant cabin cannot remove a basin from the current room.

![Nineteen files ranked by additional bytes saved after fixture sharing](plan-475.svg)

## Transfer cost

The [nineteen-file comparison](spaces/blocks475.csv) starts with the shared fixtures **already packed**. Applying [Meshopt compression](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) reduced their combined Brotli transfer from 3,339,558 to 1,607,556 bytes. This additional 51.9% reduction excludes the [original fixture savings](spaces/savings414.csv), which were measured with gzip. The two measurements cannot be added.

Reusing 28 identical blocks locally added 438 bytes. Across files, 185 matches saved 68,643 bytes with all dependencies present. The largest gain, 16,439 bytes in amidships bay 23, would require data from six other files including the after upper decks. A cold request for any of those files would cost more than that saving. Each file remains independent.

## Verification

Run `node viewer/check-426.mjs` and `node viewer/check-475.mjs` for byte recovery, group membership and [register](spaces/codec418.csv) agreement. After building the static site, `node viewer/test-418.mjs --shared475` checks decoded buffers, expands fixtures and compares mesh names, materials, index counts and geometry memory. The benchmark alternates the order of the two files, discards four warm-up pairs and times 20 pairs in Chromium. The narrow profile uses touch emulation. The times exclude transfer and rendering.

For picking, run `node viewer/test-fixtures395.mjs --b-deck` and repeat with `--compact`. These compare the original normal-packed bay with the delivered file after both decoding and fixture restoration.

The B-18 basin returned the same three faces (424, 384, 344) on both profiles. Both paths produced 20 mesh owners and 1,573,312 bytes of restored geometry. The complete process increased the median parse and restoration time from 0.4 to 1.5 ms on both profiles.

## Additional cost of encoding

These timings compare fixture sharing alone with sharing plus encoding. Both columns include restoration. The largest individual p95 was 5.8 ms for the after upper decks in the narrow viewport. Several files can still finish together.

| File | Desktop median ms | Desktop p95 ms | Narrow median ms | Narrow p95 ms |
|---|---:|---:|---:|---:|
| after-deck-upper | 3.4 → 5.3 | 4.8 → 5.6 | 3.3 → 5.3 | 4.9 → 5.8 |
| bridge-deck-fit-b3 | 0.7 → 0.8 | 1.0 → 1.2 | 0.7 → 0.8 | 0.9 → 1.1 |
| bridge-deck-fit-b4 | 1.0 → 1.5 | 1.4 → 1.7 | 1.0 → 1.4 | 1.2 → 1.7 |
| bridge-deck-fit-b5 | 1.0 → 1.5 | 1.1 → 1.8 | 1.0 → 1.5 | 1.2 → 1.7 |
| bridge-deck-fit-b6 | 1.1 → 1.5 | 1.2 → 1.6 | 1.1 → 1.5 | 1.2 → 1.6 |
| bridge-deck-fit-b7 | 1.4 → 2.1 | 1.9 → 2.8 | 1.4 → 2.1 | 2.4 → 2.6 |
| bridge-deck-fit-b8 | 0.5 → 0.7 | 0.6 → 0.9 | 0.4 → 0.6 | 0.5 → 0.7 |
| bridge-deck-fit-b9 | 1.1 → 1.5 | 1.2 → 1.6 | 1.0 → 1.4 | 1.5 → 1.5 |
| bridge-deck-fit-b10 | 1.0 → 1.2 | 1.2 → 1.4 | 1.0 → 1.2 | 1.2 → 1.5 |
| bridge-deck-fit-b11 | 0.3 → 0.4 | 0.4 → 0.5 | 0.3 → 0.4 | 0.4 → 0.5 |
| amidships-deck-fit-b16 | 1.3 → 1.5 | 1.4 → 1.6 | 1.2 → 1.5 | 1.3 → 1.6 |
| amidships-deck-fit-b17 | 1.4 → 1.7 | 2.0 → 2.2 | 1.4 → 1.7 | 2.0 → 2.5 |
| amidships-deck-fit-b18 | 1.1 → 1.4 | 1.4 → 1.5 | 1.1 → 1.3 | 1.2 → 1.6 |
| amidships-deck-fit-b19 | 0.9 → 1.1 | 1.0 → 1.3 | 0.9 → 1.1 | 1.1 → 1.2 |
| amidships-deck-fit-b20 | 1.1 → 1.4 | 1.2 → 1.7 | 1.0 → 1.3 | 1.2 → 1.5 |
| amidships-deck-fit-b21 | 0.8 → 1.0 | 0.8 → 1.2 | 0.7 → 1.0 | 0.8 → 1.1 |
| amidships-deck-fit-b22 | 1.0 → 1.2 | 1.1 → 1.4 | 0.9 → 1.1 | 1.1 → 1.2 |
| amidships-deck-fit-b23 | 1.1 → 1.3 | 1.2 → 1.5 | 1.0 → 1.2 | 1.1 → 1.3 |
| amidships-deck-fit-b24 | 0.3 → 0.5 | 0.5 → 0.6 | 0.3 → 0.4 | 0.5 → 0.5 |

Repeat the browser walks with `node viewer/test-228.mjs URL --quick --bridge`, then substitute `--amidships` or `--core`. Repeat with `--compact` for the seated touch profile.
