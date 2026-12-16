# Stern counter · profile correction

The [previous inspection](sprint56.md) checked the lights against a view looking forward. It missed the slope underneath them. The old exterior stayed at the full poop outline for another 2.06 m below the stripe on the centreline. Open **SternProfile** in Viewpoints to check the turn. Use **SternLights** to look up at the lettering from astern.

| Previous shell | Revised shell |
|---|---|
| ![Vertical counter](views/counter/oldside57.png) | ![Raked counter](views/counter/newside57.png) |

[Quarter view](views/counter/newoblique57.png) · [Viewer profile](views/counter/57SternProfile.jpg) · [Viewer from astern](views/counter/57SternLights.jpg)

## Evidence and fit

The [Harland & Wolff photograph of Titanic, Belfast Lough, 2 April 1912, page 23](https://storage.googleapis.com/siteassetsswd/874/docletter/20240730105450_77_A-Titanic-Memorial-The-Andrews-Memorial-Hall.pdf#page=23) shows the quarters drawing in above the rudder. The camera is oblique. Use it to check the silhouette. The [port elevation](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) puts the first change of slope close to the division between the white and black plating. [Bob Read’s hull lines, sheet 8](https://titanic-cad-plans.website/wp-content/uploads/2024/03/Titanic8-website.pdf) show a second bend near C Deck, then a shallower return to the sternpost. The drawings are related modern reconstructions. No original table of yard offsets was available for this revision.

At a rendered sheet width of 12,096 pixels, use approximately 37.6 pixels per metre from the 1:144 sheet size. In the profile crop starting at (270,670) the upper and lower changes of slope fall near (82,205) and (182,282). The half-breadth view gives a similar longitudinal difference. The 60 ft line meets the centreline about 295 pixels forward of the extreme stern. Measured values are rounded. The model retains the previous paint registration, begins its rake at the bottom of the yellow stripe and uses a 2.65 m setback to the lower knuckle. That registration is a simplifying assumption within roughly 0.2 m of the elevation.

| Centreline feature | Model station aft of forward well break | Height relative to model datum |
|---|---:|---:|
| Stripe underside | 230.96 m | −1.83 m |
| Lower knuckle | 228.31 m | −3.63 m |
| 60 ft above keel | 223.05 m | −6.14 m |

The transverse shape comes from editable half-breadth estimates in [counterForm](../exterior/controls.json). Stations in run60 pair the upper station with half-breadth and actual station on that waterline. The blend toward the quarters, fine rounding at the deck edge and exact knuckle positions remain provisional. No underwater dimensions were retuned. Additional sampling changed integrated displacement by about 0.18 long tons.

## Consequences and checks

* [The rigging-plan notes](https://rms-titanic.fr/otb/glossaire/titanic_name.pdf#page=1) give 18 and 12 inches. Apply those heights along the inclined surface. Seen from directly aft, the letters therefore look shorter. Use estimated vertical centre drops of 0.46 and 1.81 m below the white, superseding the upright registration in [hull markings](hull-markings.md).
* Keep the eight glazed lights above the rake. Seat the two closed lower fittings perpendicular to the local surface. Project adjacent seams onto the new plating. The window audit records revised positions on the sampled shell.
* The previous machinery flat pierced the new sides. Fit the floor and collision limits inside the lower outline and close the room at 227.85 m instead of 228.50 m. This is a model clearance allowance. The steering and warping machinery, door and approach points stay in place.
* Run viewer/check-skin.mjs for profile intersections, lettering height and stand-off, viewer/check-56.mjs for exposed interior panels, viewer/check-46.mjs for the two-way machinery routes, viewer/window-audit.mjs for the recesses and viewer/check-form.mjs for displacement and waterplane.
