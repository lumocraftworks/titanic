# Streaming the aft cabin fittings

Start in the [F Deck cabin branches](https://rmstitanic.app/explore/?start=FROOMS). Walk aft from 163 m to 175 m, reverse and return to 160 m. Open Stats or copy the streaming report to inspect which assets are needed along this route.

![Aft peak and the longitudinal extent of each fitting group](plan-375.svg)

## What the peak measures

The [previous build](https://github.com/lumocraftworks/titanic/tree/61e33c244412d37fc85f893a51c69b9857c79240) selected six aft assets by eye height alone. At a height where the main, upper, cabins, lower and promenade files overlapped, these accounted for 1,006,908 triangles. At the machinery levels the lower group still carried furniture from across the 56 m region.

| Required aft geometry | Peak triangles |
| --- | ---: |
| Previous release | 1,006,908 |
| Furniture and weather split with the new model | 781,054 |
| Separate D Deck service group | 737,104 |

This is the largest sum of required aft GLB triangle counts at one station and eye height. The earlier peak fell by 26.8%. This measure excludes the shared hull, nearby regions, prefetched geometry, instances drawn multiple times and optional detail. The total rendered triangles and frame time depend on the view and device. The 1,050,000 regional limit and the per-file limits are unchanged.

## Filing and selection

* The Blender exporter groups static fittings by the origin of the assembly, in nominal 9 m bays. It writes the actual height and station bounds of each file. A bed crossing a bay boundary remains whole. Hinged leaves stay in their original assemblies. The unsplit inspection GLB and Blender scene retain the full objects.
* Fifteen files hold the E, F and G tier fittings. The pre-existing structure carries the fixed lights and shell. The upper works group remains available down to an eye height of −8 m. D Deck service fixtures are separate from the engine spaces.
* At either eye height the viewer requires any fitting file within 2 m vertically and 9 m longitudinally. The advance request covers the path between the current position and the prediction, up to 21 m ahead at walking speed 6× on desktop. Compact mode uses a shorter prediction. Loaded fittings stay requested to 13 m during reversals. Stairs use the destination station and surveyed landing height.
* The budget calculation considers the lower endpoints of both intervals. Every selection is a sum of positive file sizes or triangle counts. A maximum therefore occurs at a pair of lower endpoints. The same selector runs in the browser and the build.

## Reproduction

Run the Blender export, then `node viewer/check-77.mjs`, `npm run build -- --static` and `node viewer/verify-225.mjs --published`. The mesh test compares 274,396 split triangles against the complete region, including positions, normals at delivery precision, face winding and material. It also checks the actual bounds and inclusion at either end of each range. Use `node viewer/test-228.mjs http://127.0.0.1:4195/ --aft --quick` against a locally served copy of the static explorer, then repeat with `--compact`.

Compare the [original deck split](sprint77.md), [prefetch trials](sprint227.md) and [hull compression](sprint296.md). Future splits should use measured asset ranges and test both directions, including a reversal near the boundary.
