# Six B Deck singles, three furniture layouts

[Enter B-11](https://rmstitanic.app/explore/?start=B11) and turn toward the bed. The dressing table sits on the entrance wall. The wardrobe opens across the foot of the bed. In [B-39](https://rmstitanic.app/explore/?start=B39) the wardrobe sits beside the entrance. Leave it open and walk past the bed to the window.

![Three plans showing wardrobe swings, dressing tables and walk routes in B-11, B-15 and B-39](plan-412.svg)

## What belongs in a single room

[The Shipbuilder’s 1911 accommodation account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes a bedstead, sofa, wardrobe, dressing table and washbasin in single rooms. The [berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) lists all six rooms here with the option of an extra sofa berth. [Figure 108](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/96a-FirstClassSingleBerthStateroomOnBDeck-500.jpg) shows the turned legs, drawers and framed mirror of a B Deck example. It gives no cabin number.

One entry in [Olympic’s 1935 sale catalogue, lot 273](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=12), describes a 33-inch dressing table with five drawers and an adjustable mirror in Promenade Deck cabin 2. Its width and drawer count match the [existing table](sprint392.md). The model mirror stays fixed. [Lots 291, 294, 297 and 300](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=13) give comparisons for a 26-inch wardrobe with a mirror door and three drawers below. Their dressing chests had more drawers.

These comparisons come from another deck on a sister ship after years of service. Dimensions, placement and hinge direction aboard Titanic remain estimates. The trial preserves each sofa and its berth length.

## Where the furniture fits

|Cabins|Placement|Passage|
|---|---|---|
|B-11 and B-12|The wardrobe stands against the outboard wall just forward of the bed. The dressing table faces aft.|The guide turns 60 mm further inboard to pass the open mirror door and returns to the previous line at station 27.24 m.|
|B-14 and B-15|The dressing table stands against the short partition beside B-16 or B-17.|The 228 mm from the table to the guide leaves 18 mm beyond the walking allowance. A wardrobe at the same wall would overlap the table and obstruct the guide. Its location remains outstanding.|
|B-38 and B-39|The 815 mm entrance bay takes the same wardrobe as B-26 and B-27. The dressing table sits 40 mm forward of the basin.|The guide still turns outboard past the bed to the [window recess](sprint284.md) shown in [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg).|

## Checks

Run `node viewer/check-412.mjs` after export. The test follows the room guides and wardrobe approaches in both directions at 1×, 3× and 6×, with mirror doors open and shut where fitted. It checks the actual door assemblies and furniture meshes at half-degree intervals. In B-38 and B-39 the swinging wardrobe leaves clear the sofas by more than 216 mm. The swinging entrance leaves clear the new dressing tables in all six rooms by more than 105 mm. These sampled clearances apply to the model.

The six tables and four wardrobes add 11,492 optional triangles. They use the existing mirror pool and introduce no textures. Run `node viewer/check-392.mjs` for the entrance-wall mirrors and `node viewer/check-220.mjs` for the shipwide mirror survey.
