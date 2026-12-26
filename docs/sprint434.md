# 434 · A corner wardrobe between the settee and washstand

[Enter B-15](https://rmstitanic.app/explore/?start=BANGLE434) or [B-14](https://rmstitanic.app/explore/?start=BANGLE434P). Open the diagonal mirror door and look for the hanging rail inside. The hinge sits beside the washstand. Both settees retain their full length, and the dressing tables remain on the short partitions by the entrances.

![B-15 in plan with the settee, bed, washstand, dresser, mirror swing and walking line](plan-434.svg)

## Why try an angle wardrobe?

[The Shipbuilder’s 1911 account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) includes a wardrobe among the furnishings of single rooms. The [berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) supports retaining the convertible sofa. [Study 412](sprint412.md) left the wardrobe unresolved because a straight case at the entrance would occupy the same wall as the dressing table.

Three entries in Olympic’s 1935 sale catalogue suggest another arrangement.

* [Lot 231, page 10](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=10) pairs a 24-inch angle wardrobe with a 33-inch dressing table in cabin 1. The table has five drawers, matching our earlier model. The cupboard description supplies the hanging rail, mirror door and three drawers.
* [Lot 275, page 12](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=12) supplies a second example of a mirrored corner enclosure.
* [Lot 470, page 20](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=20) records smaller 20-inch angle cases in cabins 36 and 38.

**The corner location and dimensions are estimates.** The catalogue describes another ship after years of service. We combined the smaller size with the fittings of lot 231 and interpreted 20 inches as the diagonal face. The catalogue leaves open whether it measured a wall run, the door opening or the whole front. No known source fixes the location or handing in either Titanic cabin.

## What fits in the model

There are 773 mm between the settee and the after wall, and 988 mm between the inboard wall and the washstand. In a trial using the [24-inch straight case](sprint432.md) against the inboard wall at station 29.32 m, the mirror door struck the washstand whichever end carried the hinge. With an angled front, hinging beside the sofa brought the moving leaf into the sofa instead.

The [fitted case](../exterior/detail434.py) starts 10 mm off each wall at station 29.708 m, 6.722 m from the centreline. A perpendicular depth of 680 mm and half-face of 254 mm give equal wall runs of (680 + 254) / √2, about 660 mm. This leaves room for 350 mm deep drawer boxes. The 426 mm mirror door pivots from the washstand end. The plinth follows the deck slope, while the drawer fronts and cornice stay level. The drawers are fixed.

## Checking the exported geometry

After export run [check-434](../viewer/check-434.mjs) with `node viewer/check-434.mjs`. The moving door, including the knob, clears the settee by over 27 mm and the washstand by over 74 mm at 181 sampled angles per cabin. The test checks the rail, drawer faces, pulls and plinth against the exported meshes. It follows the guide, wardrobe approach and basin approach in both directions at three speeds, with the cupboard open and closed, for 72 walks. Seated and standing views can operate the doors, and the reflection follows each moving panel.

Both cupboards together add 1,344 triangles to the existing optional furniture download. Their diagonal geometry stays separate from the repeated straight cases. They share the viewer’s existing mirror limits. No textures were added.
