# Sprint 57 · Bridge wings and mast positions

The two mastheads were too far apart in the model. The forward one moved aft
0.90 m and the after one forward 1.06 m. Both came down 1.52 m. The bridge
wing cabs moved aft 0.185 m. These are **model changes**. Their precision
describes the controls, not the accuracy of the historical reconstruction.

## Repeating the measurements

Use [Bob Read’s Titanic sheets 1–3](https://titanic-cad-plans.website/titanic-plans/)
at 144 dpi with [the frame 1 and keel registration](skin.md#registration).
These are comparative reconstructions. The two sides check the transcription
of one drawing set and do not give two independent historical observations.

At 1:144 each pixel represents 0.0254 m. Measure from the upper left. Station
increases aft from the forecastle break. On starboard take
`s = 92.06 + (6121 − x) × 0.0254`, on port
`s = 92.06 + (x − 5778) × 0.0254`. Use
`z = (3653.2 − y) × 0.0254 − 24.4242`. Zero is a fixed B reference plane.
Local sheer and deck crown vary.

| Feature | Reading and interpretation | Previous → revised, metres |
| --- | --- | --- |
| Foremast | Truck near (9540,838) and (2358,838). Subtract z/6 from the truck station for the axis at z = 0. | −3.55 → −2.65 |
| Mainmast | Truck near (2395,838) and (9503,838). Same 1 in 6 rake. | 179.96 → 178.90 |
| Both trucks | Read the crosspiece, excluding the small finial. | 48.6008 → 47.08 |
| Stowed derrick | Sheet 1, lower fitting around y 2595 and upper fitting near 1801. | Heel 1.10 → 2.45, head 22.91 → 22.61 |
| Wing cab | Side outline about x 8794–8877, centre 8835.5. Sheet 3 supports a window centre about 13.2 m off centreline. | 22.915 → 23.10, retain ±13.22 transverse |

[Norway Heritage’s account](https://www.norwayheritage.com/ships/titan/) gives 205 ft
above average draught. Adding that to the model’s loaded waterplane assumed
the two draughts were interchangeable. The profile height implies about
9.02 m draught if the 205 ft applies to this point. That is a consistency
check only. The photographs do not establish the actual loading or trim.
The lookout retains its separate provisional [height evidence](foredeck.md).

**Inferred details.** The revised collar fouled the old winch beds. The
profile places winches between mast and break, but their individual feet are
obscured. Use 1.00 m forward of the break instead of 1.55 m, retaining the
paired transverse arrangement. The tapered heel support, pin dimensions and
winch offsets need a dimensioned machinery plan. The six wing windows retain
0.783 × 0.877 m clear extents with an estimated 85 mm corner radius from
the side elevation. The inboard arch follows the [bridge study, figures
19–20](https://titanic-cad-plans.website/wp-content/uploads/2024/11/The-Instruments-and-Equipment-of-Titanics-Navigating-Bridge.pdf).
The windbreak, lockers, lamp, apron and rear return follow the cab.
[Controls](../exterior/controls.json) keep the stations and heights adjustable.

## Photographic check

The same hand-picked pixels and camera fitting method as [study 56](sprint56.md)
give these radial RMS errors in pixels. Refit each camera for each model.
Use the actual cambered roof centre for the wing landmark. These are fits to
the marked points, not independent validation or a conversion to physical error.

| Model view and photograph | Before → after | Largest remaining concerns |
| --- | --- | --- |
| [Departure](views/review57/Departure.jpg) · [starboard](https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg) | 13.76 → 12.06 at 1000 × 735 | Wing +18.0 px and counter +20.8 px horizontally. Stem and waterline differ vertically in opposite directions. |
| [Port bow](views/review57/PortBow.jpg) · [Southampton](https://commons.wikimedia.org/wiki/File:Titanic_leaving_Southampton.png) | 11.55 → 9.51 at 1000 × 600 | Foremast −15.4 horizontal, −7.8 vertical. Wing −6.1 horizontal, −7.4 vertical. |
| [Cobh](views/review57/Cobh.jpg) · [Browne](https://commons.wikimedia.org/wiki/File:Titanic_leaving_Cobh.jpg) | 5.23 → 4.24 at 900 × 670 | Mainmast −7.6 vertical, foremast +4.3 vertical. Funnel offsets within 4 px per axis. |

The counter and wing share a large shift in one view. Moving the cab alone to
match it would conflict with the profile. Recheck camera elevation, exact
corner versus centre picks and photographic distortion before changing the
counter, funnel centres or beam. A yard profile dimensioned to frame numbers
would outweigh these fitted estimates.

## Review and regression

[Bridge](views/review57/Bridge.jpg) · [Wing cab](views/review57/WingCab.jpg) ·
[Forecastle](views/review57/Forecastle.jpg)

Run `node viewer/register.mjs`, repeat with `--port`, then
`node viewer/cobh.mjs`. Blender saved and reopened the outfit and exported
the GLBs. Run `npm run build -- --static` and the following scripts with Node
under `viewer/`.

* `check-outfit.mjs` measures both end rings of each mast, collar clearance
  from the winch beds, boom heel and both wing lamps in the exported shell.
* `check-16.mjs` and `check-routes.mjs` check entry to each cab and return
  across the bridge, including side walls and the forward and after windows.
* `window-audit.mjs` covers 2,133 rows including the six revised cab positions.
  `check-10.mjs`, `check-skin.mjs` and `check-56.mjs` cover sightlines,
  lettering, stripe, exterior openings and 362,352 lower shell samples.
