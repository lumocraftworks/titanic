# A mirror wardrobe between the door and bed

[Enter B-9](https://rmstitanic.app/explore/?start=B09), walk a little farther toward the settee, then turn toward the bed. Look aft to see the mirror door. It opens toward the bed while the entrance door swings toward the washstand. [B-10](https://rmstitanic.app/explore/?start=B10) reverses the arrangement.

![B-9 plan with the wardrobe, the two door swings and a path to the mirror](plan-417.svg)

## What supports this choice

[The Shipbuilder’s 1911 account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) includes a wardrobe among the standard furnishings of a single room. The [berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) identifies B-9 and B-10 as rooms with provision for an extra sofa berth. The [B Deck cabin study](sprint40.md) follows [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg).

[Olympic’s 1935 sale catalogue, lots 286–290](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=13), lists a 26-inch wardrobe with a mirror door and three drawers for Promenade Deck cabin 8. The same room had a 30-inch bedstead, a settee, a washstand and a dressing table. Lots 294 and 295 pair those wardrobe and bed widths again in cabin 12. A 30-inch bed measures 762 mm, close to the 770 mm bed in these model rooms.

These comparisons come from another ship and deck after years of service. The case depth, height, hinge direction and position remain estimates. The dressing table in lot 287 was a 26-inch pedestal model. Its location aboard Titanic remains open in both rooms.

## Making room for both doors

The [first trial](sprint387.md) left no fitting allowance for a 790 mm cupboard in a 790 mm bay. The [26-inch wardrobe](sprint392.md) measures 660.4 mm wide. Centring it left about 12 mm to the projecting frame in B-9. Moving the cupboard 11 mm outboard balanced that clearance against the bed end. Both cases stand 10 mm off the partition, centred at station 24.453 m and 8.221 m from the centreline.

|Minimum model clearance, rounded down|B-9|B-10|
|---|---:|---:|
|Wardrobe to entrance frame|23 mm|44 mm|
|Wardrobe to bed|22 mm|22 mm|
|Swinging entrance to wardrobe|93 mm|92 mm|
|Moving mirror door to bed|182 mm|182 mm|

The guide endpoint stays at station 23.99 m. From there, turning outboard before reaching the washstand avoids the viewer’s walking margin. The bed, sofa, basin and windows stay in place. In B-7 and B-8 the equivalent bay is only 215 mm wide, so the same position cannot work there.

## Verification

Run `node viewer/check-417.mjs` after export. The test checks both moving assemblies at half-degree intervals and probes the mirror backing as the door opens. It covers the original entry and an extended approach at 1×, 3× and 6×, in both directions, with the wardrobe open and closed. The measured gaps apply to this model at the sampled positions. Studies 387, 392 and 220 check the washstand routes, furniture reservations and mirror inventory.

The cases and mirror doors add 1,240 triangles in an optional B Deck download. The three drawer fronts remain fixed. No textures were added.
