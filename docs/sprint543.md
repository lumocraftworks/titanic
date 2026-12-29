# Walking past bulkhead N on E Deck

**Route update.** [Open the sliding door at N](sprint544.md), then continue straight to the second-class stair. [Study 545](sprint545.md) supersedes the temporary turn shown here. The original route and measurements follow.

[Stand in the port passage facing aft](https://rmstitanic.app/explore/?start=EN543). Walk ahead about 2.4 m to cross the line of N. Turn to port just beyond it, then aft again toward the second-class stair. **The turn at 178.42 m is temporary.** It connects the corrected passage to the remaining after cabins while we check the route to O.

![Port passage through N, the earlier centreline, four retained cabins, the narrower linen room and the temporary turn to the remaining after bank](plan-543.svg)

## Why the passage moved

[Plate IV of the 1911 Shipbuilder](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) and the [comparative E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) put the centre of the port alley near N at 3.62 and 3.79 m to port. The [registration and hull check](sprint542.md) supports moving the passage 2.08 m inboard here. We fitted a centre 3.70 m to port and walls 1.60 m apart. The wall spacing includes the linings. Rails and fittings reduce the clear width.

The [inquiry report on the gangway](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes a cross passage divided between classes. We retained the existing cross passage and both stair connections. The after port leaf now rests along the lining so it clears the route. Its position, hinges and supports are fitted estimates. The [inquiry door schedule on page 14](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=14) counts two doors at N between E and D. X176 marks the port crossing. X177 remains on the starboard route. Their operating arrangements on E are unresolved. The [working door a deck below](sprint500.md) has its own evidence.

## What changes in the rooms

[Enter the first cabin](https://rmstitanic.app/explore/?start=AFT135) or [look forward along the bank](https://rmstitanic.app/explore/?start=LANE393). The four provisional rooms R36-117 through R36-120 extend farther inboard. Their door stations, outboard panel, eight bunk stacks and four washstands remain. The [six-berth trial](sprint393.md) placed the printed frontage 4.70 m to port. It now clears the new wall axis by about 0.20 m. The trial still overlaps both neighbouring rooms longitudinally. The room assignments, facing doors and sanitary boundaries need a separate fit.

[Visit the after linen room](https://rmstitanic.app/explore/?start=ALINEN). Its wall spacing is now 1.35 m, with a shorter rack. X1533 connects this room to the working passage. X1073 remains an unconfirmed sanitary opening. The former approach X1199 duplicates the cross-passage transfer X1204 and stays in the record for review.

The electrical escape marker X315 follows the new lane. It remains a general indication. [Wilding’s description](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php) establishes escape to E. The [shaft and ladder study](sprint540.md) explains why the exact outlet, the sealed route through the decks and the separate escape near O still need evidence.

## Verification

Run `node viewer/check-543.mjs` after export and atlas refresh. It walks the passage, crosses the gangway and operates each of the five room doors at 1×, 3× and 6× in both directions. All 42 walks passed. Three tracks at the centre and shoulders yielded 1,548 supported positions with clear standing height.

The [D Deck cabin check](sprint367.md) caught an extra ceiling layer inside the floor above the new lane. The shared structure now uses the D floor as the E ceiling. The former E overhead still supports D outboard. The export passed 4,408 checks for one structural slab with both faces present and 2,736 floor checks on the lane beneath. [Check 393](../viewer/check-393.mjs) tests the new doors and paths while retaining the earlier paper comparison.
