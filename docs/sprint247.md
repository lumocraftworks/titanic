# Study 247 · Upper plating, stern frames and the loaded waterline

## Evidence and registration

Use the [Titanic profiles](https://titanic-cad-plans.website/titanic-plans/) including the [port drawing on sheet 2](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) for the model's side, station and size schedule. Compare the visible rows and stripe in the [period photograph](https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg). Perspective makes the photograph unsuitable for measuring a hidden lining. [Project 401](https://titanichg.com/project-401) is a secondary visual comparison. No interior frame offsets or fittings were measured from it.

[The 1912 inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) gives a loaded draught of 34 ft 7 in, about 10.541 m. The model uses keel −24.4242 m and water −13.8832 m. Both G marks at station 91.50 m centre 63 mm below this plane. The port mark at 140.35 m is 384 mm below and had previously been counted as a lining obstruction. Retain all three surfaces until the drawing symbols, vertical datum and loading condition can be reconciled. This is a modeling hold, not a finding about how those openings were secured in 1912.

## Geometry

* [71 stations and sides](../exterior/ports247.json) keep the survey coordinates. Each row records hand (−1 port), station increasing aft, height, diameter, deck, treatment and absolute distance to the inboard face, in metres. A null face follows the local shell. Recompute precise heights from the profile and sheer before clipping.
* Open 65 C lights through upper plating and adjacent loft sections. Trace the stepped backing, including short returns in the peaks. Keep the side, paint boundary and opening centres fixed. Use the existing 24-sided recess on the streamed deck and eight clipping planes in the structural mesh.
* At C station 207.90 m both inferred frame knees intercepted the opening. Shift the paired posts and beam from 207.86 to 207.63 m. The offset clears the lights and is a reconstruction choice.
* Six D lights near the stern need the aperture checked against projecting rims and a steeply sloping hull. Retain the outer rims. Probe from 360 mm outside the centre datum so high rays start beyond the glass. The clear central area does not imply an unobstructed view across the full rim.

## Reproduction

Run `node viewer/check-247.mjs` after export. Nine offsets in both directions at each assembly gave 1,278 clear rays through transparent glazing. The bow envelope check includes the gold stripe and samples both sides of floating-point edge misses. The casing test only substitutes a pane for absent steel where the survey records an aperture. Inspect the [stern light](https://rmstitanic.app/explore/?start=PORT247) from the third-class space.

Together [245](sprint245.md), [246](sprint246.md) and this study clear 286 of 323 deferred lights. The [port register](spaces/ports237.csv) accounts for 1,003 through openings, 34 lining conflicts and three draught questions. Add the 170 C Deck cabin lights tracked as shell.CabinReveal.pane in the [window register](spaces/windows233.csv) for 1,173 through openings overall. This count covers the 1,210 registered side lights. It does not certify all windows, historical cabin assignments or sightlines from every seat.
