# Why the forepeak ladder moved

[Stand on E Deck beside the port ladder](https://rmstitanic.app/explore/?start=FOREPEAKF). Looking into the opening, walk toward it to descend to F. The [starboard ladder from D](https://rmstitanic.app/explore/?start=FOREPEAKE) still lands just forward of this one. Both belong on the store side of the collision bulkhead.

![The two ladders on the E landing and a section through bulkhead A showing the forward step above the chain locker](plan-445.svg)

## Where the wall changes direction

The [British inquiry’s compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives 46 feet from the bow to bulkhead A and 45 feet from A to B. It records no doors through A. The [structural description](https://titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) explains how a deck could form the watertight connection where a bulkhead changed position.

Harland and Wolff’s [21 July 1910 reply, read into the day 30 proceedings](https://www.titanicinquiry.org/BOTInq/BOTInq30Arguments03.php), describes a forward offset of about twelve feet between frames 134 and 140. The correspondence concerned Olympic. [William Archer, question 24436](https://www.titanicinquiry.org/BOTInq/BOTInq25Archer04.php), confirmed that the two ships shared the same bulkhead plans. His answer to question 24438 mentions the portion above F. The [day 33 argument](https://www.titanicinquiry.org/BOTInq/BOTInq33Arguments03.php) places the forward change between D and E. It also distinguishes the separate closure farther aft at the end of the crew accommodation. Neither a design letter nor a legal argument establishes the exact position aboard Titanic.

The deciding visual evidence for fitting the change at E is [court exhibit 14b, NARA 5722336](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg). On the 13,249 × 11,481 scan, crop 1,170 × 860 at (11,000, 2,960), bow right. The upper deck crew space continues above the chain locker. At that deck the line at crop column 530 stops and the line near 679 continues toward the shelter deck. This supports the direction and level of the step. The letter supplies the approximate offset.

## What is measured and what is fitted

The [project datum](../plan/access.py) puts the forward waterline at −36.65 m from the forecastle break. Adding 46 feet places lower A at −22.6292 m. Subtracting twelve feet gives −26.2868 m for the upper panel. The digits reproduce the conversion. Several controls still differ.

* The current C and D store limits are at −26.80 m, about 0.51 m forward of the new E limit. Their existing openings and fittings remain unchanged.
* At 6,500 px width, the apparent store wall around column 6,181 on the [comparative E drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) projects to −28.02 m using [study 163’s scale](sprint163.md). That would cut across the existing landing. The hatch edges register much more closely. Keep this 1.73 m difference open pending a frame plan.
* The 6.40 m wide, 74 mm thick panel closes the modelled landing. Its breadth leaves a working allowance inside the hull. The drawing shows the underlying structural connection for context. Shell attachments and the chain locker remain to be resolved.

## The route through the stores

[Samuel Hemming’s account, questions 17713–17719](https://www.titanicinquiry.org/BOTInq/BOTInq15Hemming01.php), supports a descent through the stores. Ladder count, hand and spacing remain estimates. The former E opening was 0.94 m long and centred at −26.00 m. It would have straddled the new panel. Moving its centre 1.12 m forward gives about 326 mm between the aft edge of the cut and the forward face of the wall.

| Link | Decks | Station | Ladder side |
| --- | --- | ---: | --- |
| X206 | C to D | −27.58 m | Port |
| X207 | D to E | −27.58 m | Starboard |
| X1536 | E to F | −27.12 m | Port |
| X1537 | F to G | −26.85 m | Starboard of centre, updated in [study 523](sprint523.md) |

X208 and X209 retain the earlier centreline guesses for review. They point to the working ladders. The [D landing](sprint311.md) and the lower A station on F and G are unchanged. E002 now reserves the space above the locker for crew accommodation. The [trimmer interiors](sprint179.md) still use the earlier trial fit. No opening through A or new transfer below G has been added.

## Verification

Run `node viewer/check-445.mjs` after the geometry and atlas exports. The test checks both faces of the wall with 756 rays, probes the hull at 2,940 points and verifies the nine rung heights of the moved ladder. The smallest sampled margin to the hull was 159 mm, including a conservative allowance for the wall edge. The four landings passed 24 walks at 1×, 3× and 6× in both directions. Checks 52, 58, 91 and 311 cover the earlier forepeak routes, hull clearances and apertures.
