# Study 227 · Predict the next landing and the room behind a door

## What was late

In the [previous loader](https://github.com/lumocraftworks/titanic/blob/0a3c88a9a63c7217e3d44c0d935e660e2122afcb/viewer/stream.js), the camera could still represent the previous viewpoint when making requests for a new station. During lift travel the destination was supplied for deck selection but the room test only checked the camera's old elevation. That filter could reject a room beside the destination entirely. The optional queue also placed all adjacent structural requests ahead of a nearby cabin.

## Selection

The viewer now anchors predictions to the walk position and requested eye elevation. A targeted door within three metres points to its threshold. Otherwise the prediction takes lateral travel into account as well as forward speed. Near a stair end within four metres, prefer the other landing at the same eye offset above its own floor. On a flight use motion along the stair axis to select the end. An idle car uses the ordinary walking prediction. During travel the lift supplies the destination height for deck and room selection.

A missing room batch within three metres of either candidate gets first optional consideration after the required structure, except during high-speed route protection. The viewer still reserves priority for travel across section boundaries. The two-transfer ceiling, single optional detail transfer, three-region limit and [existing size limits](../CONTRIBUTING.md) remain. A prediction only hints at a download. It creates no doorway, flight or walkable surface.

## Recovery and diagnostics

Pending section loads have a 30 second abort timer. A failed load waits three seconds before a cache-reloading request. Leaving the section cancels the retry. Cancellation caused by walking away is distinct from a timeout. Where the compressed path is supported, the raw GLB remains the fallback. The initial shared shell must load before a report can be collected.

The snapshot includes required and missing structure, requested and resident groups, transfers in progress, parked groups, the latest 16 failures, 16 evictions and 16 asset timings. Timings separate transfer or local decode, GLB parsing and scene preparation in milliseconds. They exclude GPU draw time. Byte totals cover decoded buffers, including revisits. Wait times measure the walking guard from one update to the next, excluding startup. A recovered failure remains in the history. The snapshot does not include response bodies, raw error messages or URLs.

## Repeat

Run `node viewer/check-227.mjs` for both ends of all 116 surveyed flights, including transverse stairs, a changing elevation, lateral prediction and door priority. Repeat `node viewer/check-travel.mjs` and `node viewer/check-17.mjs` for the approach boundaries, shared seam, reversals and eviction. Use [study 228](sprint228.md) to distinguish an absent required surface from optional geometry still in transit.
