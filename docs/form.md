# Exterior study 03 · hull and silhouette

[Current raised decks and routes](raised-decks.md) · [Study 03 scene](../exterior/Form.blend) · [Walkthrough](walkthrough.md) · [Route evidence](routes.md) · [Station controls](../exterior/loft.py)

Press **0** and choose **Profile** and **Dry dock**. This is a parallel projection, so the keel stays straight and the ends stay at the same scale as midships. Use **Bow**, **Stern** and **Bridge** for perspective views. Drag to orbit, scroll to zoom and press **H** to hide the display. A link ending in `/?view=stern&dry` opens the aft view directly. Other choices are `profile`, `bow`, `bridge` and `orbit`. Omit `&dry` to retain the sea.

## Registration and evidence

One unit is one metre. X increases to starboard. Station s = −Y runs aft from the forecastle break. The stem at the deck is s = −38.10 and the aftermost point is +230.9622. Keel Z = −24.4242. Use the [prior frame registration](exterior.md) and [vertical evidence](routes.md) with these qualifications.

* **Titanic 401.** The [inquiry description](https://titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) supplies the displacement check. The level water plane here represents 34 ft 7 in above the keel, Z = −13.8832. This condition is for comparison and does not recreate a particular day's trim. Use 850 ft between perpendiculars, 882 ft 9 in overall and 92 ft moulded breadth. Plating thickness is omitted.
* **Olympic 400.** The [museum catalogue, pages 1 and 6](https://cms.nationalmuseumsni.org/sites/default/files/2022-09/Digitised-Olympic-and-Titanic-Ship-Plans.pdf#page=6) identifies HOYFM.2010.73.12 as an Olympic displacement station redraw dated 15 November 1926. Its notes describe a propeller revision and otherwise unchanged Olympic hull form. Only the catalogue was available here. A scan could constrain the common body shape. Check the ends, shafting and revision against 401 before transferring offsets.
* **Britannic 433.** [Mark Chirnside, page 5](https://markchirnside.co.uk/wp-content/uploads/2022/11/Britannic_Length-1.pdf#page=5) explains the change to 93 ft 6 in moulded breadth. The extra 0.4572 m is significant. The [sisters together at Belfast](https://commons.wikimedia.org/wiki/File:Britannic_%26_Olympic_Sisters_Together_in_Belfast_Shipyard.jpg) also show different stages of fit. No Britannic breadth, boats or upper works were carried across.
* **Comparative lines.** Bob Read's sheet 8 for [Titanic](https://titanic-cad-plans.website/wp-content/uploads/2024/03/Titanic8-website.pdf), [Olympic](https://titanic-cad-plans.website/wp-content/uploads/2024/03/Olympic8-website.pdf) and [Britannic](https://titanic-cad-plans.website/wp-content/uploads/2024/01/Britannic8-website.pdf) gives useful visual checks on entrance, bilges, counter and aperture. At 1,250 pixels across the first two sheets the body-plan crops (1105,71)–(1220,181) matched pixel for pixel. Count this as one modern source. These sheets carry CC BY-NC-ND terms. No artwork, traced contours or extracted CAD included.

### Photographic controls

| Record | Use and limits |
| --- | --- |
| [Andrews Memorial Hall booklet, PDF p. 21](https://storage.googleapis.com/siteassetsswd/874/docletter/20240730105450_77_A-Titanic-Memorial-The-Andrews-Memorial-Hall.pdf#page=21) and [p. 23](https://storage.googleapis.com/siteassetsswd/874/docletter/20240730105450_77_A-Titanic-Memorial-The-Andrews-Memorial-Hall.pdf#page=23), Harland & Wolff collections | May 1911 bow before fitting out and 2 April 1912 stern in Belfast Lough. Check stem rake, flare, overhang and docking bridge. Tugs obscure parts of the waterline. |
| [Fitting out in Belfast](https://commons.wikimedia.org/wiki/File:Olympic_and_Titanic.jpg), [departure, 10 April](https://commons.wikimedia.org/wiki/File:1912_Titanic_Departure.jpg) and [second departure view](https://commons.wikimedia.org/wiki/File:Titanic_leaving_Southampton.png) | Compare bow shoulders. Prefer the completed Titanic for the projecting bridge cabs, rounded openings forward of the enclosed A promenade, and narrower B windows. Opening spacing, counts and returns are indicative. No calibrated perspective solution. |
| [Dry dock stern and rudder](https://commons.wikimedia.org/wiki/File:View_of_the_stern_and_rudder_of_the_Olympic_in_drydock.png) | Identification disputed. Use as class evidence for the opening between stern frame and rudder and protruding shaft fairings. No blade count inferred. |

## Adjustable reconstruction

The [loft](../exterior/loft.py) independently estimates half-breadths along horizontal slices. Cubic interpolation keeps the sharp entrance, broad middle body and fine run aft editable separately. The upper rows meet the [deck controls](../exterior/controls.json) and original bow. A fullness adjustment weighted toward the forward shoulder was fitted to displacement and waterplane. The checks below therefore measure consistency with those targets. Many different distributions can pass them.

The [builder](../exterior/build.py) adds separate rudder and shaft envelopes. Wing centres near ±6.1 m, 3.75 m above keel, terminating near s = 210 m, are estimates. Bossings intersect the shell. The assembly is unsuitable for fabrication or stability calculations. Propellers, shell plating, exact frame sections, camber aft, detailed counter, and exact post and bossing profiles remain unresolved. Ports are surface markers. The [deck generator](../exterior/decks.py) approximates bridge wings, coamings and promenade screens. Use the route register for access restrictions.

The [1911 machinery description](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) gives 24 ft 6 in × 19 ft funnel sections. [Read's funnel study, p. 3](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic-Funnel-Article.pdf#page=3) supports 1 in 6 rake and upper lips 163 ft 8 in above keel for 1 and 4, 165 ft 2 in for 2 and 3. These are absolute elevations. The local deck rise only affects the bases. Funnel stations, mastheads and stays remain approximate.

## Reproducible checks

After the [build](walkthrough.md), run `python3 exterior/loft.py` for the smooth area estimate and `node viewer/check-form.mjs` for the triangulated GLB. The second integrates the outward X component of triangle area times centroid X below the reference waterline. It checks port/starboard volumes, beam, keel, face direction and waterline edges. It excludes the separate appendages. At 35 cubic feet per long ton the exported shell gives the following results.

| Quantity | Model | Reference | Difference |
| --- | ---: | ---: | ---: |
| Displacement at 34 ft 7 in | 51,880 long tons | 52,310 long tons | −0.82% |
| Tons per inch immersion | 142.87 | 143.8 | −0.65% |

The [inquiry](https://titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) and [Samuel Halpern, p. 5](https://titanicology.com/Titanica/Stability%26Trim.pdf#page=5) give the comparison values. Exported volume is 51,417 m³ and waterplane area is 5,575 m². The smooth area estimate is 51,504 m³. Their difference includes the interpolation and tessellation choices. The 2% regression threshold is a project choice, not a historical tolerance.

Run `node viewer/inspect.mjs` after installing Playwright to capture the five views. Supply the server URL as an argument for a network check. Run `npm test` for both side routes and headroom. The scene, code and estimates were generated by Codex. Reference images remain outside the public assets.
