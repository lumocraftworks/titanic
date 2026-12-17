# Study 73 · Stair landings and the route graph

The original [access review](sprint69.md) flagged 70 points on flights,
ladders, spirals and escapes. The following changes resolve 45 marker
mismatches without moving the stairs or widening the 350 mm test radius.

* **19 Grand Staircase returns and approaches.** The survey ignored string
  levels 1–7 as though they were numeric flight indices. Match them only
  when the marker requests the same landing level. Keep those samples out
  of surrounding room counts. X052 and X061 still have four unmatched
  centre points. The walks offset 790 mm to either side of the fittings.
  See the [Grand Staircase walks](sprint19.md).
* **10 exterior endpoints.** The forecastle steps meet B on viewer level
  W at the break. The paired roof and after ladders use 660 mm lower
  approaches and 600 mm upper exits, measured from the fitted rail axes.
  Save the tested roof transfers in the route graph, as for the aft pair.
* **14 crew spiral points.** The landing is at station −11.29 m. The
  central post is at −10.02 m. Both lanes share the landing, separately
  for port and starboard. The [crew study](sprint37.md) and
  [inquiry testimony](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php)
  inform the route. Four Orlop crossings remain explicitly sealed.
* **Two pantry endpoints.** X688 now connects the galley D033 to pantry
  B037 at the actual modeled mouths. Its former centre hit the turbine
  hatch reservation. Save the tested helix as a transfer between its
  two ends without any C stop. The intermediate motion receives separate
  body and headroom checks in both directions at three speeds.

The remaining 17 escape markers are reservations. The [inquiry report](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php)
supports escape destinations. The [inspection sections](sprint52.md)
remain outside continuous routes pending evidence of their actual runs.

Regenerate plan/build.py and plan/audit.py after the Blender export.
Run viewer/check-routes.mjs with --survey, then plan/paths37.py,
plan/access35.py and viewer/check-73.mjs. The graph test checks each
new transfer from both directions. Dimensions and hands remain fitted.
