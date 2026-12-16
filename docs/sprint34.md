# Study 34 · Stair joinery and passenger connections

## Forward Grand Staircase

[The Shipbuilder, June 1911, figs 71 and 73](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes stair ironwork with bronze flowers and foliage, oak panelling and the three lifts between A and E. The lift illustration shows arched heads and repeated uprights. Compare [Olympic stair views](https://www.titanicpages.com/grandstaircase) and the [surviving clock panel discussion](https://www.encyclopedia-titanica.org/honour_and_glory.html). These are comparative controls. Keep the [existing station and fan fit](sprint14.md). The published 16 ft description does not specify the measurement line through the flared stair.

The five centre flights and ten returns now have profiled newels, under-rails and cast floral relief. The side walls of the Boat, A and B halls carry bevelled panel fields. The top landing has a beaded clock rim and reeded pilasters. The two figures remain schematic. The dome carries additional curved ribs and small bosses. The lift screens are closed and stationary. Repeat spacing, flower form, panel modules, profiles and gate detail are model choices. Each fine group uses the viewer’s 16 m close range. No textures or lights changed.

Compare [standing](views/review34/G1.png) and [seated](views/review34/G1-seated.png) with [study 19](sprint19.md). Use [CLOCK](views/review34/CLOCK.png), [DOME](views/review34/DOME.png) and [GATES](views/review34/GATES.png) for close inspection. The first run of the route survey covered 1,766 directed walks and 746,368 body samples.

## After C Deck returns

Read [NARA 5722336, exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) with the [comparative C plate](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf). In the 13249 × 11481 scan crop from (1840,9170), bow right. The break is at column 669, paired doors near 578, public-room forward wall 474, stair end 374 and machinery partition 25. The 18 ft hatch width spans roughly 230 pixels. Use about 41–42 pixels/m and the existing 198.96 m break. The observed stair end suggests about 206.1 m. Retain the previously tested 206.75 m lower stair foot and record the roughly 0.65 m residual. The earlier register placed the C return at the D landing limit of 209.32 m.

Two single doors let passengers skirt the four stairs and enter separate rooms. Two pairs lead outboard to covered recesses. The common room is to starboard. The bar occupies a port corner. Controls in thirdPublic set the forward and after partitions, recess station and door offset. C073 formerly combined bar and lavatories in the wrong place and now names the bar. C336–338 preserve the newly separated recesses. The 10.35 m lining deliberately stops short of the tapering shell. The full width, stern windows, service counter, door widths, hinges, frame spacing and furniture counts are provisional. The small emergency opening towards the steering compartment and the D forward access doors are still outside this walk.

The [piano study](https://titanicpiano.blog/2012/04/06/titanics-third-class-piano-and-general-room/) places the upright on the forward wall and describes wooden benches. The 88 keys, pedals, turned supports, slatted seats and table profiles are inferred. Compare [entrance](views/review34/WELL3.png), [general room](views/review34/GENERAL.png), [piano](views/review34/PIANO.png) and [smoking room](views/review34/SMOKE3.png). Run node viewer/check-34.mjs for two-sided targeting, swing clearance and 48 directed walks at three speeds. The exported mesh passed 10,008 body samples on these paths.

## What a tested route means

Run node viewer/check-routes.mjs --survey, python3 plan/coverage34.py and npm run build in that order after geometry changes. The [coverage register](spaces/coverage34.csv) records the first sample over 15 cm inside both axes of each nominal plan rectangle. The survey samples every fourth movement step plus endpoints on named levels. Stair transitions, half landings and jump viewpoints are excluded. The registry excludes 50 voids. Openable passage leaves are open in the mesh survey. The original hand-review dates in accuracy.csv are a separate measure.

A hit can represent a single part of a large group, including an isolated path tested from inside. It does not demonstrate a fully furnished room or a continuous walk from the gangway. Absence is a research and testing queue. Search the atlas for “Access unconfirmed” or “Route sampled”. A closed shell fitting does not count as an interior door.

## Repeat fittings and viewing distances

Compare [C-39](views/review34/C39.png) and [C-76](views/review34/C76.png) with [Welch’s Olympic C-76](https://commons.wikimedia.org/wiki/File:Olympic_C-76.jpg) and [The Shipbuilder passenger accommodation plates](https://www.encyclopedia-titanica.org/passenger-accommodation.html). The arched bed ends, turned posts and softened bedding are a shared furniture study. The photograph cannot establish an identical fit in each Titanic cabin. The same limit applies to the [chair study](views/review34/CHAIR34.png) based on the [museum chair](https://collections.mcny.org/Collection/Deck-chair-24UAKVKOL0.html). Compare the arms, pivots and promenade supports on both sides with [Read’s overhead reconstruction](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Boat-Deck-Underside.pdf).

Use [working arrangements](https://www.encyclopedia-titanica.org/working-arrangements-of-the-ships.html), [electrical equipment](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) and [Read’s crane study](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Crane-article.pdf) for the boat edges, davit bearings and crane sheaves. Section profiles, fastener counts and pivot dimensions are estimates. Inspection lighting remains unchanged.

Eleven optional C Deck furniture files load near the current or projected eye position. The three main walking files together went from about 108 MB to 90 MB. A full tour can load another 42 MB of cabin fittings. Draw groups appear within 12 m and remain visible to 14 m. Run node viewer/check-skin.mjs to test visibility and eviction. The route survey uses the navigation geometry independently of download timing.

## Remaining gaps

The final survey covered 1,782 directed routes with 94,239 floor and headroom probes and 753,912 body probes. Of 855 non-void volumes, 574 have a route sample and 281 have none. E, F and G account for 156 of the unconfirmed volumes. Follow up at both ends of each passage, including the D landing and B boarding entrances. Separate historic restrictions from missing partitions and missing route tests. The forward lifts remain stationary. Use either side of the lift bank to reach the stairs. The after C smoking room now gives directions to the D stair.
