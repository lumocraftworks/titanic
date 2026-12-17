# Study 252 · Storage and berths in C-28 through C-33

## Test the proposed chair and wardrobe first

On the [Titanic court plan](https://catalog.archives.gov/id/5722336) compare C-28 inboard of C-30 with C-29 inboard of C-31. Use the [C Deck strip](sprint28.md), bow to the right. The three-place reading and the [1911 accommodation account, figures 109–111](https://www.encyclopedia-titanica.org/passenger-accommodation.html) support a trial with two lower beds and one hinged upper. The wardrobe description for single rooms cannot establish one in each triple.

The fitted inner rooms are 2.93 m across by 2.28 m fore and aft. Two 840 mm wide beds with 100 mm margins leave 1.05 m between them. A stationary 490 mm chair tight to one lower leaves 560 mm. A 510 mm deep wardrobe leaves 540 mm before either leaf swings. Only 310 mm remains beyond a 1.97 m bed even if it touches one end wall. The central washstand and the entry use opposite ends of the aisle. These calculations exclude repeating our standard arrangement without crowding a bed or narrowing the route. A loose chair, wall cupboard, altered partition or another bed orientation remains possible. Keep the floor clear for now.

A separate discrepancy concerns the crossing. In [exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) inspect the branch immediately aft of C-26 and C-27. The door symbols for C-28 and C-29 appear on their forward walls. The current trial X457 and X458 uses the aft walls at station 44.08. Reconcile the whole branch and following baths against the 42.75, 44.55 and 46.40 m lights before shifting a threshold or permanently assigning a cabinet. See [study 238](sprint238.md) for the related issue farther forward.

## Trial metalwork and furniture

The [Project 401 first-class gallery](https://titanichg.com/project-401), [image 31](https://titanichg.com/img/p401_gallery/1/image31.webp), shows a divided wall rack above the lower bed at left and round guarded stands at the left edge above the basins. This is a modern visual comparison in a more spacious room. No cabin number, exact material or dimension is transferred.

* C-28 and C-29 each have a reversible 1.337 m slatted rack above the lower without the Pullman. Its three knees and two open bays leave the floor unchanged. The front wires and guard height are inferred. Leave racks off the beds beneath hull windows.
* Add one guarded circular shelf on the washstand stile in each of the six cabins. Retain one bowl. At C-30–33, a 32 mm upstand would overlap the tap feet on the shallow slab. A 9 mm backing fits behind them with its face 10 mm from the back edge. This thickness is a clearance trial.
* For the [four outer rooms](sprint30.md), fit the [figure 109 profile](sprint211.md) to 670 mm post centres. The stepped lining, brackets, catches and folded upper follow the narrower bed depth. Keep the upper inboard. Feet follow the local deck slope. No textures added.

## Verification

View the rack at (−7.915, −43.6) on C Deck looking forward and to port. Compare the inboard folded berth in C-30 with the window above its other lower. The six-cabin detail streams in room-bridge-2. The integrated export added 977,756 decoded bytes and 19,376 triangles there relative to study 248.

Run `node viewer/check-252.mjs` after export. All 132 fitting probes, 126 aisle positions and 54 sightline samples passed. The latter cover six C Deck lights including both sides of the crossing, extending 1.6 m inboard against streamed furniture. Checks 78, 82, 211, 214, 221, 231, 235, 238, 243 and 248 also passed. These results test the current model. Historical room-specific storage and access remain unresolved.
