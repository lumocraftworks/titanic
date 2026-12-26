# Streaming the amidships cabins and boiler fronts

Start at the [B Deck cross passage](https://rmstitanic.app/explore/?start=BMID). Face starboard, move left to station 76 m, right to 117 m and back to 89 m. The passage remains open throughout. Stats shows how the viewer replaces groups of fittings as you walk.

![Required triangles at each iteration and the station ranges of the 29 groups](plan-383.svg)

## Three passes

The [previous export](https://github.com/lumocraftworks/titanic/blob/5a90b7e0c59ae9a36f866399484fb10f491a3105/exterior/build.py) selected five whole files by height. An overlap near −4 m required 877,432 triangles even away from the densest cabins.

| Selection | Peak required triangles |
| --- | ---: |
| Previous release | 877,432 |
| Nine-metre groups with separate promenade, weather and service files | 778,224 |
| Five-metre B Deck groups and separate gym equipment | 753,688 |
| Separate lounge furnishings from the promenade windows | 730,200 |

The peak fell 16.8%. The [unchanged calculation](https://github.com/lumocraftworks/titanic/blob/5a90b7e0c59ae9a36f866399484fb10f491a3105/viewer/stream-budget.mjs) sums required GLB mesh triangles at each possible interval start. The new maximum occurs near station 90.6 m and height −1.21 m. The figures exclude the common hull, optional detail, other regions, repeated draws and cached assets. Device performance and transfer times need separate testing.

## What stays in view

The 12 B and two C groups follow the cabins. Seven E and two F groups serve the lower accommodation. Six groups keep each firing face with its gauges, ashpit and smokebox. The firing groups extend from −22.5 to −15 m for views down from the galleries. Boiler bodies, long pipe runs and feed assemblies retain their full spans. Moving doors and glazing remain whole.

Each fitting stays with its origin, even across a nominal boundary. The loader uses the measured outside edges plus nine metres. A chair at the far end of an open public room needs a longer view, so each of the lounge and dining saloon keeps its full room of furniture together. At lower levels the deck hides the lounge chairs while the window group remains available.

## Checks

After exporting, run `node viewer/check-77.mjs` for the partition comparison. All 478,472 regrouped amidships triangles must match the unsplit export in position, winding, material, multiplicity and delivered normals. Run `node viewer/check-383.mjs` for stokehold coverage, open rooms and three walking time steps at both eye heights. For cold-cache browser walks run `node viewer/test-228.mjs https://rmstitanic.app/explore/ --quick --amidships` and repeat with `--compact`. The tests check the requests, loading guard, reversals and movement at 6×.
