# Six smaller mirror wardrobes on B Deck

[Stand in B-18](https://rmstitanic.app/explore/?start=BCASE432) and open the wardrobe. The door turns toward the aisle, clearing the settee by just over 22 mm. B-19, B-24, B-25, B-30 and B-31 share the same fitted arrangement with reversals for the entrance and ship side.

![Front elevation and plan of the proposed 24-inch wardrobe and the end of the settee](plan-432.svg)

## Evidence and limits

[The Shipbuilder’s account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes the wardrobe and sofa in a single room. [Exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) and the [berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) inform the room outlines and berth provision.

[Olympic’s 1935 catalogue, lot 470](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=20) describes a 24-inch wardrobe with a mirror door and three drawers for cabin 36. The catalogue distinguishes a separate angle case. The narrower width is useful comparative evidence. The ship, date and cabin differ. The straight case, height, depth, placement, handing and hardware here remain estimates. All six rooms remain open for review.

## Fit and motion

The [earlier 26-inch trial](sprint408.md) left only 3.4 mm beside the moving door. For this trial each 1.95 × 0.59 m settee moves 320 mm toward the bed and 25 mm outboard. A 609.6 mm cornice now fits the 650 mm span. The 527.2 mm moving door carries a 407.2 mm mirror. The dressing table, basin and bed stay in place.

Run `node viewer/check-432.mjs` after export. The check samples the entrance and mirror doors at half-degree intervals, tests the moving reflection plane, and checks 24 targets at both eye heights. It walks to the wardrobe and washstand with the wardrobe open and closed, both directions at three speeds, for 144 walks. Minimum moving clearance to the settee was 22.03 mm. The six cases add 3,720 triangles to two existing B Deck streams.
