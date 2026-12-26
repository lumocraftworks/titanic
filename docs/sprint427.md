# Two short passages serve E-1 through E-8

Start in the [starboard passenger alley](https://rmstitanic.app/explore/?start=EBRANCH413). Turn outboard into the first passage. E-1 and E-2 open forward, E-3 and E-4 aft. Return to the alley and walk 8.20 m aft to the [second entrance](https://rmstitanic.app/explore/?start=EBRANCH428). The arrangement repeats for E-5 through E-8. The two branches end at sidelights.

![E Deck plan showing the two turns from the starboard alley, eight individual doorways and the staggered partitions at the shell](plan-427.svg)

## Why the routes changed

The [White Star plan in the Love collection](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) records the cabin numbers and their short transverse passages. On [photograph 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg), read the E Deck strip from right to left, starting around column 3820, row 3220. The [twenty-mark registration](sprint424.md) aligned four pairs of marks with the [profile](https://titanic-cad-plans.website/titanic-plans/) when the first mark was placed at 18.05 m. Its earlier placement at 16.25 m missed all four pairs. The revised fit still has a 155 mm root mean square error. Dimensions in this drawing are model controls.

The passenger plan and [comparative E Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) support a continuous alley. We retained the gangway wall forward and a transverse partition at 24.00 m between E-3 and E-5. Someone in E-3 must go back to the alley to visit E-5. No private door is established there. The extra light at 16.25 m physically falls inside E-2 in this model. Its historical assignment remains open.

Each branch has .80 m between wall axes and .726 m of clear width in the model. E-3, E-5 and E-7 reach the side through narrow extensions beyond their neighbours. The atlas follows the diagonal partitions to x +10.00 m, then steps outward at 23.28, 24.72 and 31.48 m respectively. A rectangular room schedule alone would place the visitor outside the cabin at all three windows.

| Branch mouth from E016 | Station aft | Doors from branch | Cabin records | Fitted rooms |
| --- | ---: | --- | --- | --- |
| X1752 → E090 | 19.90 m | X1753–X1756 | E091–E094 | R36-320–323 |
| X1757 → E042 | 28.10 m | X1763–X1766 | E095–E098 | R36-128–131 |

## What happened to the old rooms?

The [British inquiry, E Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) reports four first-class rooms, eight usable by either first or second class, and nineteen second-class rooms off the starboard passage. It gives no cabin-by-cabin assignments. The earlier model used one generic third-class room and three of its eight provisional alternate rooms in the footprint of the second branch. Their record numbers now follow E-5 through E-8. We kept the four old enclosure approvals in a [retired register](spaces/retired427.csv) and reopened those checks. The old locker and generic bunks cannot establish what was inside E-5.

E042 formerly held R36-128, and X1757 marked its door at 23.27 m. They now identify the second passage and its open mouth. E043 starts at 32.225 m. X848 at 37.8925 m represents its five remaining provisional direct rooms, R36-132 through R36-136. The eight alternate allocations remain a research question. The next shell mark at 32.70 m falls within E043. The suggested E-9 assignment in [the earlier register](spaces/registration424.csv) awaits a matching partition and entrance.

## Verification

Run `node viewer/check-427.mjs` to compare 1,646 transverse sections, all eleven shell adjacencies, the two open mouths and the eight route endpoints against the exported atlas. `check-89.mjs` now verifies 58 direct entrances across the same 25 groups, including all five still represented by X848. The other three former direct approaches now run through X1757. The survey connects both passages and all eight cabins to the main route group. All ten door and entrance markers fall within 25 mm of a walkable sample. `check-97.mjs` tests the local returns with operating doors. `check-101.mjs` uses the same room extensions to check the connection to Boat Deck.

The [room layouts](sprint428.md), [fitting changes](sprint429.md) and [sightlines](sprint430.md) have separate checks. A walkable route establishes what the viewer allows. It leaves historical access restrictions, individual sailing assignments and exact door hardware unresolved.
