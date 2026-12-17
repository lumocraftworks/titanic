# Study 198 · B Deck window returns and bedroom boundaries

Stand in B-90 at x −11.30 m, station 125.70 m. Face forward and to port across the bed towards the light at 124.00 m. Look down the wall at its forward jamb. The cabin extends outboard past the recessed doorway. Compare B-89 on starboard, then look aft from between the beds in B-98 on port.

## Evidence and registration

Use the 13,249 pixel scan of [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), [National Archives 5722336](https://catalog.archives.gov/id/5722336). Inspect columns 4,500–7,425, rows 7,460–8,670. Bow is right and port above the centreline. B-88 and B-90 share a transverse division that continues outboard behind the entrance recess. B-98 lies forward of the restaurant service bulkhead beside the larder. B-97 sits opposite on starboard. The [port profile](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) and [starboard comparison](https://titanic-cad-plans.website/titanic-plans/) supply the separate working elevation marks via [study 08](skin.md). The profiles are modern reconstructions.

For a local check set the promenade return at column 7,275 to s 79.84 m and the after service division near 5,125 to s 136.20 m. Interpolate at 56.36 / 2,150 m per pixel, adding station towards smaller columns. These are fitted anchors. The two sides of the drawn promenade return alone differ by about 14 pixels, equivalent to 0.37 m. The scan cannot establish millimetre clearances.

| Port feature | Approximate column | Local fit m | Existing model m |
| --- | --- | --- | --- |
| End of B-84 | 5,798 | 118.56 | 118.39 |
| Start of B-88 | 5,758 | 119.61 | 118.39 |
| B-88 / B-90 | 5,610 | 123.49 | 123.695 |
| B-90 / B-94 | 5,464 | 127.31 | 129.00 |

Both the current fit and this comparison place 124.00 on the B-90 side of the divider. The precise 135.90 assignment at the end of B-98 depends on the service bulkhead anchor. Retain this as a trial. The narrow division between B-84 and B-88 needs a separate examination alongside the casing and the corresponding starboard interval. The large discrepancy beside B-94 also affects the after stair hall. No partition, doorway, furniture or exterior mark was moved.

## Fitting the returns

[Study 194](sprint194.md) found 13 conflicts. Only three nominal 500 mm spans fit without crossing a transverse partition. Both marks at 124.00 clear the nearest face by 5 mm and the aft edge at 135.90 port meets the face exactly. In all three, retain the full outer pane. Form a 32 mm shoulder each side down to a 436 mm opening in the lining. With 24 mm projecting trim the inside width over the ends is 484 mm. The resulting gaps to the adjacent partition are 13 mm in B-89 and B-90 and 8 mm in B-98. These are joinery trials within the modeled walls. No measured yard section establishes this detail.

The [station audit](spaces/bays194.csv) retains the original outer margins. The ten cases at 49.10, 99.30, 103.00, 106.60 and 118.50 m on both sides remain backed. Each crosses a modeled partition. A narrower interior trim alone cannot resolve those conflicts. No matching light was assumed at 135.90 starboard.

## Room identification and checks

The viewer previously ended all 24 paired bedrooms at the entrance station. The wall probe there crossed empty space beyond the recessed entry. Follow the actual outboard divider 560 mm farther, exclude the vestibule and preserve the wardrobe boundary. The inventory checks the divider, both flanks of each entrance and the short return. It accepts a side pane only on the outboard ray and at the registered transverse plane.

Run `node viewer/check-198.mjs` after export. It checks 300 sightlines through all layers, the two shoulders of each light and the clearances beside both jamb and stool. It tests all 24 recesses against the room labels and physical faces. Rerun checks 42, 43, 190 and 194, then compare the window and inventory registers. The tests establish model continuity. They cannot resolve the historical partition stations, bed headings or washstand positions.

![B-90 stepped window](views/review201/201-REVEAL198.jpg)
