# 441 · Washstands and dressers between three wardrobes

[Look at the washstand in E-8](https://rmstitanic.app/explore/?start=EBASIN441), then compare [E-10](https://rmstitanic.app/explore/?start=EBED436). The table in E-10 occupies the end where E-8 has a basin. The wardrobe beside berth 3 also changes ends. E-19 and E-21 show why these two choices need to be read separately.

![Seven aligned plans with the entrance always at left. The position of the outer wardrobe varies independently of the fitting on the far wall.](plan-441.svg)

## Reading the print

Open [White Star photograph 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) from the [Love Collection](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) at 6000 × 4000. Forward is right. In the table, the entrance is the opening onto the transverse passage. The far wall is the opposite partition. Follow each cabin line to the entrance before reading the adjacent letters. The diagram turns all entrances to the left for comparison.

| Cabin | Crop origin and size in pixels | W beside berth 3 | Far wall | At entrance, unresolved |
| --- | --- | --- | --- | --- |
| E-4 | (3450, 3320) 200 × 180 | Far | Wash basin | Unclear |
| E-6 | (3100, 3340) 355 × 182 | Entrance | Wash basin | Dressing table |
| E-8 | Same as E-6 | Far | Wash basin | Dressing table |
| E-10 | (2765, 3350) 418 × 170 | Entrance | Dressing table | Wash basin |
| E-17 | Same as E-10 | Far | Wash basin | Dressing table |
| E-19 | (2570, 3340) 240 × 190 | Far | Dressing table | Wash basin |
| E-21 | (2390, 3340) 240 × 190 | Entrance | Wash basin | Dressing table |

On [photograph 002](https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg) at 5085 × 3934, inspect 560 × 280 pixels from (602, 3140). The index separates W for wardrobe, W.B. for wash basin, D.T. for dressing table and D for chest of drawers. The D symbols beyond the return need separate study in the neighbouring daylight passages. The small trapezoids remain unidentified. The hot and cold water note stops at D Deck, so these basins have no assumed supply tap arrangement.

## What fits

[Study 440](sprint440.md) adjusts the bed and entrance geometry. The seven outer rooms now represent 21 wardrobe marks, five washstands and two dressing tables. Each of the five washstands has a mirror. The fittings at the entrance in the last column remain unresolved pending a closer comparison of the door positions and swings with the print. [Study 442](sprint442.md) covers the adjacent inner rooms.

The pair of W marks beyond the combined 1 and 2 frame faces the aisle, following the compact [D-36 and D-37 comparison](sprint332.md). The first trial used equal fronts. In E-4 this left only 31 mm between the second wardrobe envelope and the washstand. Its pull faced the side of the basin cabinet. The revised pair shares one 838 × 535 mm case with an offset seam 260 mm from its near end. Both catches now face clear space. These fronts remain fixed. A sliding arrangement is one possibility, with no operating mechanism established by the plan.

The cupboard beside berth 3 measures 540 × 560 mm. The washstands are 485 mm deep and 812 mm wide, except for the 748 mm example in narrower E-4. Each dressing table measures 714 × 440 mm. Widths, depths, profiles, panel joints, mirror dimensions and hardware are comparative estimates.

## Repeating the checks

After export, run `node viewer/check-441.mjs` against the [generated fittings](../exterior/detail441.py). It compares the delivered faces with the plan positions, checks the deck contact and rays from the aisle to the wardrobe pulls, and samples each moving entrance assembly every half degree. The walking checks go from the passage to the light and the end cabinet in both directions at three speeds.
