# Two more fittings on E Deck’s first starboard branch

[Look at E-1’s dressing table](https://rmstitanic.app/explore/?start=ETABLE446) across the narrow aisle from the bed. [Step over to E-2](https://rmstitanic.app/explore/?start=EBASIN446) and turn to starboard beside the washstand. A second light is visible here. We still do not know which space it served.

![Plan of E-1 and E-2 with tested walking paths and two new fittings](plan-446.svg)

## Reading the plan

On the [White Star passenger plan in the Love Collection](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), enlarge [sheet 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) at (3600, 3210), 180 × 275 pixels in the 6000 × 4000 photograph. The bow points right. Use the key on [sheet 002](https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg) at (602, 3140), 560 × 280 pixels.

In E-1 the boxed D.T. sits opposite the stacked berth, against the long wall shared with E-2. In E-2 the W.B. mark is on the forward wall between beds 1 and 3. The key identifies a dressing table and a wash basin respectively. Both rooms also have a small trapezoid whose meaning remains uncertain.

The plan gives us the type of fitting and approximate position. The model borrows the 710 × 390 mm table from [the inner rooms](sprint442.md) and the 748 × 485 mm washstand from [E-4](sprint441.md). See also [the D Deck comparison](sprint332.md) and [sheet 006](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg). Dimensions, orientation of fronts, case construction, shelves, handles, mirror and bowl are estimates. The key’s hot and cold water note stops at D Deck.

## Walking and looking out

E-1’s table leaves 479 mm between its front and the bed. The guided walk turns toward the bed after passing the open door. At the narrowest point the viewer has 29 mm to spare on one side and 30 mm on the other beyond its 210 mm collision radius.

In E-2 there is 659 mm between the end of bed 3 and the transverse line of the washstand front. The route turns here to reach the side light at station 16.25 m. The former eye position fell inside the new cabinet. Both seated and standing tests now use a point 10.915 m from the centreline, 257 mm outboard of the cabinet edge. The seated eye looks 70 mm above the pane centre. The standing eye can see the centre directly. [Light 254 stays unassigned](sprint424.md). Light 257 and both openings retain their positions.

## Seven entrances left clear

The near-door marks vary from one room to the next. Compare sheet 004 at (3450, 3320), (3100, 3340), (2765, 3350), (2570, 3340) and (2390, 3340). In E-4 the entrance has no legible D.T. mark. The table there was a comparison only. The figures below give an upper bound measured from the edge of the closed leaf to a bed or wardrobe, before allowing for the jamb.

| Cabin | Position tested | Width available |
| --- | --- | ---: |
| E-4 | Table beside bed 3, uncertain | 114 mm |
| E-6 | Table beside 1 and 2 | 334 mm |
| E-8 and E-17 | Table beside bed 3 | 163 mm |
| E-10 | Basin toward bed 3 | 235 mm |
| E-19 | Basin toward bed 3 | 78 mm |
| E-21 | Table toward bed 3 | 255 mm |

All seven trial boxes intersected a moving door. Even shifting the opening across the aisle would leave too little space. The widest available span is 1259 mm and the smallest table and narrowest leaf together need 1360 mm. Resolving this discrepancy needs better dimensions for the entrance partitions, beds or furniture. The fittings at the far ends remain in place.

## Reproduce the checks

Run `node viewer/check-446.mjs` after export. It checks footprints, heights, feet, collision areas, four viewpoints and door swings at half-degree intervals. The nearest sampled fixed surfaces above the deck cleared the E-1 and E-2 fittings by 38 and 80 mm. Moving leaves cleared them by approximately 710 and 2516 mm. The two extended walks passed 72 traversals in both directions at 1×, 3× and 6× across six frame rates. The seven rejected placements are tested in memory.

Run `node viewer/check-430.mjs` for the physical sightlines and `node viewer/check-413.mjs` for the branch approaches. `node viewer/check-442.mjs` also checks the seven former routes against the washstands installed in [study 444](sprint444.md).
