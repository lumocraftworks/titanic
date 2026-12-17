# Study 81 · Walking around fittings

## Routes

* **X919, A067.** From the forward side of the [smoking room](sprint21.md),
  walk aft along x +4.24 m from station 150.62 m. Turn starboard at
  155.47 m. The old approach came through the bar partition. Keep the
  partition and the asymmetry of the [bar and hearth](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic-Smokeroom-Bar-Windows-revised2-1.pdf#page=6).
* **X905–908.** The ±7 m markers intersected the long table footprints.
  Keep the furniture. The inner [second-class dining aisles](sprint23.md)
  already lead around the stair enclosure at ±4.25 m. Follow them from
  station 156 to 165.35 m and return through the forward lobby.
* **X914, B034.** The old −2.61 m midpoint lies inside the [guarded
  spiral](sprint24.md). The fitted strip at −3.65 m between the casing
  and the port partition passes the viewer envelope. Approach from
  station 140.70 m and turn inboard at 137.92 m. The tight space
  beside the guard requires a yard section before claiming its width.
* **X052 and X061.** Retain both flight centres. Compare each landing
  to surveyed approaches 790 mm either side at the same level. These
  are the walks around the [central fittings](sprint19.md). All four
  centre points stay open under the original 350 mm test.

Coordinates describe fitted route samples, without changing original
room IDs, historical permissions or the physical barriers. Two previously
isolated standing positions now join the main survey group. The original
581 points decreased to 575, with 830 main-group reservations.

## Offset checks

The [offset register](spaces/offsets81.csv) keeps each remaining marker.
For shared open edges, look for same-level crossings between the two
room boxes. Require at least 150 mm inside each footprint and a reverse
crossing within 50 mm along the edge. Use raw survey traces before graph
simplification. The nearest matched pair is an inspection lead, even
when it lies several metres from the marker. Bounds alone do not prove
a specific door, a historical connection or an unbroken approach from
outside the two rooms.

In Shipwide review open Access checks and filter for **Offset crossing
in both directions**. There are 56 in this survey. X1022 is 390 mm from
its nominal marker. Keep the target at the original point while selecting
the inspection sample near the crossing. In addition, the four staircase
points have a separate paired-lane check. All other markers retain their
prior research questions.

Rebuild the atlas with plan/build.py. Run viewer/check-routes.mjs with
--survey, plan/paths37.py, plan/access35.py and viewer/check-81.mjs.
Refresh the progress register with the static viewer build and --register.

The combined survey followed 3,978 directed routes through 9,712 camera stations. All 146,862 samples connected to the survey graph. This test allows separate groups and does not prove every room is reachable from one starting point.
