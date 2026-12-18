# Study 304 · Two intermediate flights of the forward Grand

Follow either side of the rail up from C to B and from B to A. A passenger coming from a lift can still walk outboard around the well and cross behind the foot of either stair. The entrance gates, the two C forward alleys, C-34 and C-35 stay on their previous marks.

## Which details are supported?

* Compare the [White Star first-class passenger print](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) with [NARA court exhibit 14b](https://catalog.archives.gov/id/5722336). Use [the crop register](spaces/grand292.csv) and [the previous survey](sprint302.md). Both B and C passenger details show a stroke running along the centre of the curved flight between two directional arrows. A rail with a terminal post follows that stroke. Its carving, height and section are working interpretations. The [recovered bronze](https://rmstitanicinc.com/titanic-artifacts/) is attributed to the after staircase. [The Olympic photograph catalogued as 1933](https://www.flickr.com/photos/64576608%40N08/7648481490) concerns flanking lamps. Neither places a specific figure on these two forward centre posts. Keep the D candelabrum and A figure separate.
* On the White Star C detail count twelve near-axis lines and seven on the transverse return. The B print is less clear. On local row 240 its darker centres run from about column 208 to 319, with weak or merged marks between 238 and 275. Both flights share very similar footprints, and the elevation permits a common fraction. **12 + 7 is an adjustable reading**, with lower confidence on B. The lines could include landing edges and the paired arrows can obscure individual treads. A builders’ stair schedule would take precedence.
* Each flight gains 9 ft in the [inquiry dimensions](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=12). Divide 2.7432 m by 19 for a nominal 144.38 mm rise. The turn moves up 86.63 mm from 60% to 12/19. The new proportion falls within both [profile bands](sprint302.md). Moving both landings keeps 117 mm between the upper edge of the C field and the next slab. A C-only change would leave 31 mm. The deck levels and lift travel stay fixed. [The unresolved width question](sprint232.md) still applies, especially between the cap and new central post.

## Keeping the walks measurable

X055 and X058 retain their IDs and nominal flight widths. Each now records two through lanes at ±0.79 m, from s 62.04 to s 57.54 on the turn. These are walking samples. The stair axis at x 0 remains the construction datum. The routes from both baize doors, the cross-deck cabin tours, the full ascent and the B entrance walk take the side lanes. The long return from the after Grand retains its previous approach.

Three head pieces close the C gap under B at the forward partition, lift and aft partition. They use the six chords of the deck on each side and stop at the well. The 76 mm drop and 14 mm projection are construction allowances to cover the measured slots. The unresolved [forward wall and passage registration](sprint302.md) precludes treating the head piece as evidence for the longitudinal placement of the wall.

Run `node viewer/check-304.mjs` after export and marker regeneration. It checks 60 walks with door collision, both paired flight markers, the centre handrails, tread and turn support, headroom across a 420 mm shoulder envelope and 588 probes at the C wall heads. Recheck the head rays in study 302, the raised fields and flower positions in study 232, and the marker review in checks 73 and 65.

## Results on the integrated model

Both pairs of approach markers were reached. Across 60 walks and 1,692 headroom probes, the lowest measured clearance was 2.222 m. All 588 wall head probes hit the intended vertical returns. In the highest row the sloping deck underside can precede the vertical face, so the test distinguishes them by face normal. The separate [C registration study](sprint309.md) found that the forward screen and adjoining cabins still need a coordinated shift.

The original C connectivity test started on the new divider. The revised [same-deck test](../viewer/check-44.mjs) starts 800 mm to port and requires the opposite approach in the same connected group before checking the rooms. The [cabin alley walks](../viewer/check-274c.mjs) climb on their own side of the rail with the doors active.
