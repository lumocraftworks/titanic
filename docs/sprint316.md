# Study 316 · Four forward baths and the gentlemen’s lavatory on D

Start at **DBATH316** in the transverse passage. The four doors facing aft serve separate baths. The opening on the opposite wall leads to the gentlemen’s lavatory. From either end of the passage turn aft towards the forward Grand Staircase. The starboard alley also reaches the racquets stair.

## Reading the plan

Use [White Star Line’s first-class plan, Love Collection](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) and [photograph 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg). With the bow to the right, inspect the strip between columns 2681 and 3078 around rows 1687–2198. See the [traced controls](spaces/d291.csv) and [registration](sprint291.md). The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives the deck context. The print provides the individual room labels and entry marks.

Average the two longitudinal fits to obtain 74.887365 − 0.01658919 × column in metres aft of the break. Keep the [study 299](sprint299.md) cross passage at 25.88–26.88 m. Column 3078 places the forward partition near 23.83 m. Column 2681 places the aft return near 30.41 m.

| Space | Printed entry row | Fitted centre across ship, m |
| --- | ---: | ---: |
| Bath 1 | 1809 | −3.610 |
| Bath 2 | 1860 | −2.470 |
| Bath 3 | 1979 | −0.440 |
| Bath 4 | 2104 | +1.625 |
| Gentlemen’s lavatory | 1949 | −1.090 |

For comparison subtract 2015 from the row and divide by 60.53. The bath entries shift away from their nearest partition to allow the jamb, an inward swing and space for the handles. The 790 mm leaf, hinge sides, panel proportions and hardware are adjustable reconstruction choices. The baths share the top of the E Deck overhead where the two footprints coincide. The model supplies the missing floor alongside that strip.

## Boundaries and test

The five interiors have separate entries in the atlas. The adjoining inboard rooms, ducting, D-41 stair notch and bath fixtures require more work. X1056 and X1086 stay under review. A stair or bath reservation alone cannot justify a door through the uptake.

Run `node viewer/check-316.mjs` after export. Test each leaf closed, target it from both sides, open it, refuse closure on the visitor, then follow both lateral approaches in both directions at three speeds. Probe each room on a 13 × 13 grid for support and headroom.

The export passed all 60 walks. The 845 paired floor and overhead probes measured at least 2.72 m of clear structural height. The five new leaves raise the tested count to 1,042, with 2,084 approaches from the two sides.
