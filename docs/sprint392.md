# Two looking glasses in six B Deck singles

Open [B-20](https://rmstitanic.app/explore/?start=B20) and turn back toward the entrance. Stand about halfway between the sofa and the dressing table, face the wardrobe and open it. The reflection travels with the door. Compare [B-21](https://rmstitanic.app/explore/?start=B21) on the opposite side. B-26, B-27, B-32 and B-33 use the same fittings.

![Plan of the entrance end of B-20 and two furniture elevations](plan-392.svg)

## Finding a narrower case

[The Shipbuilder's 1911 account of first-class accommodation](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes the furniture in single rooms. [Figure 108](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/96a-FirstClassSingleBerthStateroomOnBDeck-500.jpg) shows turned table legs, a broad drawer flanked by smaller drawers and a framed looking glass. See the [room schedule](https://www.encyclopedia-titanica.org/deck-plan-key.html) and [single-room study](sprint386.md) for the choice of rooms.

[Olympic's 1935 auction catalogue, lots 297 and 300](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=13) documents two 26-inch mirror-door wardrobes with three drawers underneath, each with a 33-inch dressing chest. These came from forward Promenade Deck cabins 14 and 16. The adjoining lots associate beds and sofas with those rooms. Olympic had seen years of refits. The widths serve as comparisons only. For the dressing table the model follows the open-legged arrangement in figure 108 in preference to the later eleven-drawer chests.

The [790 mm trial](sprint388.md) left just 25 mm between the opening and sofa after allowing for the case. With 660.4 mm centred in the same 815 mm space, the allowance rises to 77.3 mm on each side, enough to clear the projecting jambs in B-21, B-26 and B-33. The narrower case still exceeds the 625 mm bays in eight other rooms by 35.4 mm. Those rooms remain unresolved.

## What the fit establishes

* The 510 mm deep, 1.992 m high case stands against the entrance wall. Its single door hinges toward the sofa. A rail sits above the three lower drawers. The dressing table is 838.2 mm wide and 460 mm deep, with 40 mm between the table and the washstand. All positions, depths, heights, hinge hands, mouldings and hardware remain estimates.
* The moving entrance leaves leave at least 92 mm to the wardrobe and 84 mm to the table at the sampled angles, rounded to the nearest millimetre. The centreline walk beside the table has just 13 mm beyond the viewer's 210 mm allowance. Turning 1.45 m inside the doorway keeps the visitor clear of the moving glass. Walking straight to 1.58 m first ran into the washstand clearance in B-32.
* Two optional furniture packs contain 12,732 triangles. The wardrobe mirrors use the existing reflection pool and the same hinge as the moving panel. Drawers are fixed. No textures were added.

After export run `node viewer/check-392.mjs` for the static furniture envelopes, 181 entrance angles per room, 36 approaches and exits at 1×, 3× and 6×, targeting at seated and standing eye heights, and 546 moving reflection and clearance samples. Run `node viewer/check-220.mjs` and `node viewer/check-29.mjs` for the full mirror and door inventories.
