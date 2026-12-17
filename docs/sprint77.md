# Study 77 · Promenade survey and bridge loading

## Marker review

Start with the 614 unsampled points from [Study 73](sprint73.md).
[New walks](../viewer/routes77.js) traverse both inner A Deck promenade
lines at 11.55 m off centre, from stations 54.35 to 165.08. Earlier tracks
at 11.90 m passed at the limit of the 350 mm test. Keep the same tolerance.
The new walks also return through both B second-class landing approaches,
the B Grand entrance, two public room returns and the port recess on C,
the F leisure passage, the Boat Deck officers’ return, the C library,
the B pantry and the D spiral approach. No wall was removed.

The 13 round trips cover 33 additional points, including 22 previously
unmatched promenade markers. Boat081 joins the main route group.
Recheck both directions, floor, headroom and body clearance with
`node viewer/check-routes.mjs --survey`. Run plan/paths37.py and
plan/access35.py on the traces and refresh the register per [Study 69](sprint69.md).

X919 remains open. A direct approach from x 1.90, station 155.40 on A
stops at the wall near x 2.23. Check a return around the fireplace.
The four D dining aisle points X905–908 and port pantry point X914
also require investigation. An unmatched point does not in itself
establish a missing door. The [outstanding register](spaces/exceptions69.csv)
distinguishes estimated thresholds, fixed gates, closed hull fittings,
casing conflicts and hatch projections. Verify each against the appropriate
plan or schedule before changing a historical boundary.

## Loading comparison

The former [furniture grouping](https://github.com/lumocraftworks/titanic/blob/651b1ea/exterior/fit28.py)
combined styles across levels. A combined object spanning B and Boat Deck
could not be removed when viewing a lower deck. Include the level in its
batch name. Preserve mesh detail, file count and the existing prefetch policy.

| Eye height, m | Required bridge bytes before | After | Saved |
| --- | ---: | ---: | ---: |
| −17 | 26,939,108 | 16,525,620 | 38.7% |
| −10 | 37,037,736 | 26,624,252 | 28.1% |
| −2 | 31,627,224 | 31,602,728 | 0.1% |
| +4 | 23,075,576 | 12,662,088 | 45.1% |

This compares uncompressed GLBs selected by deckPieces on the isolated
651b1ea ship before merging other studies. Extra prefetch and cached files
can change actual loads. No frame rate, GPU memory or latency claim follows.
Save decks.json and the deck GLBs from the baseline in output/before77.
After exporting the regrouped ship run
`PREVIOUS_DECK_EXPORT=output/before77 node viewer/check-77.mjs`.
This checks the regional triangle totals across revisions. Without a
baseline the test compares names, vertex and index counts, and bounds
between each regional GLB and its hosted pieces, then checks the access survey.

## Integrated check

The merged model passed 3,966 directed routes with 161,601 floor and
headroom samples and 1,292,808 body probes. The graph has 29,689 nodes.
Of 1,885 access points, 1,304 have nearby samples and 581 remain for
review. The two main bridge files now carry 244,794 triangles in the
always-loaded group and 252,218 in the upper group. All three regional
partitions matched the full export by mesh name, bounds and geometry counts.
