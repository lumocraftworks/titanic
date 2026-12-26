# B Deck washstands and baths in the browser

Compare the bath between B-64 and B-66 with its counterpart between B-63 and B-65. Both tubs have the same rolled rim and sloping ends. In the model the controls face forward on the port side and aft to starboard. Each tub can keep its own orientation while the browser downloads the shape once.

![Plans of the port and starboard baths and transfer sizes for B Deck](plan-399.svg)

## What the evidence supports

[Exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) underlies the B Deck layout. [The Shipbuilder's passenger accommodation account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) and [Olympic's sale catalogue, lots 297 and 300](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=13) help identify the kinds of fittings in first-class cabins. [Study 67](sprint67.md) explains the comparisons. The precise model dimensions, valve locations and direction of the controls remain estimates. This delivery change leaves the placements intact.

The [B Deck fixture register](spaces/fixtures399.csv) lists 107 basins and 20 baths in the forward and midship inventories, including service rooms and lavatories. Coordinates in metres run positive starboard and aft of the forecastle break. “Shared” means another fitting in the same download can use that part of the model. Each file remains self-contained.

| Geometry shared within each file | Fittings |
| --- | ---: |
| Bowl, drain and taps | 107 |
| Bath, 1,640 × 690 mm | 2 |
| Bath, 1,620 × 700 mm | 2 |
| Bath, 1,680 × 730 mm | 4 |
| Bath, 1,700 × 750 mm | 12 |

## Preserving room details

The [C Deck method](sprint395.md) leaves each washstand's slab, legs, cupboard, glass and trim with its room. B Deck uses smaller downloads arranged in five-metre sections forward and amidships. Blender records the original triangle numbers inside each section. In a mesh made entirely of tubs the first tub supplies the shape for matching copies. Where two sizes occur in one file, each size keeps its own profile.

The browser restores the original triangle order and packed surface normals before combining meshes by material. Feedback therefore keeps the same face numbers. The 18 files still yield 74 static material batches, with the same separate doors and chair groups. The checks compare all 663,130 triangle occurrences, including 100,512 fitting triangles. The largest displacement was less than 0.017 mm and surface normals differed by less than 0.11 degrees. These tolerances describe the digital conversion.

| All 18 downloads | Before | After |
| --- | ---: | ---: |
| Raw GLB bytes | 26,946,184 | 23,788,500 |
| Brotli bytes at quality 7 | 4,388,812 | 3,789,591 |

The total saving across those compressed files is 599,221 bytes. A visitor fetches the sections near their route. The original decoded geometry costs and triangle limits still apply. Reconstruction takes some CPU time on arrival. These transfer measurements alone cannot predict walking performance on a particular device.

## Verification

Run `node viewer/check-399.mjs` after export. After the static build add `--published` to compare the delivered files and their Brotli copies. The test checks fixture inventory, materials, bounds, triangle positions, normal directions, merged face order, doors, chair groups and streaming range at both eye heights. Use `--write399` to refresh the register after reviewing any deliberate layout changes. Run `node viewer/check-395.mjs` alongside it to cover the separate C Deck path.

For the browser comparison run `node viewer/test-fixtures395.mjs --b-deck`. Three clicks on the B-18 washstand returned faces 424, 384 and 344 in both files. The 20 original scene owners were preserved. On the development Mac, the median time to parse and restore that section rose from 0.5 to 0.9 ms over 20 measured trials per version with data already in memory. The saving for this section was 41,673 Brotli bytes. The test excludes download and drawing time.
