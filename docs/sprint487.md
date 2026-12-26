# Splitting the bridge and after detail files

[Walk beside the forward staircase](https://rmstitanic.app/explore/?start=BGRAND) or [enter second class aft](https://rmstitanic.app/explore/?start=FROOMS). A single large file could take almost a full 60 Hz frame to parse in [the earlier trial](sprint479.md). The viewer now loads two smaller groups in each region. Both may be needed together.

![Brotli transfer for original, whole encoded and divided files in each region](plan-487.svg)

## Height and visibility

A mesh goes into the lower group if the midpoint of its vertical bounds falls below the model datum. A mesh spanning the datum stays intact. The loader uses its full bounds for prefetch and visibility. The midpoint is a delivery choice without historical significance. The four groups still load at low priority, one at a time. A missing optional detail does not prevent entry into the parent section.

The [Meshopt extension](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) preserves the original vertex data, normals and face order here. The two complete files remain in the inspection export. Comparing the same geometry at Brotli quality 7 gives these byte counts.

| Region | Previous | Encoded whole | Divided only | Divided and encoded |
|---|---:|---:|---:|---:|
| Bridge | 2,895,501 | 1,536,557 | 3,082,167 | 1,656,145 |
| After | 2,803,105 | 1,182,137 | 2,873,571 | 1,235,064 |

The change saves 2,807,397 bytes across the two regions. Dividing the files costs 172,515 bytes compared with encoding each region whole. The [individual measurements](spaces/blocks487.csv) use the divided files as their baseline, so their savings exclude the cost of dividing them.

Reusing identical blocks between these files could save a further 19,243 bytes with all dependencies in memory. The biggest saving requires both after files to load before the upper bridge file. A visit to the bridge alone would cost more, so the four files remain independent.

## Reproduction

Run `node viewer/check-487.mjs` to compare all 866 nodes, transforms, materials, geometry bytes and triangle indices with the original files. It checks the loading bounds to 0.55 mm and preserves the parent label used in feedback. Shared lifeboat frames count once per placement in this check. The rendered geometry and the regional triangle limits stay unchanged.

After the static build run `node viewer/test-418.mjs --whole487` and `node viewer/test-418.mjs --detail487`. Each file is compared against its own uncoded version in Chromium. The probe checks geometry memory and mesh identities, alternates parsing order, discards four warm-up pairs and measures 20 pairs. The narrow profile uses touch emulation on desktop hardware.

| Region and profile | Earlier file p95 | Encoded whole p95 | Encoded lower p95 | Encoded upper p95 |
|---|---:|---:|---:|---:|
| Bridge desktop | 10.4 ms | 15.4 ms | 7.7 ms | 8.5 ms |
| Bridge narrow | 10.2 ms | 15.3 ms | 6.9 ms | 9.3 ms |
| After desktop | 10.1 ms | 17.2 ms | 6.0 ms | 9.9 ms |
| After narrow | 13.0 ms | 17.4 ms | 6.1 ms | 10.4 ms |

The longest individual encoded parse at the 95th percentile fell from 17.4 to 10.4 ms. Two separate parses can still take longer in total. When both groups are resident, measured geometry buffers increased by 53,184 bytes at the bridge and 36,768 bytes aft. The viewer retains the individual face indices, materials and transforms in both groups.

Run `node viewer/test-228.mjs URL --quick --bridge --split-detail` and repeat with `--aft` in place of `--bridge`. Add `--compact` for the narrow profile. Each of the four 6× walks loaded both expected groups and completed without a reported streaming failure. Separate `--stair-cabin` and `--linen` walks opened the doors, crossed the thresholds and returned on both profiles.
