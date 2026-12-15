# Exterior study 06 · deck equipment

[Generator](../exterior/build.py) · [Walking controls](walkthrough.md) · [Previous scene](fittings.md)

## Boats and davits

The [1912 inquiry equipment table](https://titanicinquiry.org/BOTInq/BOTReport/botRepLSApp.php) gives 14 clinker boats 360 × 109 × 48 inches, two cutters 302 × 85 or 86 × 36 inches and four folding craft 329 × 96 inches, 36 inches deep when erected. Cutter 1 takes the wider beam as a working assumption. The 0.43 m folded height is estimated. The cutters hang outboard, with C and D inside and A and B above the officers’ quarters. The [boat account](https://titanicinquiry.org/BOTInq/BOTReport/BOTRepBoats.php) supports odd numbers to starboard. Open interiors show inspection geometry. Covers and loose stores are omitted.

[Bob Read’s foundation study, pp. 10–11](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Davitplacement-Article.pdf#page=10) gives frame offsets from the iron plan and photographic evidence. Each pair in davitOffsets specifies signed frame number and shift in inches, positive aft. From s 92.06 use the local 36 inch pitch and those offsets. Split adjacent arms either side of their shared base station. [Read’s boat study](https://titanic-cad-plans.website/wp-content/uploads/2024/10/30-ft.-lifeboat-article.pdf) informs the keel, four thwarts and half chocks. The sections, rise, lateral positions, davit cheeks, fall leads and exposed ribs are approximations. Only representative timbers are shown.

[The Shipbuilder, 1911, figure 143](https://www.encyclopedia-titanica.org/working-arrangements-of-the-ships.html) describes the twin frame and single handle shared between adjacent Welin quadrants. Four lines of four boats give twelve twin frames and eight end frames. The sectors, teeth and gear are representative and static. The inspection view targets the shared starboard foundation near frame 50 forward.

## Tank room ventilation

[Read’s pipe study, figures 15–17](https://www.titanic-cad-plans.website/wp-content/uploads/2023/06/An-Analysis-of-the-Layout-of-Water-Pipes-on-Titanic.pdf#page=11) shows a 30-inch port fan bridging the pipe group, with two mushrooms and one duct to starboard. The port opening targets about 60 inches clear beneath the rising duct. The [screen study](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Vent-screen-article.pdf) distinguishes several intake types. The diagonal grid here is an analogy to exposed fan openings. Exact grille, motor, elbow height, centres and mushroom sizes remain provisional. This covers one roof.

## Guard rails

[Read, figures 1–12](https://rms-titanic.fr/otb/glossaire/titanic_railings_forecastle.pdf) compares the Olympic arrangement with Titanic. On the forecastle the top is 42 inches high, with five bars above a 7½-inch plate and six across the aft break. The six portable runs per side are shown installed. The gap either side of the hatch span has a brace. Edit portable in controls.json to revise tentative limits. The release collars are schematic. Stair mouths stay clear. Other open side runs use the same trial post pitch and five-bar pattern by analogy. Existing short transoms, roof guards, well and poop details still need individual evidence. Only the main rail and posts remain at distance.

## Forecastle gear

[Exhibit 14](https://catalog.archives.gov/id/5722336) uses the [break and stem calibration](forecastle.md). It shows a pair of steam winch bodies by the break, one winch behind No. 1 hatch, two vertical windlasses around 21 m forward of the break, four capstans, two cables leading to deck openings near 32 m and a centre anchor. [Read on anchor handling](https://www.encyclopedia-titanica.org/the-structure-and-function-of-anchor-handling-equipment-aboard-titanic.html) identifies the Napier vertical type. Centre anchor profile, stud pitch, brake shapes, guide heights and deck penetrations are illustrative. The machinery below deck, anchor crane and outboard anchors remain unresolved. The collision envelopes allow passage between the chains.

## Funnel equipment

[Exterior details, figures 2–15](https://rms-titanic.fr/otb/glossaire/titanic_exterior_of_funnels.pdf) gives an approximately 18 ft 6 in smoke band, five painters’ sheave brackets on either side, a forward ladder, and roughly 17-inch forward and 15-inch aft escape pipes. The flange is informed by Britannic. The upper and lower bands follow the inclined rim. The visible whistle groups make no claim about [whether the after pairs sounded](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Whistle-Article-1.pdf). The drawn [water arrangements](https://titanic-cad-plans.website/wp-content/uploads/2023/07/Water-Pipes-on-Titanic.pdf) guide the distinct groups on each face. The two ends of each No. 1 loop stop at the casing pending a trace to the tanks. Bend heights, whistle sizes, standoff, sheaves and ladder pitch remain estimates. Shroud eyes meet the lower band, with a reduced set of stays and provisional lower attachments. Rivet courses are omitted.

## Inspection

Open the [Blender scene](../exterior/Outfit.blend) or select 0 in the viewer and choose Boats, Davits, Vents, Forecastle or Funnels. Use 1 and 6 with Space to compare seated and standing views. The working scene is generated from blockout/forecastle.blend. Changes in the generated file are overwritten on rebuild. Run npm run build after Blender, then node viewer/check-outfit.mjs and npm test.
