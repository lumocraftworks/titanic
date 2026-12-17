# Sprint 63 · Second-class branches and remaining third-class cabins

Inspect F Deck at x 8.965 m starboard and station 143.14 m facing forward.
Use FROOMS for the second-class alley, FPERM for the permanent third-class
rooms and GSTERN for the narrow after return. The [room register](spaces/rooms36.csv)
tracks divisions and thresholds. Two rooms by the turbine store already
had simple bunks. The new assemblies replace those fittings.

## Evidence and uncertainty

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php)
supports the group of 64 F Deck second-class rooms. [Study 36](sprint36.md)
registers three compartments against bulkheads L to O using the comparative
[F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and
[G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf)
plates. Individual partitions and occupancy remain inferred.

[The Shipbuilder, June 1911, Second-class Staterooms and Berths](https://www.encyclopedia-titanica.org/passenger-accommodation.html)
describes tandem arrangements, mahogany furniture and spring mattresses,
and distinguishes the third-class spring and chain bedding. The
[Olympic and Titanic brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22)
supports the third-class opposed bunk layout, tank, basin, mirror and hooks
used in [Study 59](sprint59.md). Using similar fittings in second class with
a cabinet, enclosed under-berth storage and framed bed ends is a trial.
The tap and hook arrangement, storage fronts, grille placement, rail
profiles and heights are inferred. No individual cabin number is assigned.
No new radiators, vents through the shell or electrical wiring were located
without room-specific evidence. Tandem daylight connections need a lining plan.

| Fitted rooms | Rooms | Double stacks | Washstands |
| --- | ---: | ---: | ---: |
| F second class | 64 | 112 | 64 |
| E and F permanent third class | 25 | 50 | 25 |
| G by the court | 7 | 10 | 3 |
| E, F and G after third class | 20 | 26 | 6 |
| E beside the turbine store | 2 | 4 | 2 |
| Total | 118 | 202 | 100 |

These 404 mattress positions test available space. They cannot establish
Titanic’s historical passenger capacity. Sixteen second-class rooms take
only one transverse stack in the current fit. E’s forward permanent room
has one additional free-standing locker. Geometry uses the existing plain
study materials.

## Constraints and checks

* The former 1.385 m deep port F bays between stations 164.11 and 175.78
  left insufficient clearance behind swinging doors. Fit two transverse
  returns with three rooms per side instead of three with two. Preserve
  the twelve rooms and the existing compartment boundaries.
* Four G court openings move 0.326 m outboard to leave the hinge arc
  clear. In the three long rooms use consecutive stacks along one side.
  An earlier opposed arrangement obstructed the aisle. A trial locker
  also conflicted with the opening. Walk 0.12 m aft of the opening centre.
* At stations 198.40–202.38 on G, widen four after rooms on both sides
  from 1.33 to 1.54 m, placing the inner lining at 3.60 m and the outer
  at 5.14 m off centre. These remain tight. The minimum fitted frame is
  1.88 × 0.59 m against the usual 1.95 × 0.64 m. A dimensioned drawing
  of the hatch trunk, alley and framing should take precedence.
* Run `python3 plan/rooms36.py` on the Blender export for hatch and plan
  clearance checks. Run `node viewer/check-63.mjs` for 118 doorway sweeps,
  furniture footprints and the exported bunk tiers and washstands.
  `node viewer/check-36.mjs` checks 319 closed doors and 2,334 traversals
  both ways at 1×, 3× and 6×. Existing paths check entry and return.
  They do not certify access to every point beside every mattress.

[Inspect the fitted F Deck cabin](views/review65/CABIN63.jpg) using CABIN63.
