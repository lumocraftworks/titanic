# Sprint 08 · exterior openings and construction

[Study 10](sprint10.md) updates the stewards’ stair station, officers’ roof access, covered C promenades and stern frame.

[Study 09](sprint09.md) updates the wheelhouse entrances, wing approach, instrument count, central shell joints and fastener streaming described here.

## Registration

[Profile sheets 1 and 2 and expansion sheet 9](https://titanic-cad-plans.website/titanic-plans/) are Bob Read’s modern comparisons, not original yard offsets. No drawing artwork is bundled. Read the 1:144 profile sheets at 72 points per inch, giving 19.685 points per metre. The adjacent frame 1 labels bracket midships at about 3060.5 points on starboard and 2889 on port. Use s = 92.06 m there, increasing aft. Keel reference is about 1826.6 points down. Estimated locations are for modelling only.

## Shell

[Expansion notes](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic9-website.pdf) distinguish longitudinal seams from vertical butts, with flush regions, local side differences and a different treatment on the counter. The model samples heights from the elevation, following sheer, and fits lip and return geometry to the existing loft by ray intersection. The original surface remains the hydrostatic reference. Controls strakes, lap and plateFrames specify depths below B, exposed relief and a trial ten-frame stagger. These are representative joints. The individual butt schedule, doublers, varied thicknesses, flush exceptions, garboards and counter runs remain unresolved. Each detail group streams with its section.

## Opening schedule

[Starboard](https://titanic-cad-plans.website/titanic-plans/) and [port](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) controls are separate. In openings.json each ports row is a candidate centre s, height relative to local B sheer and approximate outer symbol diameter in metres, rounded from the two profiles. These are estimated from closed marks in deck-height bands, excluding duplicates and well air spaces. Small fittings can resemble lights and interrupted symbols can be missed. Treat these as working positions, not an inventory count. The larger C lights have flattened sides. Inner reveals, rim thickness and the visible glass proportions are provisional. The glass and closed leaves sit on the outside shell with proud framing, without cutting through to invented interiors.

The two candidates at s 55.70, relative height −5.39 m, intersect the D landing leaves. The generator omits both pending a clearer detail. Of 602 starboard and 608 port marks, 601 and 607 respectively remain in the model.

The S course has 20 identified coal doors to starboard and 21 to port with a port-only opening near s 46.4. The lower ash openings differ too. The D landing pair, after cargo ports and after C pair use elevation estimates. Classifications, hinges and pane dimensions require confirmation. The expansion does not establish the full port pattern.

## Windows and doors

The two runs of 13 and 29 screen lights follow the paired outlines on the elevation, at about 54 inches pitch. A solid end return bridges the crew screen and the beginning of the light run. The first 192 ft estimate had been measured from the transverse screen. The opening run now finishes near s 87.96 to clear the final measured light. Windows are shown lowered with open sight lines and distinct sills and guides.

Each B bay uses an individual longitudinal centre and one of two nominal widths. The B doors are located at the large rectangular outlines in the profile. The A house uses the grouped, divided and arched window types on [sheet 6](https://titanic-cad-plans.website/titanic-plans/). Room transitions, doors and port variations are approximate. The parked crew door follows the [1912 enclosure evidence](https://titanic-cad-plans.website/wp-content/uploads/2025/03/Crew-Stairway-article.pdf). The exterior leaves are static. Joinery does not grant access to unbuilt rooms.

## Forward houses and bridge

[Read, sheets 3, 6 and 7](https://titanic-cad-plans.website/titanic-plans/) give the swept wing footprint, projecting cabs, five wheelhouse windows, and different forward A and B window groups. [Bridge account](https://www.encyclopedia-titanica.org/on-titanics-bridge.html) describes the shelter’s open ends and transverse route. The forward view on sheet 3 and the frame 81F view on sheet 6 show nine forward shelter lights and one forward window in each wing cab. The shelter has clear apertures. Side and aft cab glazing, support sections and spandrels are approximate. A visitor can now cross behind the instruments. The wheelhouse itself remains closed. Window posts, thickness of the framing, the six instrument bodies, wheel, wing curvature and the cab interiors need measured detail. Navigation does not simulate the controls.

## Edges, names and access

The forward and aft well elevations give five and four low openings per side respectively. Their controls describe centre stations. Each well bulwark has open lower slots with two bars, a coping and a waterway. Internal waterways, grated outlets and the support knees under the Boat Deck use an estimated spacing. Plumbing below deck remains unresolved. The paired ladders on the front of the officers’ house are visible on the [forward elevation](https://titanic-cad-plans.website/titanic-plans/). They are static with no inferred roof access. The existing two functioning aft ladders now have extended handholds.

[Read on the rigging plan and letter application](https://www.encyclopedia-titanica.org/the-application-of-titanics-name-to-her-hull.html) gives 18 inches for TITANIC, 12 inches for LIVERPOOL. The original signwriter marked the plates. Narrow face geometry follows the local curve to indicate the lettering without a decal. The bow centre is near s −23.21. Stem and stern views informed spacing. The glyph proportions, surface clearance and baseline heights remain approximations.

## Fasteners and detail distance

[The Shipbuilder account of hull construction](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) covers riveting throughout the structure. A shank size alone cannot establish exposed head geometry. The model uses an estimated 21 mm head radius and 146 mm nominal pitch in `controls.json`. The 7,840 sample heads follow upper margins, four staggered courses and the promenade sash guides. The heads avoid the scheduled doors and side lights. Historical patterns at individual frames, flush rivets and repairs are unresolved.

The viewer streams heads with the bridge, amidships and after sections. Each batch covers up to eight longitudinal metres. The renderer shows a batch within 9 m of its bounds and hides it at 11 m. Section eviction releases the mesh. The distance test reduces drawing work. It does not reduce the bytes needed to download a section.

## Inspection

Press 0 and select Wings for the bridge elevation or Shelter for the wheel and telegraphs. For a walk, press 6, turn around and follow the starboard Boat Deck forward past the head of the crew stairs. Turn left into the shelter and cross behind the wheel. Press 7 for the promenade and Space to change eye height. Use Passage to inspect door hardware, Sashes for the screens and Rivets for the shell near frame 20F.

After rebuilding, run `node viewer/check-skin.mjs` to check the exported opening triangle totals on each side, hull names, instrument obstacles and detail visibility. The tests check consistency with the model schedule. Historical identification still depends on the source drawings and photographs. The full route test in `npm test` checks floor support and headroom against all seven assets. Generate comparison views with `node viewer/test-outfit.mjs Wings Shelter Passage Sashes BowName Liverpool Plating Rivets Gangways Coal 7`.
