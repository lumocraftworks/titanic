# Sprint 100 · Pump controls and condenser inlets

## What the machinery account supports

[The Shipbuilder, June 1911, Propelling Machinery](https://www.encyclopedia-titanica.org/the-propelling-machinery.html)
describes the turbine exhaust as welded rectangular pipes. The Condensers
section and figures 51 and 62 show the pear-shaped body and identify the
full-length inlet and division plates. Figures 63–67 and the Return Feed
System section distinguish the four circulating pumps, four hotwell pumps
and four pairs of main feed pumps. The account describes bolted cast-iron
water valve chests on the main feed pumps.

Trace the condensate from the condensers through the feed and control
tanks, hotwell pumps, filters, surface and contact heaters to the main
feed pumps. The model represents equipment and local branches along
that sequence. Intervening mains and remote controls remain incomplete.

## Geometry and corrections

* Replace the four round turbine exhaust branches from study 26 with
  rectangular tapered sections. Each pair enters a common 7.32 m neck
  above the existing condenser. The neck length follows the model.
  External ribs indicate possible stiffening positions. The number and
  pitch of internal division plates remain unknown.
* Seat four cooling-water collars on the discharge ends already modeled
  in study 49. Remove the row of studs at the forward pipe centreline.
  The 29-inch figure in the account refers to pump inlets. The discharge
  diameter and collar bolt circles are fitted.
* Fit eight bolted water chests and twelve local steam controls to the
  main and hotwell pumps. Group adjacent units on six short steam branches
  and link the water ends of each hotwell pair. The control hands, wheel
  shapes, bolt counts, header pairing and actual supply routes need a
  piping plan. No live valve position or bulkhead penetration is implied.
* Move the six boiler feed headers above the order receivers at 3.653 m.
  Their new centres are 3.846 m above the firing floor and 70 mm forward
  of the boiler face. The revised placement keeps the controls clear
  of the earlier steam takeoffs. These offsets are model clearances.
* The port discharge header projects past the pump bases. A first walk
  at x −0.985 m grazed it in the body survey. Protect the projection from
  stations 126.57 to 132.38 m and inspect at x ±0.86 m instead.

## Ventilation evidence

[Thomas Ranger, questions 4022–4033](https://www.titanicinquiry.org/BOTInq/BOTInq05Ranger01.php)
distinguishes the F Deck fan rooms from four fans in the after funnel.
The machinery account also places a galley chimney there. The exhaust
pipes fitted here carry steam to condensers. They provide no evidence
for connecting those four fans to the [ten outstanding trunks](sprint88.md).
The funnel fan elevations and branches still require a section.

## Inspection

On ER at x 0.45 m, station 126.67 m, face aft and to starboard and
look down slightly at the feed pumps. Cross the aisle and follow each
pair of pumps. At x 4.05 m, station 149.97 m, look high to starboard
for the condenser neck. Run `node viewer/check-100.mjs` after export
for controls, chest fasteners, rectangular corners, cooling-water
collars, receiver clearances and twelve return approaches. Six additional
pair walks are included in `node viewer/check-routes.mjs`.

## Integrated inspection

[Feed controls](views/review101/101-FEED100.jpg) · [Condenser connections](views/review101/101-CHEST100.jpg)

[Study 595](sprint595.md) includes the projecting feed handwheels in collision checks. The eight feed approaches stop at 11.43 m off centre and test that the former 11.45 m position is blocked. The four hotwell approaches still reach 11.45 m.
