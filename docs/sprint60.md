# Sprint 60 · Port refrigeration machinery and engine-room access

[Study 51](sprint51.md#refrigeration) left the standby pump, return tanks
and the distribution circuits open. [The Shipbuilder, June 1911, figure
72 and adjacent paragraphs](https://www.encyclopedia-titanica.org/refrigerating-installation.html)
describes the installation for both Olympic and Titanic. The figure shows a
machine. The text gives the relative levels and equipment counts. It does
not dimension the access lane. A Titanic machinery arrangement drawing with
working clearances would supersede the offsets below.

## What is supported

* At the floor of the port reciprocating room, two J. & E. Hall machines
  have two independent units apiece. Added the single duplex standby water
  pump, with two horizontal piston assemblies and brass ends on a shared
  bed. The casting profile, mounting, air gaps, bolt circles and pipe
  connections are inferred.
* At orlop level the four evaporators and three interchangeable brine pumps
  now have a supported pump rack and shared headers. The separate flow and
  return lines end locally. No complete route through the refrigerated
  chambers is claimed.
* Return tanks are above the evaporators at lower-deck level. Two open
  tanks and four drops illustrate the open return arrangement. The count,
  wall shape, shelf framing and assignment of drops to tanks are estimates.
  No extra passenger deck openings or vertical routes were cut.

## Fitted dimensions and access

Use station K at 120.0172 m, positive aft. Port offsets are negative.
Measure elevations from the existing ER flat at −21.35 m.

| Part | Horizontal control | Relative height |
| --- | --- | --- |
| Duplex engines | Bed centres −6.04 and −8.57 at K + 1.24, formerly −6.22 and −8.48 | 0 |
| Standby pump | −4.13 at K + 1.74, 1.54 × 0.84 m foot | 0 |
| Pump shelf | −6.28 at K + 2.65 | 5.23 m |
| Tank floors | −6.22 and −8.48 at K + 1.24 | 8.13 m |

The old port collision rectangle sealed the space between the machines.
The rebuilt 1.76 m bases leave 0.77 m between beds. The collision model
reserves 1.78 m per bed and retains the filters, standby pump and bulkhead
K as separate obstacles. This service lane is **inferred** for inspection.
There is no new passage through the watertight boundary.

Choose **HALL**, face forward and walk about 1.96 m between the beds
to station 120.61. Reverse out along the same track, then turn to
starboard and cross toward the central engine aisle. The automated route
also probes the midline at −7.305. The first geometry review moved the
tank legs outside the barrel rims and shortened the aft reach of the
pump rack to clear the main engine bed.

After the Blender export run `node viewer/check-60.mjs`. It checks the
actual hold GLB, pump feet, evaporator crowns, clearances, three elevations,
blocked K boundary and both directions from HALL at 1×, 3× and 6×.
Run `node viewer/check-48.mjs`, `node viewer/check-51.mjs` and
`node viewer/check-routes.mjs` for the adjoining walks, ladders and
support, body and headroom checks.

![Service lane between the Hall beds](views/review61/view60.jpg)
