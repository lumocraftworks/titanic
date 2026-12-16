# Sprint 56 · Exterior photograph audit

Open **SternLights** in Viewpoints or search for “portholes”. [Browser view](views/review56/56SternLights.jpg) · [Opening register](../exterior/openings.json) · [Measured export](spaces/windows28.csv)

## Counter

![Unrolled sightline check from astern](views/review56/counter.png)

[Bob Read’s lettering study, figure 4](https://rms-titanic.fr/otb/glossaire/titanic_name.pdf#page=2) shows three upper lights in a cropped view. The last visible letter C is close to the right edge. Three visible circles do not establish a three-light stern. [Read’s reconstructed elevations, sheets 1–3](https://titanic-cad-plans.website/titanic-plans/) give four across the lettering and two more turning forward on each quarter before the existing side schedule resumes. These are separate projections by one author. The outboard positions depend on the drawings.

At 144 dpi on sheet 3, take the crop beginning at (12950,2675), port on the left. The ship centre is near column 545.5. Upper centres at columns 208, 284, 399, 492, 592, 685, 807 and 883 give the signed transverse offsets in counter56 at 25.4 mm per pixel. Preserve the small offset of the central group. Estimated outside diameter is 0.36 m. The other two marks near columns 303 and 788 lie below the stripe. Model those as 0.28 m closed recesses pending evidence of function.

Each row stores signed transverse position, drop from local deck edge and diameter in metres. Follow distance around the polygonal counter for the circular cut. Each rim projects 29 mm and the opaque inspection glass is recessed 42 mm. These construction dimensions and the 80% clear diameter are estimates. The openings are cut in the plating but do not offer interior views. The exported station follows the current hull shape and may differ by several tenths of a metre from a profile reading. Five rays per opening in viewer/window-audit.mjs check the centre and four quadrants against plating and rims.

## Bow

[Figure 3](https://rms-titanic.fr/otb/glossaire/titanic_name.pdf#page=2) shows two dark circular marks framing the name. Both elevations show this arrangement. Sheet 1 at 144 dpi puts their centres near columns 10506 and 10813. Using the [profile registration](skin.md), add the two missing starboard marks near stations −19.32 and −27.12 m. Keep the existing port pair and the side schedule’s closed surface treatment. The glass material is a display convention. The photograph alone does not establish their function.

## Side plating and the lower decks

The [Southampton departure](https://commons.wikimedia.org/wiki/File:1912_Titanic_Departure.jpg) and [Cobh departure](https://commons.wikimedia.org/wiki/File:Titanic_leaving_Cobh.jpg) give a continuous dark side below the upper band. Comparing the viewer revealed pale patches. A separate broadside scan of the export traced them to internal walls and floors. The photographs cannot locate these partitions.

* At station −6.46 m the forward G stair enclosure extended past the starboard side. Limit the outboard edge of that landing to 7.00 m from centre.
* At 38.64 m the forward end of the swimming bath used the 13.52 m width of the wider rooms farther aft. Close it at its own 13.065 m side wall.
* At 208–209 m the G landing showed through both quarters. Fit the final landing to half-width 3.50 m and end at 208.15 m. The original upper landings and all stair axes remain in place.

These are clearance fits to the [model loft](form.md), not new archival offsets. The underlying hull shape and draft are unchanged. The same 125 mm sample grid found 168 exposed panel samples before fitting and none afterward. The regression test covers 362,370 hull hits on both sides from −16 m to just below −5 m, stations −36 to 223. It compares the main shell’s interior deck and chalk batches only. Small features between rays, upper decks and separately loaded interiors need independent checks.
