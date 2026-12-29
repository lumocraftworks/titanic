# 634 · Four landing doors on the C Deck promenade

Try the [forward door on port](https://rmstitanic.app/explore/?start=GATE634P) or the [after door on starboard](https://rmstitanic.app/explore/?start=GATE634S). Open it, sit down and look across the sill. Each leaf now carries both faces. The earlier moving plate hid an uncut hull and a second fixed panel on the promenade. The walk still stops at the ship’s side. The open position is for inspection. No gangway or boarding permission is implied.

![Two port landing doors opening outwards, the gap in the windows on Stuart’s photograph and the separate station problem at the house end](plan-634.svg)

## The photograph fixes an interval

Use [F. G. O. Stuart’s Southampton photograph, 10 April 1912](https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg), 5000 × 3677 pixels, with the bow to the right. Compare [the window count](sprint623.md). Between the two sets of dark windows, columns 408 to 457 span just over four local pitches. At 12 pixels per 1.37 m the interval scales to 5.59 m, close to the model’s 5.48 m.

Continue forward past the opening at column 493. Two smaller marks have intensity minima near 515 and 532, averaging rows 2236–2251. The local scale gives successive intervals of 2.51 and 1.94 m. The model has 2.57 and 1.80 m between the window at 161.32 m and the lights at 158.75 and 156.95 m. Perspective limits the comparison. The photograph cannot resolve a hinge in the pale interval or establish which room lies behind the small marks.

## The two doors on each side

The [court plan, exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) and [The Shipbuilder, June 1911, Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) show two separate outward arcs at the shell on each hand. The hinge lies at the forward end of each symbol. Follow the line labelled for large windows on the solid bulwark. A different pair of swings opens from the second-class stair house well inboard. The plans may share a source.

The [modern starboard and port profiles](https://titanic-cad-plans.website/titanic-plans/) support the pair but show straps at the **after** edge of the after leaf. Using the [same 144 dpi crops as study 623](sprint623.md), the starboard outlines run approximately from columns 552 to 603 and 654 to 706. The centres are near 169.38 and 166.76 m. The [port sheet](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) places the centres near columns 1071 and 969, or 169.35 and 166.76 m. The largest discrepancy from the existing centres is about 60 mm. Retain 169.40 and 166.70 m, with both hinges forward as drawn in the period plans. The as-built handing of the after leaf remains uncertain.

## Testing the wall from the hinges

Use the full columns below, with the bow to the right. The court image measures 13,249 × 11,481 pixels, Plate IV 11,120 × 5,600. For every pivot, subtract the distance in pixels from the hinge to the chosen wall divided by the [working scale](sprint623.md) from the fitted hinge station. The trial takes the pivot as half the 1.31 m width forward of each centre, at 168.745 and 166.045 m.

| Plan and hand | Crop origin and size | Aft / fore pivots | House / entrance | House end from the two pivots |
|---|---|---|---|---|
| 14b port | (3540,8990), 360 × 170 | 3726 / 3832 | 4229 / 4073 | 156.33 / 156.25 m |
| 14b starboard | (3530,10080), 360 × 180 | 3700 / 3815 | 4225 / 4074 | 155.79 / 155.93 m |
| IV port | (2310,1640), 1010 × 220 | 2792 / 2888 | 3278 / 3129.5 | 156.24 / 156.01 m |
| IV starboard | (2310,2730), 1010 × 220 | 2774 / 2895 | 3281.5 / 3137 | 155.68 / 156.10 m |

The first scale is 778 pixels per 19.2024 m and the second 38.85 pixels per metre. The nominal hinge spacing on the drawings ranges from 2.47 to 3.11 m. Even on one drawing the symbols vary. These are eight conditional projections from two plans. They put the entrance at 159.40–160.18 m and reproduce the gap of 3.72–3.85 m, compared with the present 2.655 m.

**Leave the two walls in place.** The [hospital landing](sprint618.md) ends near station 157.85 m. Try a 150 mm outer wall between the small light at 156.00 m and the next pair at 156.90 and 156.95 m. Keeping each current opening and 84 mm projecting sill allows a wall centre only between 156.319 and 156.514 m. That trial would put the two larger round lights onto the promenade side. It would also strand the chief steward’s and doctor’s doors, whose openings extend to 157.66 m. The next step is to test room assignments and the medical stair on both decks together. No C-102 or surgery light changes owner here.

## The inspection fit

The 1.31 × 1.94 m plates are separated by 1.39 m of standing steel. The cut is 1.21 × 1.84 m, with a 50 mm overlap and a 96 mm return. Its sill stands about 367 mm above C. The open leaf takes up a little of the clear width beside its hinge. Pin location, 90° stop, strap dimensions and returns remain fits. The yellow band follows the sheer at both ends of each closed leaf.

Assemblies 30 and 31 connect to shell records X982 and X983 on starboard, 60 and 61 to X948 and X949 on port. Their review status stays unresolved. An operable plate cannot establish a route across the water or close a lower-deck review.

The fixed stripe now stops where each door opens. On the first export the starboard plate faced inward. The two sides now have opposite face winding. [The stripe check](../viewer/check-234.mjs) follows the band across the fixed shell and shut plates at 3,924 positions. [The landing check](../viewer/check-634.mjs) also checks the direction of the inner face and the three outer colour bands. These checks establish continuity in the model. The exact paint boundary on a 1912 door remains an estimate.

After registration run `node viewer/check-634.mjs` with and without `--shell-only`. Each run checks 724 positions against fixed geometry, 6,848 sight and edge rays, 64 targets and 48 attempts to walk out. Test both new starts with `node viewer/test-634.mjs` against the local explorer. Repeat checks 10, 29, 53, 55, 56, 618, 623 and 627 for the surrounding assemblies, plate and glazing.
