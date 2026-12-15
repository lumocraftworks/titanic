# Sprint 24 · D Deck dining and service

## Vertical control

The [1912 inquiry, D Deck](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes a gradual increase in D Deck sheer, reducing the usual 10 ft 6 in C–D interval to 9 ft 6 in aft and 9 ft forward. The [comparative profile](https://titanicverein.ch/wp-content/uploads/2012/12/planseitenriss.pdf) lacks a legible dimension for the start of that taper. The two existing aft and central heights were consistent with the report at their respective limits. Applying the central datum throughout the atlas was the error.

With C at −2.7432 m, the central D control is −5.9436 m and the after control is −5.6388 m. The [working model](../exterior/controls.json) interpolates the 304.8 mm difference between station 122.50 (start of the existing E rise) and 151.60 m (forward face of the existing service lobby). This adds 10.47 mm/m to the shared sheer. The service stair at 115.8344 m stays level with the first-class pantry. Both second-class staircases keep their existing endpoints. Camber cancels when comparing heights at the same transverse position. The atlas strips show centreline elevations.

The endpoints of the interpolation are inferred. A sheer drawing with measured offsets at the engine hatches would supersede them. At 151.60 m the different E and D taper limits increase the nominal 9 ft D–E spacing by about 54 mm. Neither the lining thickness nor that local difference is verified. The forward third-class landings retain their own control pending a separate forward survey.

## Room alignment and access

The [British inquiry, accommodation on D](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) establishes the order, approximate lengths, engine hatches and starboard hospital group. Use the [comparative D plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) for relative positions. The collection credit alone cannot authenticate the drawing as Titanic as fitted. In a 6,600 px full-width raster, crop from (1750,96). Forward is right. Centreline is near crop row 367, port above. The first-class dining room ends near column 1248 and second class begins near 102. Fitting those ends gives 24.25 px/m longitudinally. Scale across the ship separately by the local breadth.

| Control | Inquiry | Model stations aft of forecastle break | Model length | Plate check |
| --- | --- | --- | --- | --- |
| First-class pantry | 56 ft | 107.436–124.51 | 17.074 m | Galley partition at column 835 gives 124.47 m |
| Shared galley | 45 ft | 124.51–138.23 | 13.72 m | Turbine casing at column 504 gives 138.12 m |
| Service and hospital group | About 54 ft | 138.23–154.69 | 16.46 m | Pantry aft boundary at column 167 gives 152.01 m, 0.41 m aft of the retained lobby control |

The 107.436 m station inherits [Study 19](sprint19.md) and its approximate registration. The longitudinal differences above reflect a comparison between two representations. They do not establish survey precision. The plate shows the first-class pantry wrapping the uptake and engine casing, with routes either side, then the galley, port passage and a pantry abaft the turbine hatch. The drawing allows several interpretations of door leaves. The ten [thresholds](spaces/access.csv) X394–X403 are inferred, including the serving lanes at ±4.48 m. The port passage turns inboard into D060. The [1911 Shipbuilder account, culinary arrangements](https://www.encyclopedia-titanica.org/passenger-accommodation.html) and the comparative plate place a scullery to starboard of the galley. This supersedes the earlier port scullery guess. The plate also indicates a spiral near the bakehouse. Its destination, section and relationship to the present transverse crew stair need independent confirmation.

The [Sprint 16 stair](sprint16.md) retains a 2.5908 m transverse run and 0.9144 m width. Model E–D rise 2.7432 m uses 14 risers, D–C rise 3.2004 m uses 16. The aft return leads through a proposed 1.01 m side door to port. Inspect the landings via X088 and X089. The atlas still labels X182, X183 and X189 as proposals. No emergency shortcut, hospital door or additional stair is open. The walk tests physical continuity for inspection. They establish neither passenger permission nor segregated clean and dirty traffic. Link numbers following X393 changed with the added thresholds. Use the room and opening names when comparing earlier registers.

## Equipment and first-class seating

The [1911 comparative description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) records two ranges, 96 ft of frontage and 19 ovens. The geometry distributes 29.2608 m of frontage over four 7.3152 m faces, with 5+5+5+4 oven fronts. Double-sided islands, pot placement, worktable supports, serving shelves, crockery, wash trough and pipe runs are interpretations. The account places the flues below deck. The model leaves the overhead space clear.

In the same D raster, crop from (2995,96). The casings flank a central group, with repeated dining groups near rows 75, 150 and 225 on the port side and their counterparts on starboard. The two transverse returns near columns 295 and 550 guide the recessed bays. The [table schedule](../exterior/passenger.py) models 15, 5 and 13 tables in these three bands per side, two rows of six inboard and five centre tables. The longitudinal pitch varies to keep the approaches clear. Individual places and round tops are approximate. The screens, column bases and two rear doors leave continuous aisles at ±5 m.

The revised 83 groups provide 472 places, up from 402. The 1911 account near figure 76 gives 532. [Chirnside’s notes on Olympic](https://markchirnside.co.uk/wp-content/uploads/2022/12/Thomas-Andrews-Notes-1911.pdf) document changing capacity. A [later Titanic reconstruction](https://www.titanicconnections.com/the-wreck-of-the-titanic-a-tour-of-the-first-class-dining-saloon/) gives 554 places at 115 tables. Retain the inquiry’s 112 ft room length. Resolving the shortfall of 60 or 82 places requires an as-fitted table plan, especially the end bays and large tables between the casings. Do not treat the model as a seating chart.
