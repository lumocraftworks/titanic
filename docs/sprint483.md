# Smaller downloads for cabin interiors

[Visit C Deck](https://rmstitanic.app/explore/?start=CPORT) or [walk through the B Deck accommodation](https://rmstitanic.app/explore/?start=BMID). The viewer requests nearby rooms independently, so a visitor who starts near the bridge can see a washstand without fetching a matching one from aft.

![All 21 optional room and cap files ranked by reduction at equal Brotli quality](plan-483.svg)

## Where the savings come from

The [file register](spaces/fine479.csv) compares the same geometry with the same shared fixtures and full-precision normals. Applying [Meshopt](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) before Brotli reduced these 21 files from 8,771,923 to 3,824,099 bytes, a 56.4% decrease. These are totals if every file is fetched with Brotli support. They exclude the earlier savings from sharing fixtures. The largest two reductions came from room-bridge-1 and room-bridge-2, together saving 1,564,227 bytes.

The [reuse trial](spaces/blocks483.csv) tested a further step. Reusing 38 identical blocks within individual files added 701 bytes. Sharing across files found 129 matches worth 29,090 bytes if every dependency were available. For example, room-amidships-7 could save 11,857 bytes but would depend on four other files, including room-after-8. A single cold fetch of that file costs more than the saving. All 21 files remain independent.

## Reproduction

Run `node viewer/check-426.mjs` and `node viewer/check-483.mjs` to compare trial sizes, delivered files and the [compression register](spaces/codec418.csv). After a static build, run `node viewer/test-418.mjs --rooms483` to compare decoded buffers, restored mesh names, materials, index counts and geometry memory. Run `node viewer/test-fixtures395.mjs` for feedback picking and repeat with `--wardrobe=6` for a different fitting.

Chromium alternates parsing order, discards four warm-up pairs and measures 20 pairs per file. Each time includes fixture restoration and world transforms. Transfer and drawing are excluded. The 390 px touch profile emulates a narrow screen on desktop hardware.

The highest measured p95 among the new files was room-bridge-2. Timings in milliseconds include both parsing and restoration.

| Profile | Previous median | Encoded median | Previous p95 | Encoded p95 |
|---|---:|---:|---:|---:|
| Desktop, 1200 px | 3.9 | 6.0 | 5.7 | 8.0 |
| Narrow, 390 px | 4.3 | 6.0 | 6.5 | 8.2 |

The file saves 691,686 bytes on transfer and costs about 2 ms more to assemble in this test. Both versions kept 29 mesh owners and 8,948,928 bytes of decoded geometry. Separate picking tests recovered the same three feedback face indices in C-20 and the same mirror hits in B-18. One fast parse does not guarantee a smooth frame if several groups finish together.

## Streaming checks

Use `node viewer/test-228.mjs URL --quick --bridge` and repeat with `--cabins` and `--spur` in place of `--bridge`. Add `--compact` for narrow-screen coverage. All six local 6× walks completed without a reported streaming failure. The B Deck walk requested four separate wardrobe files, opened both baize doors and returned through 12 fitting groups. The G Deck test follows the centre of the starboard branch. The [port light viewpoint](sprint481.md) faces the glass at a slight angle near a door frame, so walking directly along that sightline stops against the frame.
