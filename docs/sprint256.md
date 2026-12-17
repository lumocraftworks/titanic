# Study 256 · Follow the sleeve through the lining

The standing view at [the D Deck entrance](https://rmstitanic.app/explore/?start=PORT250) showed thin white arcs against the dark inside of the retaining ring. The earlier centre and eight offset rays were clear. A ray parallel to the centreline near the rim found exposed wall faces at all thirteen splayed lights in [study 250](sprint250.md) and [study 251](sprint251.md). The four new [F Deck assemblies](sprint255.md) use the same construction.

## Geometry

Keep the [profile drawing](https://titanic-cad-plans.website/titanic-plans/) station fixed in steel. Align the lining cutter with the sloping bore. The inside edge sits 8 mm inboard of the lining and the outer edge follows the hull at a 30 mm offset. At each vertex of the backing panel, use its distance from the inside edge to interpolate the station between these two centres. Use twelve clipping planes through the lining only. This leaves room around the existing 24-sided sleeve and keeps the outer loft unchanged. The splay and construction clearances are model decisions. The profile cannot establish their exact historic shape.

## Test and limits

Run `node viewer/check-256.mjs` on the Blender export. Across 17 openings, cast 192 directions at five distances from the axis spanning 88–92 percent of the structural radius. All 16,320 paths past the lining were clear. This is a test for lining interference. The separate checks in 250, 251 and 255 still require rays through glazing and preserve neighboring wall returns. View the angled fittings from both ends of the room to check how the sleeve limits oblique views.
