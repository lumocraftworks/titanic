# D Deck second-class berths and washstands

[Enter port 1B](https://rmstitanic.app/explore/?start=SC367P2) and look to the left of the side light. The basin occupies one half of the stand, leaving a dry tray on the other. Face the berths and look up to follow the curtain runner. Compare the [port inner cabin](https://rmstitanic.app/explore/?start=PF368) and the [side light in port 2C](https://rmstitanic.app/explore/?start=P2C365).

![Aisle elevations of a stacked berth and washstand](plan-373.svg)

## Reading the photographs

Royal Museums Greenwich identifies the adjoining Olympic E Deck cabins in negatives [G10779, inner E-89](https://www.rmg.co.uk/collections/objects/rmgc-object-20503) and [G10780, outer E-90](https://www.rmg.co.uk/collections/objects/rmgc-object-20504). The former shows the end of the tiers, a turned post, the overhead rods and a washstand beyond. The latter shows a gathered curtain along the berth, the low upper rail, the bowl to the right as seen from the aisle, a cup to the left, a central glass and guarded shelves with vessels on both sides. The recurring features in the two views support a common fitting pattern. Neither image places these items in a specific Titanic D Deck cabin.

The [Shipbuilder account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes the tandem arrangement and the supply of spring mattresses. [Lawrence Beesley](https://www.gutenberg.org/files/6675/6675-h/6675-h.htm) describes retrieving his lifebelt from a wardrobe. His account supports a wardrobe in his cabin. The other cabins do not automatically inherit the wardrobe or the settee visible in E-89. [Project 401](https://titanichg.com/project-401) remains a modern comparison. No dimensions were taken from its renders.

## Fitted geometry

The [berth audit](sprint371.md) gives 55 pairs in 38 rooms. The 42 washstands and 42 working doors include the four [provisional sanitary spaces](sprint365.md). Their use of cabin fittings is an inference. The elevations show the 1.944 m stack and the 0.726 m cabinet. Earlier [branch cabins](sprint364.md) retain their own post heights and 1.96 m frames.

| Feature | Model decision | Uncertainty |
| --- | --- | --- |
| Sleeping tiers | Turned post tops, low retaining lip and five bent hangers over a gathered curtain with a tie at 1.19 m | Fold count, support spacing, curtain length and pillow end estimated. The outer stack at port 2C uses a 0.72 m lip instead of 1.36 m to preserve the view through the light |
| Cabinet | Right-hand bowl, spout, two controls, dry tray, cup, framed mirror and shelf guards with carafes and tumblers | The cup and shelf contents illustrate the photographic arrangement. Their presence throughout the ship is uncertain. The basin is shown deployed. The photograph does not settle the folding mechanism or concealed plumbing |
| Entrance | Matching keyholes and lock plates on the two faces share the existing handle axis and move with the leaf | Profile, dimensions and mounting are inferred |
| Remaining details | Keep existing side lights and wardrobe locations. Ceiling beams and services require registration to the ship structure | The photographs do not locate individual porthole dogs, wardrobe hinges, air terminals or electrical runs in these rooms |

## Verification

Run `node viewer/check-373.mjs` on the Blender exports. The test probes both sides of each lock, each curtain, each cup and bowl, the two shelf groups and the open view to each mirror. It checks 572 detail rays plus the presence of one curtain per stack. The two nearby streams contain 40,156 triangles for the added berth and stand detail. Base bowls, taps and moving doors remain in the room assemblies. The mirror plates are independently sampled by `node viewer/check-220.mjs`. The checks for [364](sprint364.md), [365](sprint365.md), [367](sprint367.md) and [368](sprint368.md) retain the door, walking, headroom and side-light trials.
