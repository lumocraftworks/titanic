# A place for the wardrobe in B-36 and B-37

[Enter B-36](https://rmstitanic.app/explore/?start=B36) and follow the settee to its far end. Turn to port and open the mirror door. The hinge is on the forward edge. Try the opposite hand in [B-37](https://rmstitanic.app/explore/?start=B37). The dressing table and basin stay on the inboard wall.

![Port cabin showing the wardrobe, opening arc and walking paths](plan-408.svg)

## What the evidence supports

[The Shipbuilder in 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes wardrobes alongside dressing tables, large sofas, beds and basins in single rooms. The [berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) supports retaining the sofa. [Figure 108](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/96a-FirstClassSingleBerthStateroomOnBDeck-500.jpg) shows a B Deck single with a framed dressing glass. The photograph does not identify either room.

[Olympic’s 1935 auction catalogue, lots 297 and 300](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=13), describes two 26-inch mirror-door wardrobes with three drawers beneath. These were on another deck of a sister ship after years of service. The model uses that width and arrangement as a comparison, following [the six wider cabins](sprint392.md). Depth, height, hinge hand and placement remain estimates.

## Why the longer wall works

The [entrance wall trial](sprint406.md) found only 625 mm beside the settee. Here the longer side wall leaves room for a 660.4 × 510 mm case aft of the settee, centred at station 45.04 m and 6.543 m from the centreline. Placing the same case against the inboard wall would leave only 173 mm to the straight approach from the entrance. The viewer needs 210 mm.

The existing settee, bed, basin and dressing table stay put. The case stands 10 mm off the partition. Its nearest point to the settee is over 78 mm away. The moving leaf including the knob stays over 109 mm clear at sampled angles. The two closed mirror surfaces are offset along the ship by a gap of 15.5 mm between their nearest edges in plan.

Six shorter cabins still need a solution. In B-18/19, B-24/25 and B-30/31, one trial moved the settee 360 mm toward the bed and 39 mm outboard. That left as little as 3.4 mm between the swinging leaf and upholstery. With no evidence for such precise shifts, those cabins retain their existing arrangement.

## Checking the model

Run `node viewer/check-408.mjs` after export. It samples each entrance and wardrobe swing at half-degree intervals, checks the moving glass against its backing, and tests operation from seated and standing heights. The 48 walks cover arrivals and departures at 1×, 3× and 6× with the wardrobe open and closed. The checks cover the exported model at those samples. They cannot establish the actual 1912 clearances.

The two cabinets add 1,240 triangles to the existing optional furniture pack and use the shared mirror pool. The drawers stay fixed. No textures were added.
