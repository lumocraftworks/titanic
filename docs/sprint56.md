# Sprint 56 · Exterior photograph audit

[The counter revision](counter.md) corrects the shape below these lights and the angle of the lettering.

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

## Aft A Deck

[Spedden on deck](https://commons.wikimedia.org/wiki/File:Passengers_of_the_RMS_Titanic.jpg) shows shallow fittings overhead along the covered walk. [Aft A Deck](https://commons.wikimedia.org/wiki/File:Aft_A_deck_Titanic.jpg) shows the high lights and the relationship of the canopy to the posts. The previous model left the middle of each transverse beam missing and put the last beam aft of its supports. Three beams now span the walk, following the Boat Deck camber. Their centres are at 166.095, 167.915 and 169.44 m. The first and last sit on the eight existing supports. The intermediate spacing, section and 248 mm lamp surrounds are estimates. One fixture per side is a mirrored interpretation. No emission or new light source was added. The photographs show different furniture arrangements and door states. The benches remain movable in historical interpretation, although fixed in this model.

![After canopy from the Spedden viewpoint](views/review56/56Spedden.jpg)

## Exterior comparisons

The links on the left open this sprint’s viewer images. The [reference viewer](views/review16/index.html) identifies the original camera landmarks. Repeating the five fits with viewer/register.mjs (both default and --port), cobh.mjs, browne.mjs and gym.mjs gives the following root mean square errors on the reference crops. These measure projection of selected model controls. They do not measure every edge of the meshes. The browser images use a separate 850 × 520 viewport.

| Model | Evidence | Observation and decision |
|---|---|---|
| [Departure](views/review56/56Departure.jpg) | [Stuart, Southampton](https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg) | 13.76 px at 1000 × 735. Wing and counter horizontal offsets +22.7 and +22.4 px. Keep both under review. |
| [Port bow](views/review56/56PortBow.jpg) | [Southampton, opposite bow](https://commons.wikimedia.org/wiki/File:Titanic_leaving_Southampton.png) | 11.55 px at 1000 × 600. Stem within 2 px, foremast displaced by −17.2 and −11.6 px. Camera height and roll remain uncertain. |
| [Cobh](views/review56/56Cobh.jpg) | [Browne, Cobh](https://commons.wikimedia.org/wiki/File:Titanic_leaving_Cobh.jpg) | 5.23 px at 900 × 670. Four funnel marks within 4 px per axis, mainmast almost 10 px high in projection. No common correction established for the masts or counter. |
| [Promenade](views/review56/56Browne.jpg) | [Port A Deck](https://commons.wikimedia.org/wiki/File:Titanic%27s_A_Deck_promenade_on_portside.png) | 1.92 px at 980 × 729. High wire fit 2.022 m. Lower wire and exact chair positions remain provisional. |
| [Gymnasium](views/review56/56Gym.jpg) | [Boat Deck looking forward](https://commons.wikimedia.org/wiki/File:Titanic_outdoor_gym.jpg) | 5.38 px at 340 × 257. Five visible arches constrain spacing. Moving the camera one bay gives an equally good fit. |
| [Bridge](views/review56/56Bridge.jpg), [bow well](views/review56/56BowWell.jpg), [cradles](views/review56/56Cradles.jpg) | [Starboard bow](https://commons.wikimedia.org/wiki/File:Titanic_starboard_bow_by_Father_Browne.jpg), [departure](https://commons.wikimedia.org/wiki/File:1912_Titanic_Departure.jpg) | Visual checks of wing overhang, crane silhouette, falls and forward sightline. No measured change to boom angles, rig tension or chock placement. |
| [After court](views/review56/56AftCourt.jpg), [wake](views/review56/56Wake.jpg), [stern](views/review56/56Stern.jpg) | [After promenade](https://commons.wikimedia.org/wiki/File:Aft_A_deck_Titanic.jpg), [Cobh](https://commons.wikimedia.org/wiki/File:Titanic_leaving_Cobh.jpg) | Keep the paired high lights, open rail above and line of sight past the after cranes. These photographs cannot settle the full docking bridge equipment schedule. |
| [Dry dock](views/review56/56Rudder.jpg) | [Olympic-class stern](https://commons.wikimedia.org/wiki/File:View_of_the_stern_and_rudder_of_the_Olympic_in_drydock.png) | Compare the aperture and stock clearance only. The image does not establish Titanic’s paint division or centre propeller blade count. |

Run viewer/check-56.mjs for the hull sweep, all eight beam seats and both lamp bodies. The route suite passed 157,309 floor and headroom samples and 1,258,472 body samples. The phone layout check used Chromium touch emulation. WebKit was unavailable. This audit covers visible exterior groups and known photographic viewpoints. Unseen faces and individual fittings remain open for further evidence.
