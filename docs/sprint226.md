# Study 226 · Keep window hardware with its cabins

## Separate two costs

The [failed hosted build](https://github.com/lumocraftworks/titanic/actions/runs/50122523516) recorded 9.16 MiB gzip against the 9 MiB allowance for the shell. That job stopped before publishing. It cannot explain a single section disappearing from an already running client. The [existing budgets](../CONTRIBUTING.md) cover decoded geometry, estimated gzip transfer and triangles separately.

On the Mac mini, [222ba4d](https://github.com/lumocraftworks/titanic/commit/222ba4d41b15cb5357675b309de866a530a2478e) measured 44.26 MiB decoded, 8.07 MiB gzip and 855,876 triangles for the shell. This is a later baseline than the failed build. Do not compare compression figures from different exports as if they were a controlled experiment.

## Keep the aperture intact

The 170 through lights in [study 27](sprint27.md) keep their frame, pane, outer hull joint, wall lining, sill and side trims in the permanent shell. Move the inboard ring, pivot knuckles, lugs and dogs into the ten existing cabin files covering their 16 m station intervals. The change takes 360 triangles per light off the startup path. Hardware can appear as the visitor approaches. The geometry of the opening remains unchanged.

For the hosted after section, group the two A Deck promenade wire runs, after Grand dome and salon assemblies into one upper-level package. Include all their object bounds and at least −3 to +8 m on the viewer height axis before applying the standard loading margin. The wire stays continuous along the promenade. A visitor in the engine room no longer needs the dome or those furnishings. The full offline after model and the Blender reconstruction retain these assemblies.

Run node viewer/check-226.mjs for permanent and streamed window parts and the after height selection. Repeat check 77 for parity with unsplit meshes, checks 27, 28, 195 and 219 for apertures and adjacent fittings, then npm run build -- --static for all file and region budgets. No historical placement or access changes.

## Measured on the same Mac mini

| Budget | Before | Rebuilt |
| --- | ---: | ---: |
| Shared decoded MiB | 44.26 | 41.00 |
| Shared estimated gzip MiB | 8.07 | 7.58 |
| Shared geometry triangles | 855,876 | 794,676 |
| Peak after decoded MiB | 49.09 | 46.99 |
| Peak after estimated gzip MiB | 9.02 | 8.51 |
| Peak after geometry triangles | 1,023,384 | 963,456 |

The last three rows follow the build budget over height bands. They count unique exported meshes and exclude optional detail and prefetch. They are not renderer draw counts. The new promenade file contains 37 meshes. The existing upper and lower regions remain available independently. Checks 27, 28, 74, 77, 98, 121, 195, 203, 219, 220, 226 and the exterior skin test passed on this export. GitHub’s runner must check its own output before publishing.
