# Eleven drawers in a narrow bay

[Look at the dressing table in B-9](https://rmstitanic.app/explore/?start=BDESK425) between the washstand and the entrance door. Turn toward the doorway to find the wardrobe. In [B-10](https://rmstitanic.app/explore/?start=BDESK425P) the table faces the opposite way.

![B-9 plan, swinging doors and a proposed elevation of the eleven-drawer dressing table](plan-425.svg)

## A different table in the catalogue

[The Shipbuilder in 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) lists dressing tables among the furnishings of single rooms. The [berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) identifies both rooms with the option of a sofa berth. The [forward cabin study](sprint40.md) follows [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg).

[Olympic’s sale catalogue, lot 287](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=13) gives an unusually narrow pedestal table. It is listed at 2 ft 2 in wide with an adjustable mirror and eleven drawers. The adjacent lots put a wardrobe, a washstand, a bedstead and a settee in the same Promenade Deck cabin. Several other eleven-drawer pieces on that page are 2 ft 9 in wide. The narrower entry could describe an exceptional size or reflect a catalogue error.

The model follows the recorded 26-inch width. Two banks of five drawers flank a shallow centre drawer. That division, the plinths, pulls, low retaining rails and exact position are estimates. The drawers and mirror stay fixed. The pivot is shown between two turned uprights.

## Sizing the trial

[Bonds Nautical’s listing for an Olympic dressing table](https://www.bonds-nautical-antiques.co.uk/product-page/r-m-s-olympic-dressing-table) reports an 835 mm width, 555 mm depth, 750 mm top height and 1,900 mm overall height. The listed example has turned legs and is attributed to around 1918. The model borrows both heights. Applying its depth-to-width ratio to the 660.4 mm pedestal table gives about 439 mm, rounded to 440 mm.

[Purser’s Locker documents a mirror and chest carrying both Britannic and Olympic markings](https://www.purserslocker.co.uk/blogs/news/white-star-line-rms-britannic-olympic-1st-class-dressing-table-chest-of-draws). The close-ups show the mirror pivot fittings. The dealer’s account of possible reuse illustrates the uncertainty of transferring later furniture to Titanic. No room-specific 1912 measurement has been established.

## Fit beside the entrance

The centre of each table lies at station 23.596 m and 6.942 m from the centreline. This leaves 10 mm behind the top and 35.8 mm between the table envelope and the [washstand](sprint387.md). The [wardrobe](sprint417.md), settee, bed and guide stay in place.

|Envelope trial|Finding in the model|
|---|---|
|838.2 × 460 mm, the wider table|Intersects the washstand and the moving entrance.|
|660.4 × 555 mm|Extends 87 mm into the guide’s walking allowance.|
|660.4 × 440 mm|Leaves 28 mm beyond that allowance. The swinging entrance clears the envelope by over 36 mm in B-9 and 40 mm in B-10.|

Run `node viewer/check-425.mjs` after export. It compares the envelopes, checks both door swings at half-degree intervals, probes all 22 drawer fronts and pulls, and tests the original guide and both mirror approaches at 1×, 3× and 6×. The mirror check uses the shared pool at standing and seated heights in desktop and compact views.

The two tables add 3,020 triangles to the optional download containing the B-9 and B-10 wardrobes. No textures were added. The corresponding position in [B-7 and B-8](sprint421.md) already holds a wardrobe.
