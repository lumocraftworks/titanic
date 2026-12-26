# Smaller downloads at the forecastle stairs

[Take the starboard stairs](https://rmstitanic.app/explore/?start=3) down to the forward well and back. This crossing needs two separate regions. The combined Brotli transfer for these two files falls from 3,428,175 to 1,579,047 bytes, a saving of **53.9%**. The shell and optional detail files are outside this comparison.

![Before and after transfer sizes for the bow and well, both measured from zero](plan-459.svg)

## What the viewer receives

The [Meshopt extension](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) already used for [F Deck](sprint455.md) also works on these original Blender exports. Both retain their existing normals. The packaged check decodes and compares the buffer views, including vertex attributes and index order. Existing face references, object names and material assignments survive. The same decoded geometry limits apply.

The [block trial](spaces/blocks459.csv) found 12 matches within files. Sharing these cost an extra 240 bytes including reconstruction instructions. With the bow available as a dependency, 24 matches in the combined trial saved just 176 bytes. Both files remain independent. The [file register](spaces/codec418.csv) records only the delivered reduction.

## Why stop before the stern?

The separate stern trial (`node viewer/test-418.mjs --stern-trial`) reduced 3,322,202 bytes to 1,519,623. In the desktop trial the median parse rose from 7.8 to 14.2 ms and the 95th percentile rose from 9.0 to 16.8 ms. That alone approaches the full frame interval at 60 Hz. Keep the stern unchanged while investigating a smaller unit to load. The trial saving is excluded from the published totals.

## Checking the tradeoff

Run `node viewer/test-418.mjs --forward459` after the static build. Chromium alternates the previous and new files over 20 measured pairs after four warmups. The times cover parsing and scene assembly after fetching the files. Geometry bytes count retained attribute and index buffers once each. GPU memory and physical phone performance are unmeasured. The compact profile is a 390 px touch simulation on the same Mac mini as the 1,200 px desktop test.

| Region | Desktop median ms | Desktop P95 ms | Compact median ms | Compact P95 ms | Geometry bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Bow | 4.4 → 9.0 | 5.2 → 9.6 | 4.9 → 8.9 | 5.8 → 9.4 | 16,204,728 |
| Forward well | 2.9 → 5.0 | 3.7 → 5.5 | 2.7 → 5.0 | 3.1 → 5.4 | 7,681,044 |
| Stern trial only | 7.8 → 14.2 | 9.0 → 16.8 | 7.6 → 14.0 | 9.1 → 16.0 | 22,376,952 |

Both shipped files take longer to assemble and retain the same geometry bytes. The benefit is a smaller transfer. Use `node viewer/test-228.mjs --quick --foredeck` and repeat with `--compact` on the packaged viewer to exercise the actual crossing. Use `--hands` in place of `--foredeck` to check the new crew entrance inside the bow.
