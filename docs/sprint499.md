# Study 499 · Loading the two forward firing floors

[Stand in the F Deck passage](https://rmstitanic.app/explore/?start=FSPUR489). The hold below is near enough to load, but the furnace doors and pressure gauges are several decks away. Separating these parts cuts **118,955 bytes** from the required hold download at this spot.

![Extent of the firing equipment, overlapping delivery ranges and compressed bytes at three viewpoints](plan-499.svg)

## What each visitor needs

The [earlier hold](https://github.com/lumocraftworks/titanic/blob/2deeb35944f6431231ae6a02dd26d9dc27076a4e/docs/spaces/blocks447.csv) cost 288,921 bytes. Its 132,548 triangles are now divided among three files. The common file carries 70,228 triangles. Room 6 adds 27,888 and room 5 adds 34,432. Each firing group includes furnace doors, smokeboxes, pressure instruments, levels and orders. The [period machinery account](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) gives historical context. This change preserves placement and geometry.

| Start | Required compressed hold bytes | Change | Geometry buffer bytes |
| --- | ---: | ---: | ---: |
| F Deck port branch | 169,966 | −118,955 | 2,896,376 |
| [Boiler room 6](https://rmstitanic.app/explore/?start=BOILER6) | 235,154 | −53,767 | 4,039,384 |
| [Boiler room 5](https://rmstitanic.app/explore/?start=BOILER5) | 307,972 | +19,051 | 5,451,656 |

The table counts the [three files](spaces/blocks447.csv) required at rest with an empty cache. Prefetch, other geometry and network headers are outside those figures. At room 5 both groups are needed because the nine-metre allowance around room 6 extends to 44.06 m. The overlap costs two extra requests there. Returning while both groups remain resident requires no further hold geometry.

We kept the overlap to protect the four ladder approaches. The two groups extend vertically from −22.5 to −15 m for the viewer’s selection test. The allowance is a rendering decision. The [new F Deck furniture](sprint496.md) also stays with its local nine-metre groups. Across the combined update the maximum bridge region fell from 745,448 to **691,906 triangles**, below the existing 750,000 target.

## Reproduce the measurements

Run `node viewer/check-375.mjs` to match the split triangles against the combined geometry. Run `node viewer/check-499.mjs` to check both heights and the overlap boundaries. Test the two approaches at 6× using `viewer/test-228.mjs` with `--quick --fires499`, then repeat with `--compact`.

The browser benchmark uses the method in `viewer/test-418.mjs --hold`. It measures parsing, expansion and transforms after four warm-ups, with 20 paired runs in Chromium. At 1,200 and 390 pixels wide the old median was 3.5 ms and the common file took 2.1 ms. Room 6 added 0.8 ms in both layouts. Room 5 took 0.9 and 1.0 ms respectively. These are individual medians on a Mac mini. They exclude transfer and rendering. The compact viewport simulates mobile layout. Buffer figures count unique index and attribute buffers, excluding GPU and decoder memory.

## Repeated parts

The [whole-file experiment](sprint495.md) now covers 33 combinations. Across eight files the column trial for furnace components saves 19,346 bytes after [Meshopt](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) and [Brotli](https://www.rfc-editor.org/rfc/rfc7932.html). The cabin trial adds 39,642 bytes. These are offline measurements. A new shared decoder still needs to justify its own transfer cost, memory and assembly time.
