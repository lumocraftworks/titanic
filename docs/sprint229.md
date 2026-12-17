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

## Shipwide screen

Run `node viewer/survey229.mjs` on the current export. It reads each whole regional model, the shell and the detail packages once. Of 7,883 navigation boxes, 1,660 were under a metre across on at least one axis with clear points 270 mm beyond both ends on that axis. This is a centre-line screen. It misses offset approaches and excludes objects defined outside the box list.

For each candidate, compare the bounding boxes of nearby triangles with the footprint expanded by 10 mm. Check above 40 mm up to standing headroom at 1.88 m, relative to the floor at the centre. A triangle crossing the top of this range also counts as high. Five overlaps remained at or below 460 mm. See the generated local file `output/low229.json`. Overlap alone cannot prove a safe landing.

| Deck and station | Model evidence | Decision |
| --- | --- | --- |
| Forecastle, 30.699 m forward, both sides | Chain, recess and strop, about 418 mm | Keep both guards at the hawse approaches |
| Boat, 124.26 m aft, both sides | Funnel 4 stay pins, about 440 mm | Keep the stay attachments and inclined wires protected |
| F changing room, 59.87 m aft, starboard | [Bench](../exterior/baths33.py), 460 mm | Keep the seat solid |

The A Deck return at 167.78 m also revealed a problem with square clearances around a rotated service panel. The corrected test measures radial clearance from its corners. Keep the 210 mm clearance and both platform guards.
