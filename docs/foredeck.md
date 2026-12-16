# Exterior study 07 · bow and deck machinery

[Scene](../exterior/Outfit.blend) · [Previous controls](outfit.md) · [Plan registration](forecastle.md)

## Ground tackle

[The Shipbuilder, 1911, mooring arrangements](https://www.encyclopedia-titanica.org/working-arrangements-of-the-ships.html) describes the two 7¾ ton side anchors, the 15½ ton centre anchor in a well, and its centreline crane. The [court exhibit, page 2](https://catalog.archives.gov/id/5722336) shows the jib pointing aft. On the profile crop starting at pixel (11540,2650), the post rises from approximately (260,234) to (258,93), the jib terminates at (71,53) and the hook at (71,174). At 40.6 px/m these imply a 3.5 m post, 4.64 m reach and about 1.48 m to the hook. Registering to the stem gives a trial station of 32.4 m forward of the break. The starting route passes to port of the hanging block.

The side anchor centre is estimated from (285,368) on the same crop. Both cheeks follow the upper hull curve. Profiles, tackle, flukes and cheek projection remain estimates. The coaming marks the centre well but the deck has no recess and the hawse mouths have no internal bores. The earlier porthole markers above the forecastle deck have been removed. Edit anchorCrane and bower in controls.json.

## Mooring runs and breakwater

[Read’s machinery plan, figure 2](https://rms-titanic.fr/otb/glossaire/titanic_forward_c_deck_machinery_room.pdf#page=3) locates the three forward pairs of bitts and the two and three roller groups on each side. The forward capstan centres in the figure are 148 image units ahead of the after pair. Register that distance to the 8.35 m baseline on the model. [Deck sheathing study, figures 2–4](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Forecastle-Planking-2.pdf#page=2) adds the aftermost bitts, swept breakwater wings and steel-lined cable troughs. The adjacent single roller is tentative. Movable rail runs have been shifted to span the rollers.

foreBitts and foreLeads give metres forward, inset from deck edge and count. Zero inset denotes the inboard pair at 3.32 m off centre. Post profiles, bed heights, trough sections and the outboard clearance past each breakwater wing are estimated. breakwater contains the inner and outer points and trial height. Route tests pass outside each wing. They check current clearances and do not establish historical access permissions.

## Roof equipment

[Reading and writing room study, figures 1–3](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Raised-Roof-Ventilator.pdf) supports a 35-inch unit delivering horizontally to the port side of the second casing. The revised walking line goes outboard of its motor. The 35-inch and two 20-inch fans before No. 4 follow [Read’s addendum, figure 5](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Fourth-funnel-ventilators-and-skylights-addendum-1.pdf#page=4). The two smaller intakes face aft. galleyLights selects the interpretation with skylights near frames 52A–53A. The alternative connects directly to the roof. The evidence leaves the lights unresolved. Scroll, motor and duct dimensions are estimates. The larger unit’s rectangular outlet is provisional.

[Ventilator screens, figures 14–20](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Vent-screen-article.pdf#page=8) distinguish fidley gratings from other inlets. All three forward casings receive paired grates at both ends, with outlines simplified around the pipes. The study also calls the port tank-room unit a 35-inch fan. The current model follows the more specific pipe study’s 30-inch identification. The earlier grille and intake on that unit still need confirmation.

## Poop deck and air cowls

[Exhibit 14](https://catalog.archives.gov/id/5722336) places the skylights, paired capstans and aft stairs. [Read’s profile and overhead studies, sheets 1 and 3](https://titanic-cad-plans.website/titanic-plans/) inform the open rails, seating groups, ventilators, port forecastle cowl and ensign staff. Modern drawings serve as comparisons. The benches are a trial interpretation of the long divided slatted rectangles. Backrests, lengths, cowl openings, rail pitch and staff rake are provisional. The route splits around the centre equipment. The aft porthole markers previously above the open rail base have been removed.

The overhead study also suggests a longer bow crane and a breakwater reaching the rail. The profile used here is the court exhibit. The temporary aisle at the end of each wing preserves walking access until there is evidence of the exact crossing or step arrangement. It is not a documented route.

## Docking bridge

[Sheet 7, docking bridge views at right](https://titanic-cad-plans.website/wp-content/uploads/2026/06/Titanic7-website.pdf) supports the projecting centre bay, paired telegraphs, wheel, forward compass and two aft-facing ventilation intakes. [The 1911 account](https://www.encyclopedia-titanica.org/working-arrangements-of-the-ships.html) places one of the four Kelvin compasses here. Relative placement follows the overhead view using the existing platform width as a reference. The two instruments share a provisional profile. Details of dials, wheel spokes, brackets and below-platform runs remain estimates. The [screen study, figure 20](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Vent-screen-article.pdf#page=11) supports a square mesh for the two intakes.

The stern mooring groups use the same trial post and roller profiles as the bow. The afterBitts and afterLeads arrays use negative distances forward of the break. The sternmost roller alignment follows the local rail tangent.

## Spars, cargo boom and lookout

[The Shipbuilder](https://www.encyclopedia-titanica.org/working-arrangements-of-the-ships.html) gives 205 ft over average draught for the mastheads. The initial trial used the model waterline and gave z 48.6008 m. [Study 57](sprint57.md) supersedes this with a profile reading of z 47.08 m. The 1 in 6 mast rake is a trial fit to the [profile comparison](https://titanic-cad-plans.website/titanic-plans/). [Cargo-gear research](https://www.encyclopedia-titanica.org/titanic-cargo-gear.html) describes one heavy derrick aft of the foremast. It is shown stowed. [Lookout evidence](https://www.encyclopedia-titanica.org/on-titanics-bridge.html) gives about 90 ft above water and a 15-inch bell. This sets the trial lookout floor, subject to uncertainty about which part was measured. [Fleet’s testimony](https://www.titanicinquiry.org/BOTInq/BOTInq15Fleet01.php) estimates about 40 ft above deck. [AWA Review, figure 17](https://www.antiquewireless.org/wp-content/uploads/2002-AWA-Review-Vol.-15.pdf#page=113) supports the four-wire aerial. Sag, spreader sizes, stays, mast bands, crosstree and boom details are provisional. Downleads, signal equipment and running rigging are incomplete.

The first new mesh check found the centreline stem viewpoint beneath the jib. Moving it 0.65 m to port and reserving the low part of the jib keeps the approach clear.

## Engine-room light and exhausts

[Read’s Boat Deck sheet 6](https://titanic-cad-plans.website/titanic-plans/) shows the tank-room end elevations, a horizontal skylight cover arrangement and four bays per side with four round lights each. The centre trunk, louvres and bay positions use the current 119–130 m tank-room envelope. Rounds are nominally 436 mm clear in this trial. The aft air intake and second-class fan-room screens use [figures 16 and 19](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Vent-screen-article.pdf#page=9). The duct below the docking bridge uses a different square grille. The port fan body was moved outboard and its duct turned inward to keep the skylight footprint open. Its exact position, intake profile and clearance to the small return pipes need a measured section.

## Open evidence and geometry checks

| Area | What remains unresolved |
| --- | --- |
| Bow | Breakwater crossing, auxiliary anchor stowage, well depth, hawse cutouts and chain terminations |
| Stern | Kedge anchor, aftermost seat length, fairlead plates and rail openings, staff fittings and steering connections |
| Hull | As-built offsets, plate overlaps, opening schedule, propeller and rudder details |
| Superstructure | Remaining fan locations, skylight profiles, window subdivisions, doors, pilot house and bridge-wing equipment |
| Spars and boats | Cross trees, running lines, aerial feeds, deck attachments, falls, securing gear and individual boat interiors |

Use the previous [evidence register](outfit.md) for the other systems. These entries identify unfinished work. A successful walk or GLB check verifies the model’s behaviour, not its historical fidelity.
