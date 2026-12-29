# How wide was E Deck at bulkhead O?

**Keep the hull at O for now.** Our model places the port edge 10.04 m from the centreline. The deck plan suggests 11.37 m. A separate check using transverse sections gives about 10.30–10.42 m. Widening E to the printed outline would put its edge just outside the current D Deck above. The smaller difference from the sections remains open.

![Section of the exported hull at O and a comparison of the E Deck edge with two readings of the body diagram and the printed plan](plan-548.svg)

## Why the drawings disagree

[Study 542](sprint542.md) measured the working passage on [The Shipbuilder, 1911, Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up). Its outer stroke gives 11.37 m when scaled by [54 ft between N and O](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php). The [comparative E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) gives 11.35 m. The prints may share a source. Neither identifies the height represented by that outline. Retain the wall and doorway evidence independently. Scaling the whole plan to fit the shell would shift the passage inboard.

[Samuel Halpern, Appendix B, pages 10–11](https://titanicology.com/Titanica/Stability%26Trim.pdf#page=10) shows a body diagram with 25 numbered sections. This modern secondary study uses builder plans. Its small illustration limits how closely we can locate a curve. The [museum catalogue, page 6](https://cms.nationalmuseumsni.org/sites/default/files/2022-09/Digitised-Olympic-and-Titanic-Ship-Plans.pdf#page=6) separately lists the Olympic displacement stations under HOYFM.2010.73.12. Obtaining that 1926 redraw and checking the propeller revisions would strengthen the comparison.

## Reproduce the section at O

Use the [study 355](sprint355.md) after perpendicular at station 221.3968 m. Measure forward in 24 equal intervals over 850 ft, starting with section 1 there. Each step is 10.795 m. Sections 3 and 4 lie at 199.807 and 189.012 m, bracketing [O at 194.0836 m](sprint133.md).

On page 10 crop a rectangle 152 × 230 PDF points at (159, 320) for the aft half and (303, 320) for the forward half. Measure from top left and render at seven pixels per point. Use local pixel coordinates. In the aft crop the keel line lies near row 1513 and the blue 32 ft 3 in waterline near row 854. Their separation puts 48 ft near row 532. The underlying grid puts it at 518. Preserve both readings. Interpolate across lettering and use the **numbered curves**. On these upper rows take 1035.5 as the centre column and 77.5 as the [46 ft half-beam](form.md). Multiply the distance from centre by 14.0208 / 958.

| Row | Columns at sections 2, 3, 4, 5 | Diagram half-widths in m | Exported port half-widths in m |
| --- | --- | --- | --- |
| 342 | 521.5, 307, 194.5, 138 | 7.52, 10.66, 12.31, 13.14 | 7.88, 10.43, 12.04, 13.13 |
| 532 | 713, 439, 259.5, 165.5 | 4.72, 8.73, 11.36, 12.73 | 5.05, 8.59, 11.09, 12.72 |
| 518, alternate 48 ft line | 702, 429, 253, 162.5 | 4.88, 8.88, 11.45, 12.78 | Compare with row 532 |
| 705 | 801, 544, 335, 206 | 3.43, 7.19, 10.25, 12.14 | 3.84, 7.28, 10.19, 12.24 |

The E edge at O stands 14.644 m above keel, close to 48 ft. A straight line between sections 3 and 4 gives 10.12 or 10.24 m. Use the [loft’s cubic interpolation](../exterior/loft.py) with adjacent sections 2 and 5 to obtain 10.30 or 10.42 m. Vary each column by ±10 pixels and shift all stations together by ±0.5 m, comparable to the registration difference in [study 354](sprint354.md). The 64 combinations span 9.98–10.73 m. Only the first calibration includes 10.04 m. These trials measure sensitivity to selected reading errors. The original section dimensions remain unknown.

## Check the full waterplane

Run `node viewer/check-548.mjs` after export. The [check](../viewer/check-548.mjs) reads the shell and repeats the section tests. At row 854 use columns 1030 to 75 aft and 26 to 985 forward to calibrate each half. Treat the unresolved middle sections 10–16 as full beam and the end ordinates as zero. Apply Simpson’s rule to both the widths and their longitudinal moments. Counting the intervening unnumbered curves as full stations gives only 49,006 sq ft.

| At 32 ft 3 in above keel | Area in sq ft | Centre of flotation in ft forward of the after perpendicular |
| --- | ---: | ---: |
| Halpern, Appendix B | 59,889 | 415.00 |
| Hand readings, 25 sections | 59,694 | 414.67 |
| Export, same 25 sections | 59,371 | 411.35 |
| Export, intersecting individual triangles | 59,351 | 411.33 |

Halpern gives 59,899 sq ft on page 6. Use the Appendix B result for this check. The [inquiry displacement](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) of 52,310 long tons applies at the deeper 34 ft 7 in draught. The export gives 51,880 long tons and 142.87 tons per inch against the 143.8 reference on Halpern’s page 5.

## Where to look next

Sections 18 and 19 lie forward at stations 37.882 and 27.087 m. At 32 ft 3 in the diagram gives 13.76 and 12.92 m against 13.03 and 12.14 m on the shell. The [1911 G plan on Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) also suggests a fuller shoulder. At 10,940 × 5,600 pixels, use bulkheads E and D at columns 7491 and 8128. At columns 7520 and 7938 read rows 1797.5–2839.5 and 1820–2808. These give 13.46 and 12.76 m against modeled G edges of 13.04 and 12.22 m. G sits slightly above that comparison waterline here.

As a sensitivity test, apply the section differences to copies of submerged vertices, starting at zero correction 3.66 m above keel and reaching full correction at 32 ft 3 in. Retain it to the deeper plane, cap the beam and taper within 1 m of centreline. The trial gives 52,003 long tons and 143.66 tons per inch there. At the lower plane it gives 59,690 sq ft and 414.46 ft. Moving the start to the keel or 7.32 m changes the load displacement to 52,066 or 51,943 tons.

These results partly reflect fitting to the same figure used for comparison. The trial does not establish smooth hull lines or test the junctions with decks, plates, lights and shafts. Check the forward sections against another source before changing geometry. No hull, route or accessibility count changes here.
