# White upper hull and lettering

[The revised stern profile](counter.md) supersedes the upright stern lettering fit below.

This replaces the full B–C paint depth in [Sprint 51](sprint51.md). The images show the same shell cameras before and after, with inspection lighting and no textures.

| View | Previous | Revised |
|---|---|---|
| Starboard bow | ![Previous bow](views/markings/oldbow56.png) | ![Revised bow](views/markings/newbow56.png) |
| Counter | ![Previous stern](views/markings/oldstern56.png) | ![Revised stern](views/markings/newstern56.png) |

## What was specified

Bob Read reproduces the rigging plan in [The Application of Titanic’s Name to Her Hull, figures 1–2](https://rms-titanic.fr/otb/glossaire/titanic_name.pdf). TITANIC is 18 inches (457.2 mm) high at both ends. LIVERPOOL is 12 inches (304.8 mm). Those are the outside heights of the model letters. The stroke outlines are approximations. The bow uprights lean forward with the sheer.

## What was measured

Use Bob Read’s [Titanic Plans, sheets 1–3](https://titanic-cad-plans.website/titanic-plans/). These are modern reconstructions by the same author. At full size, 1 to 144 and 144 dpi, one pixel represents 25.4 mm. Coordinates below start at the upper left of the landscape pages. Readings are approximate to several pixels.

* The fore well break is station zero, increasing aft. Register sheet 1 at x 6121 and sheet 2 at x 5778 for station 92.06 m. The central A at x 10659 and 1239 respectively gives about −23.21 and −23.23 m. Keep the existing −23.21 m. The seven letter centres follow the starboard spacing, reversed on the port side.
* On [sheet 2](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) the stern annotation identifies the dashed lower edge of the yellow stripe. At x 1239 the plating top, dashed edge and name centre lie near y 2643, 2713 and 2733. This gives drops of about 1.78 and 2.29 m from the cap. The model uses a 190.5 mm lip, 1.46 m from deck edge to yellow and 127 mm of yellow. The name centre is 2.07 m below the local centreline B datum, allowing for camber. It was 3.19 m below. The white depth including lip changes from 2.934 to 1.651 m.
* The same drop to the lower paint edge is about 70 pixels at station 213, 62 near 221 and 51 at the counter. Model targets are 1.78, 1.57 and 1.30 m. Intermediate depths in [controls.json](../exterior/controls.json) are interpolated fits. At the wells the line runs 179 mm below the bulwark top, allowing clearance for the two low lights. The curved returns stay white. See the [departure photograph](https://commons.wikimedia.org/wiki/File:1912_Titanic_Departure.jpg) for the contrast at the wells.
* At 288 dpi on sheet 3, the aft elevation near x 26991 has the cap and two word centres around y 5512, 5635 and 5747. Those projected drops are 1.56 and 2.98 m. In figure 4 of the lettering study the word centres fall roughly 0.53 and 1.70 white-band depths below the white. With 1.17 m of white this suggests drops from the cap of 1.79 and 3.16 m. The model uses 1.72 and 3.13 m, leaving room for the full-height upright letters on the simplified counter. Centre spacings are about 0.63 and 0.50 m from the elevation.

## What remains uncertain

The 127 mm stripe is a working estimate from figure 3, roughly nine pixels against a 32-pixel letter. Perspective, print contrast and counter curvature limit the photographic comparison. No dimensioned yard offset for either word or stripe width was established. The [colour guide](https://titanic-plan.de/downloads/color-guide.pdf#page=6) informs the colour separation. [Sprint 56](sprint56.md) adds the upper lights visible in figure 4.

Rebuild with exterior/build.py. Run viewer/check-skin.mjs against the GLB for both sides, letter heights and boundary drops. Run viewer/check-form.mjs, viewer/check-27.mjs and viewer/window-audit.mjs for hull and sightline checks.

## Rudder and stern frame

The [colour guide, pp. 3–4](https://titanic-plan.de/downloads/color-guide.pdf#page=3) distinguishes the lower red antifouling from the black topsides. See also [Application of Paint to Titanic’s Hull](https://www.encyclopedia-titanica.org/application-of-paint-to-titanics-hull.html) and the [stern profile measurements](sprint10.md). Extending the hull boundary across the rudder is a reconstruction inference. No separate yard paint dimension for the stock or bearings was located.

Use the existing model draft of 10.541 m above keel for both colours. The fixed frame, stock, blade, bearings and close-up hardware share that plane. The water visibility toggle has no effect on paint. Run viewer/check-10.mjs to check the exported heights and maximum width. The inspection image shows the base shell with the sea hidden.

![Port rudder in dry dock](views/markings/rudder.png)
