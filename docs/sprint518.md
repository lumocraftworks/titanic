# Study 518 · From the sea post office to the mail hold

[Study 617](sprint617.md) traces an additional return around the after end of the stair and fits a sample of the mail beside that lane.

[Start on the G Deck landing](https://rmstitanic.app/explore/?start=MAIL518). Walk forward down the inclined ladder, continue past the foot, then turn right into the mail hold. To reach F Deck on the return trip, climb back to the landing, move outboard to the adjacent flight and face forward.

![Plan comparing two 1911 marks with the fitted stair pair and a section through the mail hold above No. 3 cargo](plan-518.svg)

## What identifies the route

[Fourth Officer Joseph Boxhall, questions 15372–15377](https://www.titanicinquiry.org/BOTInq/BOTInq13Boxhall01.php), described standing on G Deck and seeing the water climb the ladder. He identified the mail hold between G and the Orlop. [Plate V of The Shipbuilder, June 1911](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) shows a stair in the starboard mail room below the post office and two parallel marks on G. This is a joint Olympic and Titanic drawing. The [compartment schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) separates mail and luggage from the cargo space below.

The old map placed access X182 at the edge of the specie room. The measured stair position falls farther outboard. X182 now connects the G Deck post office G014 to Orlop007. The adjacent specie room still needs independent evidence for its entrance. The cargo roof remains closed. The [route survey](spaces/access35.csv) places Orlop007 in the main route group. All 33 points in the mail hold connect back to the forward D Deck landing.

## Reading the two plans

Use the 10,940 × 5,600 scan with the bow to the right. Crop 820 × 2,100 pixels starting at column 7,930 and row 1,760. Coordinates below refer to the crop. Calibrate each deck between bulkheads C and D using model stations 6.6316 and 22.1764 m. Subtract the stair column from the C column and multiply by the local metres per pixel, then add 6.6316 m.

| Plan | C and D columns | Centreline row | Stair columns | Stair centre from centreline |
| --- | --- | ---: | --- | --- |
| G | 794 and 197 | 549 | 427 to 340 | 3.93 and 5.31 m starboard |
| Orlop | 755 and 160 | 1822 | 398 to 301 | 4.90 m starboard |

The Orlop mark runs from about 15.96 to 18.49 m aft. Its edges at rows 1983 and 2036 span about 1.38 m. That symbol includes the whole well. Three pixels account for about 80 mm of uncertainty even before allowing for the differences between decks.

The F plan suggests the upper flight lies closer to the centreline, near 3.8 m. The existing F flight is at 6.00 m. We retained its working approach and put the descent at 4.88 m. This could reverse the order of the two flights. Revisit their positions together with the court wall, berths and [sorting passage](sprint162.md). Boxhall confirms the descent but gives no dimensions or direction.

## Fitted section and tests

The fitted lower stair runs from station 18.34 to 15.90 m. In the model the sloping G Deck reaches −13.838 m at the head. The level mail floor is −16.300 m, with 20 mm between its underside and the roof of No. 3 cargo. The 840 mm tread width, twelve rises of about 205 mm, rails and limits of the partial room are reconstruction choices. The fit leaves the [registered-letter route](sprint174.md) in use.

Run `node viewer/check-518.mjs` to test the descent, the climb and the connection to F Deck at three speeds and three frame rates. The exported steps match the walking slope at 36 sample positions after allowing for the half-step difference at tread centres. The lowest clearance above the walking slope was 1.871 m across 1,963 vertical samples. The test covers 72 directed walks on the new route and 90 on the nearby existing routes.
