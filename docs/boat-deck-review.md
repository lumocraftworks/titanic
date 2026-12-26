# The forward stair hall, pilot's cabin and promenade edge

Three observations from the viewer led to three checks of the exported model. All heights below are reconstruction measurements.

## Why did the ceiling look low?

[Stand in the port approach](https://rmstitanic.app/explore/?start=SOFFIT) and look aft. The floor rises toward the bow. The old lining stayed level at the height set over the centre of the stair. At 4 m to port and station 49 m, the headroom fell to 1.912 m. At station 64 m it was 2.188 m.

Carry the dome, ribs, soffits and mouldings along the same longitudinal slope as [the roof light](sprint274.md). Those two points now measure 2.116 m each. Retain the [higher window bays](sprint241.md). The [1911 Shipbuilder account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes the staircase and dome. Its overall stair dimensions do not establish the local ceiling height. The nominal 2.11 m and 2.53 m heights remain estimates pending a dimensioned section.

## Which side of the bed does the door open against?

[Face the pilot's cabin](https://rmstitanic.app/explore/?start=PILOT) from the wheelhouse. [Bob Read's figure 1](https://rms-titanic.fr/otb/glossaire/titanic_chart_room_windows.pdf#page=1) places the berth along the outside partition with the inward swing beside it. The old model put the hinge at 2.55 m starboard, 120 mm inside the berth footprint. Shift X774 and both jambs 300 mm inboard. The chart-room opening remains unchanged. Across 181 samples of the swing the nearest projected hardware stays at least 68 mm inboard of the berth. The shift is a fit to the plan arrangement, not a shipyard measurement.

## What fills the gap above the promenade?

[Look up at the beam ends](https://rmstitanic.app/explore/?start=FASCIA). The model exposed the edge of the Boat Deck slab between the posts. The [departure photograph](https://commons.wikimedia.org/wiki/File:1912_Titanic_Departure.jpg) shows a continuous light band above the dark openings. Compare [Browne's view from inside](https://commons.wikimedia.org/wiki/File:Titanic%27s_A_Deck_promenade_on_portside.png) for the beam and bracket relationship. Fit a white facing and a narrow lower return to the beam ends on both sides. Stop at the expansion cover. The 268 mm overall depth follows the existing beam geometry. The photograph does not resolve the precise rolled section.

Run `node viewer/check-boat-feedback.mjs` after export. It measures the two ceiling levels, tests all 84 open bay centres above and below the facing, and moves the actual pilot door and handles. The quarter and wing routes test passage independently.
