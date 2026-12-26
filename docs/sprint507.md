# Study 507 · Keeping the engine room below the F Deck passage

[Walk through bulkhead M](https://rmstitanic.app/explore/?start=FM504). Until this study the viewer also loaded the generating sets, electrical panel equipment and pumps several decks below. A visitor staying on this part of F Deck now avoids **161,339 compressed bytes** on an initial visit.

![F Deck walking heights above the preload boundary, with the machinery and gallery below](plan-507.svg)

## Which pieces move together?

The new group contains all 20 meshes for six stationary families. These include the [engine and coupling](sprint123.md), [field assembly](sprint132.md), [feeder and protection equipment](sprint140.md) and [Hall pumps](sprint209.md). The [electrical equipment account](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) and [machinery description](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) provide background. The file division is a modern delivery decision.

[Look along the generating room](https://rmstitanic.app/explore/?start=DYNAMO123) or [stand on the gallery](https://rmstitanic.app/explore/?start=FEEDER140). Both views keep all six families at once so the length of a machinery space stays visible. We retain ordinary controls, doors, nearby structure and the shaft run in their previous files. The overhead and beam adjustment at M is documented separately in [study 504](sprint504.md).

## What changes for a visit?

| Required aft hold files | Compressed bytes | Decoded index and attribute buffers |
| --- | ---: | ---: |
| Previous combined file | 815,737 | 14,233,208 |
| Common hold on F Deck | 654,398 | 10,716,904 |
| Machinery supplement | 167,168 | 3,518,560 |
| Both files below | 821,566 | 14,235,464 |

Compare the [previous release](https://github.com/lumocraftworks/titanic/blob/b6b9a59463cc148ebb3c779e2e86c883efd80507/docs/spaces/blocks447.csv) with the [current register](spaces/blocks447.csv). Visitors loading both files pay an extra 5,829 bytes and one request. The earlier and current totals include their respective versions of the M structure. These figures cover only the affected files. The peak for the whole aft region fell from 740,820 to **704,952 triangles**.

The machinery file carries 86,640 triangles. Its upper selection boundary is −15.5 m. The viewer starts fetching it at an eye height of −12 m and requires it from −13.5 m downward. The closest seated F Deck starts are above the fetch boundary. A loaded file stays available for six metres above its bound to avoid repeated requests when a walker turns back.

## Verification

Run `node viewer/check-507.mjs` to compare mesh labels, materials, vertex and index bytes against the unsplit region and check 112 machinery and gallery eye positions. The browser tests in `viewer/test-228.mjs` use `--gate504`, `--turn504` and `--gate500` to check that the upper routes never request the machinery file. The `--engine507` walks check that the turbine and generator rooms receive both files. Repeat at 6× with `--quick` and with `--compact`.

The [Meshopt](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) comparison uses the paired browser method in `viewer/test-418.mjs --hold`. Median parsing and assembly took 10.5 ms for the previous file, 8.5 ms for the smaller common file and 2.3 ms for the supplement at 1,200 pixels. At 390 pixels the medians were 10.4, 8.5 and 2.2 ms respectively. Each median uses 20 samples after four warm-ups in Chromium on the Mac mini. The narrow layout simulates a phone. The benchmark excludes network and rendering, and counts only distinct geometry buffers for memory.
