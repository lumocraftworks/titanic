# Study 359 · Four returns in the C Deck lining

Open the [C Deck comparison](https://rmstitanic.app/research/c-deck-323/). Choose **C-20 · lining step**, **C-21 · lining step**, **C-42 · lining step** or **Starboard Purser office · lining step**. Look level along the side at standing and seated heights. The short face between the two lengths of lining should now be continuous. The cabin links for [C-20](https://rmstitanic.app/research/c-deck-323/?cabin=C-20), [C-21](https://rmstitanic.app/research/c-deck-323/?cabin=C-21) and [C-42](https://rmstitanic.app/research/c-deck-323/?cabin=C-42) still open at their normal interior positions.

## What the evidence allows

Use the [1912 inquiry exhibit](https://catalog.archives.gov/id/5722336), [page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) and the [White Star passenger plan, Love Collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/). Follow [309](sprint309.md) for the registration against the [side elevations](https://titanic-cad-plans.website/titanic-plans/) and [336](sprint336.md) for the office frontage. The plans support the room sequence. The hard changes of breadth in the current model approximate the curved side. Neither the exact return profile nor the way the joinery ran across it is established by these plans.

The [358 audit](sprint358.md) found seven places where the nominal boundary disagreed with the built lining and five light centres outside their nominal rooms. An additional check of the browser meshes found an open end at both changes of breadth on both sides. The comparison closes the four ends with the same 60 mm model thickness as the adjoining lining. No occupied space or new transverse partition is implied.

| Station aft in the model | Distance off centre before and after | Room boundary correction |
| --- | --- | --- |
| 34.25 m | 12.65 to 13.24 m | Step C-20 and C-21. Carry the outer bounds of the locker ends by C-18 and C-19 to the existing lining. |
| 59.75 m | 13.24 to 13.57 m | Narrow the forward part of C-42. Widen the after part of the purser’s office and the full enquiry frontage. |

The nine locker fronts retain the same positions and choices of height. The door, fixture, floor and locker arrays are unchanged. All 79 cabin jump positions are the same. Only the initial headings in C-20 and C-21 change with the adjusted room centres. The main ship is unchanged.

## One sill still needs its trim limit

Read [the revised aperture ledger](spaces/lights358.csv). Each of 83 decoded panes now has a unique owner at the lining face, including the two low forward panes. None moved. The same 47 owners differ from the main register. All seven side discrepancies are resolved in this trial.

The untrimmed sill at starboard 60.10 m would begin at 60.10 − 0.2749 − 0.084 = 59.7411 m. That goes 8.9 mm beyond the step and 58.9 mm into the required allowance when the 50 mm return margin is included. The earlier room-only calculation missed this because both sides of the step are in the purser’s office. Keep the [195](sprint195.md) trim limit at 59.80 m. Three independent probes of the decoded sill confirm that end. Its fitted margin is zero after allowing 50 mm. The remaining eight old limits can be reviewed separately. The comparison keeps the existing trim geometry.

## Repeat the checks

Follow [the comparison build](sprint323.md#reproduce), then [the register audit](sprint358.md#reproduce). Run `node viewer/test-323.mjs` against the served comparison and `node viewer/test-350.mjs` against the assembled site to check the cabin links.

- Across the four joints, 480 rays at 0.25, 1.15 and 1.65 m meet the expected faces within 1 mm. No fitted meshes enter the four return volumes. A 520 mm visitor reaches all four review points. The central ray meets the relevant face at both eye heights.
- All 1,116 short walks and 6,368 continuous route samples pass. The low-front variant keeps both eye heights for all 81 regular lights and two low apertures. The high fronts still hide the same nine lights at fixed stations.
- The four faces and their backing add 48 triangles. The comparison totals 1,014,214 triangles, 46.36 MiB decoded and 4.78 MiB gzip. The existing limits still apply.
