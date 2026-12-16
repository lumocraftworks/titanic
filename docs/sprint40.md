# Sprint 40 · From the forward promenade into B Deck

Start at **BENTRY** facing aft. Open the port door with **E** or tap **Open**. Follow the passage past the baths to **BCROSS**. Turn toward the port side, then aft into the short recess and open B-16 on your right. The opposite entrance serves B-17 by the corresponding starboard route. The two sides connect across the ship forward of the baths.

## Three viewer reports

The reports came from build `a21c1b9`. Positions below give transverse x and station s in model metres, with positive s aft. Revisit uses the original walking position and view angles because face indices change on export.

| Position and view | Finding and correction |
| --- | --- |
| B002, −11.897, 17.227 looking aft | The pick hit deck planking at s 23.47. The blank wall beyond the pick bounds B-16. The [court exhibit](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) puts access inboard. [Reconstruction sheet 7](https://titanic-cad-plans.website/titanic-plans/) supports an end window beside each stair. Both end windows now look into cabins. The smaller side lights have opaque backing pending a glazing pass. |
| B002, same spot looking port | A railing occupied the same space as the plated side. Removed the overlapping rails and lining pieces, closed the gap at the foot and retained the cap and stair handrails. |
| A003, +12.341, 23.852 looking forward and up | The sightline passed through a gap under the bridge. Extended the overhead to the forward edge, spaced the posts and added the fascia, beams and curved knees on both sides. The [departure photograph](https://commons.wikimedia.org/wiki/File:1912_Titanic_Departure.jpg) and comparative profile constrain the silhouette. Beam sections and bracket radii remain estimates. |

## Evidence and limits

The forward face at s 18.12 and the outboard return at about s 26 register the court drawing to the existing model. The entrance centres at x ±3.71 retain the previous alignment. The 16 cabin labels run from B-1 through B-17 with B-13 omitted. Two bath compartments simplify the sanitary arrangements. These 18 fitted outlines sit within the broader planning volumes. Search for **B-16** or **B16** in the plan and expand the inferred rooms to jump aboard.

The [berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) supports provision for a sofa berth in B-7 through B-12 and B-14 and B-15. The [accommodation illustrations](https://www.encyclopedia-titanica.org/passenger-accommodation.html) guide the appearance of the furniture. The 22 beds, ten sofas, ten washstands and two baths are a proposed arrangement. The folded berths and sofas in B-16 and B-17, door swings, internal subdivisions and exact fixture positions are provisional. No texture work was added.

A narrow recess initially left no usable space in front of the B-7 and B-8 sofas. The revised layout continues the dividing wall forward to the cross wall and seats the sofas along the forward bulkhead. A test now checks for a clear standing position within each room in front of every sofa.

**Remaining gap.** The longitudinal passages stop at s 29.76. The central lavatory block is reserved. A through walk aft to the forward Grand Staircase still requires the intervening bays and their doors.

## Checks

- `node viewer/check-forward40.mjs` tests the exported shell, glazing, side lining and overheads.
- `node viewer/check-40.mjs` checks the 18 destinations, sofa approaches, both faces of 20 doors and 22 routes in both directions at three speeds.
- `node viewer/check-routes.mjs --survey` checks floor, body and head clearance across the surveyed network. This covers registered paths only.
