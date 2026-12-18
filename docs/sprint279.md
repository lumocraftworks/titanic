# Study 279 · Chairs and service access in the first-class dining saloon

## What was wrong

The D Deck chair seats cleared each other, but the tops of their backs did not. On each side of the room, aisle table 12 chairs 3 and 4 intersected aisle table 11 chairs 1 and 2 respectively. Port aisle 06 chair 7 and starboard aisle 06 chair 3 also ran into the fluting of the pillars. These six contacts were triangle intersections in the previous export. [Study 25](sprint25.md) checked the horizontal seats and [study 262](sprint262.md) checked chair backs near the ends of the room.

The previous collision rectangles left 44 of 113 groups without a reachable edge. Start on the starboard aisle near station 75 m, expand the obstacles by the viewer's 210 mm radius, then flood the room on a 25 mm grid. Require an approach within 630 mm of a chair centre and 335 mm of its group's rectangle. On each side the isolated groups were all six wall tables, outer 04–12 and 14–15, bay 06 and all four outer screen tables. The broad aisles were passable even with this problem.

## Evidence for the armchairs

The [1911 description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) identifies oak dining furniture. The [Underwood & Underwood photograph of Olympic](https://commons.wikimedia.org/wiki/File:RMS_Olympic%27s_first_class_dining_room.jpg) shows repeated armchairs at the small rectangular and larger tables. Compare the empty table nearest the camera and the next one to its right. The crest rises at the centre and ends, the back is filled in above a gap, the arms have projecting ends and the legs are joined by low stretchers. The [Titanic Historical Society’s surviving Olympic example](https://titanichistoricalsociety.org/chair-first-class-dining-saloon-rms-olympic/) also shows the front uprights, curved arms and shaped back. The museum records replacement upholstery after the change in ownership in 1928.

This is a sister-ship analogy. The image supplies neither a scale nor a Titanic chair inventory. Keep the previous 427 × 439 mm seat plan as a working dimension. The seat height of 466 mm, crest at 898 mm, lower stretcher, leg profiles, arm curve and upholstered back thickness are reconstructed. Use a single untextured frame on D. The B Deck restaurant keeps its own chair. The new D mesh has 304 triangles against the previous 310, shared by all 532 instances.

## What moved

The [1911 comparative plate, figure 76](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/73-PlanOfFirstClassDiningSaloon.jpg) remains the seating source. The [inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) identifies D Deck and a 112 ft room. Preserve all source columns and group counts in the [register](spaces/seating25.csv) and [drawing](plan-25.svg). The discrepancy with the reported April 1912 capacity remains open. No seats were added to match a total.

These are adjustments to the earlier fit, repeated on both sides. Positive station changes move aft. Positive transverse changes move outboard. Values are in millimetres.

| Groups on each side | Station changes in the same order | Transverse changes |
|---|---|---|
| Outer 02, 04, 07, 09 | −120, +90, +250, −200 | 0 |
| Outer 10, 11, 12, 14 | −30, +30, −120, +200 | 0 |
| Aisle 06, 08, 10 | +370, −370, +70 | +50, 0, 0 |
| Aisle 11, 12 | 0 | −110 each |
| Bay 05 | +260 | 0 |
| Inner screen 01, 04 | 0 | +60 each |

Move 32 groups with their place settings and collision bounds. The largest longitudinal adjustment, 370 mm or about seven pixels at the figure 76 scale, opens the walks past the central oval. Model 304 empty chairs partly tucked in. Bring the outer four-, five- and six-seat groups in by 110 mm alongship or 90 mm athwartships according to chair direction. Use 90 and 35 mm respectively in the aisle row and 140 mm at the ends of the two ten-seat ovals. Retain each cover's original position on the tabletop. These are inspection clearances. They do not establish where the stewards left the chairs, or guarantee passage with every chair occupied.

The working doors, both uptakes, the service rooms and the four held lights at 107.55 m remain in place. [Study 275](sprint275.md) explains the registration conflict. No new holes, decorative glass or textures were introduced.

## Verification

Regenerate the seating records with `python3 plan/seating.py`. After Blender export run `node viewer/check-279.mjs`. Compare all 113 reservations to the register and the 532 exported chairs to the obstruction meshes and one another. The feet intentionally meet the deck. Check the actual back surface, triangle count and containment within each group.

The path search reserves 250 mm around each obstacle, with additional clearance at window frames, pilasters, casing trim and divider caps. It stays inside the room and connects the two entrance aisles, two pantry approaches and at least one inspection point beside each group. Replay every unique step in both directions in the viewer, then sample the 420 mm body against the fitted surfaces. This is a local access test. It does not add artificial links to the shipwide route graph. Repeat checks 19, 25, 262, 270, 273 and 275 for adjacent furniture, settings, doors and registration alternatives.

The rebuilt GLBs passed 12,987 candidate intersection checks. The route search reached every group with 17,937 distinct steps replayed in both directions and 72,712 body probes. The adjacent checks above also passed on the same export.
