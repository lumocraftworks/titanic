# Sprint 76 · Ventilation at the firing floor

At ER x 4.83 m, station 59.8124 m, look forward at the No. 4 outlet,
then turn aft toward the boiler faces. The cross-aisle continues to both
ladder approaches. The new collision volumes leave this existing route open.

## Evidence and fit

[The Shipbuilder, June 1911](https://www.encyclopedia-titanica.org/the-propelling-machinery.html)
describes twelve Sirocco units serving six boiler rooms. See the ventilation
section and figures 49–50. They supply room air through trunks on the
bulkheads. There is no direct duct connection to a furnace. The model
represents each supply with a low grille, trunk, collar plates and a
mechanical control rod in three guides. The two branches per room are a
working interpretation of the fan count. Their 4.83 m centre offsets,
0.75 m widths, hand, controls and grille pitch are estimates. Upper ends
stop at the local overhead pending a trace through the bunker and fan
rooms. The source does not assign each of the three fan diameters to
individual positions.

The steam piping section describes paired mains growing toward the engines
and a pair of emergency stops forward of bulkhead K. The model adds 29
local branch fittings, two stems at station 119.4572 m, and ranges at
±1.38 m. Estimated outer radii increase from 135 to 260 mm. The 4.32 m
axis above firing level clears the walks. Ranges stop short of the
bulkheads. Penetrations, valve internals, remote controls and the exact
sequence of takeoffs still require Plate VI or a yard drawing. The low
pressure bypasses in [study 68](sprint68.md) serve a different circuit.

The boiler description and figure 45 support three shell strakes for
double-ended boilers and one for single-ended. Two interior seams now
divide each long shell into equal thirds provisionally. The five short
shells retain only their end bands.

## Reproduction

After Blender export run `node viewer/check-76.mjs` and
`node viewer/check-routes.mjs`. The first checks all outlets against the
export, samples the controls' inspection aisles and tests branch flanges
and stop stems. The second exercises the full cross-aisles, ladders and
gate routes. Neither establishes historical access permissions.

Use VENT76 at x 3.48 m, station 60.68 m for an oblique view of the
[grille and rod control](views/review77/77-VENT76.jpg). FIRE76 looks
aft from the original inspection point toward the [boiler faces](views/review77/77-FIRE76.jpg).
