# Study 229 · Walking beside winches and crane bases

## What changed

The first four [forecastle crossings](sprint225.md) remain the only places where we step completely across a chain or rod. The next class of low fittings is the edge of a round machinery base. Keep visitors off the working machinery, let their feet clear its low outer lip, and follow the tangent when a visitor steers obliquely into a curved surface. A direct approach still stops. This is a visitor aid, with no claim about working practices in 1912.

[The Shipbuilder, mooring arrangements and figure 139](https://www.encyclopedia-titanica.org/working-arrangements-of-the-ships.html) and [the equipment chapter, figure 129](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) describe the equipment. See [study 66](sprint66.md), [Read's crane study](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Crane-article.pdf) and the [fittings register](fittings.md). The measurements below are of **our reconstruction**, not verified dimensions from a builder's drawing.

* Eight capstans on the forecastle and poop have a 490 mm seating radius, a working radius rounded up to 450 mm and low details reaching 184 mm at the pawls. Keep a 210 mm body clearance outside the working radius. Previously the poop stopped the visitor 780 mm from each centre. The new 660 mm limit releases 120 mm.
* Eight crane bases have 45 mm projecting rings with fastening details reaching 149 mm above the origin. Replace the square obstruction with the round pedestal for walking only. Preserve a separate guard at the access panel and the small crane's driver platform. Both A Deck stations remain behind the existing outboard limit. Keep all eight original conservative squares for door swing tests.
* Keep deck height unchanged. Scale the eye rise smoothly with proximity. Apply the same 35 mm movement subdivisions on every deck. The low edge does not provide a place to stand.

## Limits and follow-up

A collision rectangle carries a deck and four horizontal bounds, no height or hazard classification. Deleting short rectangles indiscriminately could admit visitors through hatch surrounds, railing feet and stays. We did not enable a universal obstacle-height bypass. Flat thresholds already pass without an extra camera motion. Further candidates need a checked footprint, measured height, clear headroom, usable landings and independent guards for adjoining machinery. Interior spaces without registered profiles retain their previous collision behavior.

## Repeat

Run `node viewer/check-229.mjs` after export. Check the 16 rings and fastener heights against the GLBs, all eight original crane envelopes, 84 tangential walks across 14 accessible bases in both directions at 1×, 3× and 6×, the two retained A Deck restrictions, six oblique slides and six direct stops on the poop. Repeat `node viewer/check-225.mjs` for the cable and linkage spans. At CHAIN225 cross the cable, then walk obliquely beside the starboard drum. Repeat on the poop at station 215.65 m, starting at 5.94 m from centre and heading aft.
