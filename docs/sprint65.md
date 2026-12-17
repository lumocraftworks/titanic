# Sprint 65 · Shipwide review and walking performance

Choose **Viewpoints → Shipwide review**. Filter by deck and check, search for a room or ID, then expand a result to inspect its evidence and jump to a nearby sample. Check totals in the filter apply to the selected register before search and deck filtering. Separate networks, open spaces and vertical trunks warrant manual review. The registers overlap, so summing them cannot give a percentage of the ship finished.

## What is measured

* **959 spaces** from the [atlas](https://github.com/lumocraftworks/titanic/blob/19bb2ef/docs/spaces/manifest.json). The atlas supplies a name, a grade for the envelope and the listed access links. The absence of a mapped link can mean a shared passage or vertical void.
* **473 fitted rooms** from the current B and lower deck schedules. Keep purpose, location, dimensions, door placement and fixture coverage separate. The [inquiry accommodation account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) supports the 64-room F Deck group. Its individual assignments and furnishings are estimates. Layout flags compare selected B Deck, third-class and Sprint 63 footprint rectangles against boundaries and one another with a 20 mm allowance. Vertical overlap and stacked furniture need human review. Other inventory omissions can include fittings outside the selected schedules.
* At each fitted room centre, probe down 340 mm starting 160 mm above the floor. Probe four wall midpoints at 1.2 m, excluding the registered doorway within 600 mm. Only the exported chalk and deck shell batches participate. Gaps may reflect real openings, angled boundaries or streamed objects. Check the model threshold with moving leaves ignored.
* **1,357 door records** and **2,133 window records** come from the separate [door](https://github.com/lumocraftworks/titanic/blob/19bb2ef/viewer/door-audit.mjs) and [opening](https://github.com/lumocraftworks/titanic/blob/19bb2ef/viewer/window-audit.mjs) audits. These include storage panels and fittings. Unresolved destinations include intentional hull closures. For unlinked doors, the nearest nominal deck elevation is approximate. A blank probe count means visibility untested. Fewer than four reported clear samples merits review.
* The saved [route graph](https://github.com/lumocraftworks/titanic/blob/19bb2ef/docs/spaces/paths37.json) supplies inspection points, screened for current clearance with doors closed. Prefer the watch landing network. If the deck lies outside it, flag the separate network. A nearby sample can lie across a wall. The jump and the graph alone cannot establish an uninterrupted historical route.

## Repeat the review

Regenerate the model, run both independent audits with Node, review any changed registers and rebuild the viewer. The inventory is a build snapshot. Review flags change as fitted geometry and the registers change. The browser receives inspection coordinates without the full path graph. No private observations enter the dashboard.

Desktop prefetch now looks up to 2.5 seconds ahead, capped at 21 m. Compact mode retains 1.5 seconds. Skip distance checks for room bounds outside vertical range. Required loads and the three-region limit stay in effect. This is a change to load selection, without a measured frame rate or network latency claim.

Use Node on viewer/check-travel.mjs, viewer/check-16.mjs and viewer/check-17.mjs. After a static build, run `node viewer/test-65.mjs http://127.0.0.1:4185/` against the preview. It checks register totals, roof access to inspection, the second-class group, opening a record and a jump onto F Deck at 375 px touch and 1120 px desktop widths.

## Repeatable prefetch comparison

Run `node viewer/bench-65.mjs`. Compare the [previous selection logic](https://github.com/lumocraftworks/titanic/blob/19bb2ef/viewer/stream.js)
against the current distance function with the same exported room bounds.
At 6× (8.4 m/s) and a simulated 30 Hz, sample both directions along three
clear lanes on A, C and E. Each run evaluates 2,366 positions. Count actual
Box3 distance calls and log the first frame when each cold room file qualifies
for prefetch. Compare only common lane, direction and file combinations that
first qualified after the baseline start frame.

| Mode | Distance calls | Peak eligible room files | First qualifying frame, mean advance |
| --- | ---: | ---: | ---: |
| 19bb2ef | 686,140 | 5 | Reference |
| Desktop | 306,800 | 6 | 0.703 s |
| Compact | 306,800 | 5 | 0.000 s |

The isolated Sprint 65 export produced 22 comparable first requests per
mode. Desktop had one additional eligible file across the runs. The first
implementation filtered individual boxes and delayed one compact request by
0.20 s. Skipping only files entirely outside the vertical range preserves
all compact first request frames while reducing distance calls by 55.3%.
This does not time downloads, parsing, rendering or a physical phone.

## Integrated ship review

After rebuilding the four studies together, the survey passed 3,935
directed routes at 9,562 camera stations. It checked 157,665 floor and
headroom probes and 1,261,320 body probes. The reduced graph contains
29,375 nodes. These counts describe the sampled walks. Separate networks
and unsampled spaces still need examination. The combined export reproduced
the prefetch comparison above.

The [touch](views/review65/dashboard65-375.jpg) and
[desktop](views/review65/dashboard65-1120.jpg) checks filtered to the
64 second-class F Deck rooms and opened a sample in the viewer.
