# A wardrobe beside the washstand in B-7 and B-8

[Enter B-7](https://rmstitanic.app/explore/?start=B07) and look slightly to port. The mirrored door opens toward the bed. Close it to walk forward to the washstand and settee. From there, look back to operate it again. [B-8](https://rmstitanic.app/explore/?start=B08) reverses the arrangement.

![B-7 plan showing the two door swings and the operating positions at each end of the aisle](plan-421.svg)

## The historical comparison

[The Shipbuilder’s 1911 account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) includes a wardrobe among the furnishings of single rooms. The [B Deck key](https://www.encyclopedia-titanica.org/deck-plan-key.html) identifies B-7 and B-8 as rooms with an extra sofa berth available. The [forward cabin layout](sprint40.md) follows [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg).

[Olympic’s 1935 sale catalogue, lots 286–290 and 294–296](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=13), pairs a 26-inch wardrobe with a 30-inch bedstead in two Promenade Deck cabins. The 762 mm bed width is within 2 mm of the 760 mm model beds. The cupboard has a mirror door above three drawers. This comparison comes from a sister ship after years of service. The exact case depth, height, location and hinge direction in these Titanic rooms remain estimates. The dressing tables still need a defensible position.

## Testing the inboard wall

The [B-9 and B-10 arrangement](sprint417.md) puts the cupboard beside the entrance. In B-7 and B-8 that gap measures only 215 mm. The inboard wall has room between the [washstand](sprint387.md) and the open cabin door. The case centre is 4.667 m from the centreline at station 23.58 m. The bed, sofa, washstand and windows stay in place.

|Model measurement|B-7|B-8|
|---|---:|---:|
|Washstand to case, plan gap|49.8 mm|49.8 mm|
|Moving entrance to case, sampled minimum rounded down|51 mm|54 mm|
|Closed case to bed, plan gap|808 mm|808 mm|
|Open leaf tip to bed, plan gap|255 mm|255 mm|

The guide previously stopped 32 mm inside the viewer’s clearance around the new case. It now turns 290 mm outboard at station 24.20 m and stops at 24.04 m. The open mirror door narrows the aisle below the viewer’s 420 mm walking width. The test checks that visitors can close it from either side.

## Verification

Run `node viewer/check-421.mjs` after export. It samples the entrance and mirror assemblies at half-degree intervals, probes both mirror backings through motion and checks operation at seated and standing heights. The 48 walks include both directions at 1×, 3× and 6×. They check the entrance approach with the cupboard open and shut, and passage to the washstand before opening and after closing it.

Study 386 preserves the earlier washstand trial against its original endpoint. Study 387 checks the current guide. Studies 40 and 41 verify the forward rooms and links toward A and C Decks.

The two cupboards add 1,240 triangles to the existing optional furniture download. The drawers remain fixed. No textures were added.
