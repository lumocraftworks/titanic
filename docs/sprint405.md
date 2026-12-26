# 405 · The forward E Deck gangways

Start in the [forward cross passage](https://rmstitanic.app/explore/?start=ECROSS). Walk past the two stair lanes to the [closed starboard gangway](https://rmstitanic.app/explore/?start=EGATE405). Turn around and cross to port. The walk between the two inspection positions is 22.04 m. The [starboard passenger alley](sprint401.md) and port working passage both lead aft from this crossing.

![The 15 ft centre behind No. 3 hatch narrows at the four stair lanes and reaches two 9 ft bays with closed side doors](plan-405.svg)

## Historical dimensions

The [1912 inquiry, E Deck description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives direct communication between the stairs and the doors at the ship’s sides. It records a cross passage 15 ft wide at the centre and 9 ft at each side. Those measurements run fore and aft. The old model left 1.496 m clear in the centre and closed off both ends at the stairs.

On the [comparative E sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf), render the page 13,000 pixels wide and crop 1,050 × 1,440 from (9,840, 100). Bow is right and port above. Trace column 435 from side to side. At the ends the passage runs between columns 374 and 503. It broadens to columns 374–596 abaft the bunker hatch. The D stair ends at columns 500 and 635 span 2.88 m in the model, or 46.875 pixels/m. The two passage estimates are 2.75 m and 4.74 m. The model uses the inquiry’s 2.7432 m and 4.572 m. A small centreline projection near columns 374–411 remains unidentified.

## Registration and limits

- The [covered promenade study](sprint366.md) places No. 3 hatch at station 9.30 m with a 12 ft length. Its projected aft edge at 11.1288 m plus 15 ft gives 15.7008 m, within a millimetre of the existing E010 aft boundary. This agreement is internal to the model. The central bay steps back at the corners to keep the racquets enclosure separate.
- The side bays centre on the existing gangway markers at station 14.32 m and reach closed linings 11.42 m off centre. The sheet’s after edge projects to 16.05 m, about 0.36 m aft of the adopted 15.6916 m. The offsets and the openings beside the stair feet remain fitted estimates. See the [publisher’s caution on differences between ships](https://titanicverein.ch/titanic/bauplane-olympic-titanic/).
- The inside faces reuse the after gangway’s 1.56 × 1.78 m model dimensions, braces and fastenings. The inquiry establishes the doors’ function. Their exact size and hardware await a shell expansion drawing or a clear photograph. The outer shell stays intact.
- X981 and X1015 mark the shell at approximately 11.577 m off centre. The first trial at 11.10 m clipped the projecting bar. Both bars and dogs now have collision bounds. The tested route ends 11.02 m off centre, leaving 30 mm between the body and the fittings. The survey’s 350 mm proximity test therefore continues to flag the shell points. No route crosses either closed door. X826 and X827 remain unverified lavatory door proposals behind the forward walls.

## Verification

After the model and atlas exports, run `node viewer/check-405.mjs`. Add `--write` to regenerate the plan.

The test covers the side-to-side walk, a fore-and-aft walk through the centre, and all four approaches from D to the gangways. Both directions at 1×, 3× and 6× with X1744 open and closed gave **72 successful walks**. All 441 floor and overhead samples had at least 2.38 m clearance to the nearest millimetre. The 90 additional rays check the clear spans, both interior door faces and the hull behind them, the lower corners against the curved hull, and uninterrupted sight lines between the two ends.
