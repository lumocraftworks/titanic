# Study 21 · The smoking room and verandahs

[Annotated plan](views/review21/plan.svg) · [Blender geometry](../exterior/Outfit.blend) · [Reservation scene](../exterior/Spaces.blend) · [Room schedule](spaces/spaces.csv) · [Door schedule](spaces/access.csv)

## What changed

The smoking room ended at station 151.00 m in [Study 20](sprint20.md), even though its raised roof ended at 156.30 m. The deck plan in [Bob Read’s bar-window study, fig. 9](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic-Smokeroom-Bar-Windows-revised2-1.pdf#page=6) places the port revolving door on the frame 71A line through the bar, aligned with the after end of the raised roof. The chimney projects forward of that line. The bar continues aft toward the stairs.

I kept the after Grand and both roof ends fixed. Moving the revolving door and the café partition aft by **5.30 m** resolves the large discrepancy. The aft café entries moved from 157.80 to 164.60 m alongside the stair enclosure. The second-class stair still bypasses A Deck. The main unknown is the absolute alignment of this entire group to the ship's frame grid.

![After Grand, smoking room, port-only revolving door and both café entrances](views/review21/plan.svg)

### Measure the same thing twice

Stations increase aft from the forecastle break. Port is negative X. Model dimensions use metres. An axis length, a wall-to-wall dimension and clear space in front of the hearth differ here.

| Measurement | Result | Interpretation |
| --- | ---: | --- |
| Old wall axes | 14.800 | 136.20 to 151.00 |
| Revised wall axes | 20.100 | 136.20 to 156.30 |
| Exported starboard aisle, wall faces | 19.996 | Raycast at X +5.39 m and 1.71 m above the floor. Excludes projecting trim. |
| Entrance axis to hearth backing | 18.430 | 136.20 to 154.63. The mantel and settee project farther forward. |
| Maximum breadth over bay axes | 18.940 | X ±9.47 m. Seat walls limit walking width. |
| A to raised roof surface | 3.505 | Ceiling liner about 3.37 m above A, lower beneath beams. |
| Café length and width | 8.30 × 6.60 | Inferred limits. Published 30 × 25 ft gives 9.14 × 7.62 m. |

The [1911 Shipbuilder description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) gives 65 × 63 ft, or 19.812 × 19.202 m. The [Titanic-specific account](https://www.encyclopedia-titanica.org/bastion-of-masculinity.html) gives 64 × 62½ ft, or 19.507 × 19.050 m. The measured length remains **18 cm longer** than the first and **49 cm longer** than the second. The measurement conventions of the sources are uncertain. The height figures differ as well, 12 ft 3 in versus 11 ft 6 in. Neither account establishes a finished wall survey for this model.

### Registration and evidence limits

* The [1911 hull description](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) gives 36-inch spacing amidships, reducing toward the ends. Using that pitch locally with the roof's after face as the 71A anchor puts an estimated 49A at 136.183 m and 80A at 164.530 m. These agree with the retained 136.20 and 164.60 m boundaries within 7 cm. This is a **relative** test. Counting 71 full pitches from the project's 92.06 m datum gives 156.982 m. The frame numbering origin, pitch transitions and drawing registration need checking before moving the whole structure. The 49A and 80A assignments are inferences.
* [Read’s elevation, sheet 6](https://titanic-cad-plans.website/titanic-plans/) shows two groups of four windows against the frame scale, then arched café lights. Each smoking-room projection now has a sash on each bevel and a pair across the flat. The earlier speculative side doors at 141.10 m conflicted with this arrangement and were removed. The two sides repeat the pattern. Exact openings, glazing bars and bevel angles are provisional.
* [The Shipbuilder, figures 82–85](https://www.ggarchives.com/OT/Titanic/TheShipbuilder-06-PassengerAccommodation.html) and the Titanic account support the U-shaped room, two approaches from the after Grand, curved seating around the coal fire, projecting surround and the port-only revolving door. The latter stays folded open for inspection. The promenade is the approach to the starboard café.
* Read’s figures 8 and 9 support **two** round windows serving the bar. The count is his interpretation of the evidence. The port offsets, bars and diameter are estimates. These are modeled openings in the roof wall. No illumination was added.
* The service layout follows the bar and pantry footprint in figure 9. Exact door centres, door widths, divider and equipment are inferred. The counter, shelf rails, bottles, glasses and tableware illustrate use. Their counts and placement are speculative. The menu and service routes make these rooms inspectable. No passenger right of access is implied.

### Walks to try

1. Choose **A7** and walk aft from the Grand down the port side of the casing. Turn toward the centre when the casing ends. **A11** looks aft between the two curved ends of the settee.
2. Take the port revolving door at **A10**. Walk aft through the café, turn outboard just beyond its doors and return along the promenade. The direct opening is on port only.
3. For staff access, turn inboard just forward of the revolving door. Walk behind the hearth, then aft past the counter. The pantry opens to starboard. The other staff doorway returns to the port café. Turn aft around the drum before crossing to the aisle.
4. **A14** shows the bays from the promenade. **A15** looks forward and down from Boat Deck at the two bar windows.

| Start | Seated · 1.15 m | Standing · 1.65 m |
| --- | --- | --- |
| A7 · After Grand | [Seated](views/review21/A7-seated.png) | [Standing](views/review21/A7-standing.png) |
| A8 · Hearth approach | [Seated](views/review21/A8-seated.png) | [Standing](views/review21/A8-standing.png) |
| A9 · Across the bays | [Seated](views/review21/A9-seated.png) | [Standing](views/review21/A9-standing.png) |
| A10 · Port revolving door | [Seated](views/review21/A10-seated.png) | [Standing](views/review21/A10-standing.png) |
| A11 · Fireside settee | [Seated](views/review21/A11-seated.png) | [Standing](views/review21/A11-standing.png) |
| A12 · Bar | [Seated](views/review21/A12-seated.png) | [Standing](views/review21/A12-standing.png) |
| A13 · Pantry | [Seated](views/review21/A13-seated.png) | [Standing](views/review21/A13-standing.png) |
| A14 · Bay windows | [Seated](views/review21/A14-seated.png) | [Standing](views/review21/A14-standing.png) |
| A15 · Roof windows | [Seated](views/review21/A15-seated.png) | [Standing](views/review21/A15-standing.png) |
| S8 · Port café entrance | [Seated](views/review21/S8-seated.png) | [Standing](views/review21/S8-standing.png) |
| S9 · Starboard café entrance | [Seated](views/review21/S9-seated.png) | [Standing](views/review21/S9-standing.png) |

## Verification

Rebuild the [exterior](../exterior/build.py) before compiling the [space register](../plan/build.py), then regenerate Spaces.blend and run `npm run build`. The viewer build validates the GLBs. The geometry and navigation tests use the same files as the browser.

```sh
python3 plan/check.py
node viewer/check-20.mjs
node viewer/check-21.mjs
node viewer/check-routes.mjs --survey
node viewer/survey-18.mjs
node viewer/test-atlas.mjs
node viewer/test-touch.mjs
node viewer/test-outfit.mjs A7 A8 A9 A10 A11 A12 A13 A14 A15 S8 S9
node viewer/plan-21.mjs
```

The shipwide walk suite checked 980 directed routes, 74,445 floor and headroom probes and 595,560 body probes. The seated and standing depth survey flagged zero of 3,809 sampled stations. The atlas includes 618 envelopes, 1,002 access records and 1,319 points. The three bar and pantry thresholds are recorded separately from the ten public openings. These checks establish modeled continuity along the sampled routes. An as-fitted drawing with frame ticks through the after Grand, café doors and second-class stair would be the most useful next evidence.
