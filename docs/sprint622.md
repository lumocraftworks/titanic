# Inside No. 1 hold between Orlop and G

[Stand on the Orlop](https://rmstitanic.app/explore/?start=TWEEN622), facing aft. Pass between the short plates projecting from both sides. Just before the raised boards turn to port or starboard. Walk aft beside the enclosed stairs to bulkhead B. Return the same way. You can cross the closed boards to the other side, but neither end bay leads to the stairs. Choose **Viewpoints** to leave.

![No. 1 Orlop in plan, with a walk past two short plates, two side bays and the hatch below the G cover](plan-622.svg)

## Where the walk stops

The [inquiry’s accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) identifies two partial decks below G here. [Court exhibit 14b page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) shows separate cargo tiers. The [upper boards from study 563](sprint563.md) are now the floor underfoot. The [Lower Orlop](https://rmstitanic.app/explore/?start=HOLD1) remains a separate inspection one deck down. The tank top is farther below.

[Wilding, Q20381–85 and Q20397](https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding03.php), distinguished a proposed watertight hatch enclosure from the firemen’s spirals. He specifically denied that any deck in No. 1 hold was watertight. A shut cover can stop a person and still leak. The model keeps the space around the opening clear up to G. The [C grating](sprint528.md) looks down on that same G cover.

Neither [the door schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) nor [the dock rules](sprint541.md) identifies an intermediate landing. The two crew stair positions are 1.80 m inboard of the nearest surveyed side paths. The stair housing remains in its [provisional position](sprint567.md). Standing on the hatch centre now reaches the horizontal coordinates of X121 and X188. X188 and X189 remain proposals. X331 would still intersect the shell on its way to the tank top. To connect these walks we need a ladder detail showing the attachment side, the landings and how the boards were handled.

## What are the two short lines?

On [the joint 1911 plan, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up), a line comes in from each side forward of the hatch. Both stop well short of the centreline. Compare the [study 596](sprint596.md) crops, 830 pixels wide from column 9077 of the 10940 × 5600 scan. Read from the top left with the bow to the right. Scale each view by the 45 ft A to B interval and assume equal scales along and across the page.

| Level and crop top | A / B columns | Side strokes at columns | Inner ends at rows | Stations from B datum | Clear span |
|---|---|---|---|---|---|
| Orlop 3256 | 754 / 211 | 510 / 510 | 217 / 422 | −16.47 m both | 5.18 m |
| Lower Orlop 3836 | 726 / 185 | 482 / 488 | 321 / 517 | −16.44 / −16.60 m | 4.97 m |

Use −8.9132 m for B and subtract the distance right of its column. Allow about 0.10 m for reading the endpoints, plus the uncertainty in the origin. With the [trial 24-inch spacing](sprint204.md) the tenth frame aft of A falls at −16.5332 m. The tank-top crop at row 4660 has similar strokes near columns 459 and 464. With A and B at 680 and 136 those project to −17.06 and −17.18 m. We have left the tank top alone.

The [inquiry’s structural description](https://titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) records web frames, additional forward strengthening and beams at each frame. It does not identify these particular strokes. The trial uses a short vertical plate at each side just forward of the frame, leaving **5.14 m clear on Orlop and 4.98 m on Lower Orlop**. The interpretation, full height and 12 mm thickness are estimates. A section at the frame could show a different profile or purpose.

## Testing the fit

The [new lining](../exterior/tween622.py) follows the edges of the existing floor and both returns. It stops 319 mm aft of A to match the earlier inspection fit. The side bays reach B. The central closure sits 21 mm behind the aft board edge. The nominal 8 ft deck interval, 254 mm step and 100 mm allowance below G give 2.338 m beneath the lining away from the boards. The 22 transverse frames retain the [earlier 10-inch channel trial](https://www.encyclopedia-titanica.org/building-of-the-hulls.html). The historical beam depth is specified amidships. Its use this far forward remains an estimate.

[Check 622](../viewer/check-622.mjs) measures deck support, shell clearance, the narrow turns and both sets of side plates. It follows five paths in both directions at three speeds and three frame rates. It also tests a 420 mm square body at the boards and beam ends. The gross enclosed floor is about 102 m² including the boards. The inspection stays separate from the ship’s main walk. Run with `--geometry622` after raw export and again without the flag after the route and lower-deck surveys.

There is little spare height at the sides of the boards. At a cut beam, the nominal height from the raised lid to the beam underside is 2.3384 − 0.254 − 0.254 = **1.8304 m**. With the slope across a 209 mm step aft, the check gets about 1.822 m at the outer corner of the walking envelope. This clears the 1.82 m test by about 2 mm. The tolerance is far smaller than the uncertainty in the actual beam and lid heights. The measured route down the centre and along the two bays has at least 2.08 m overhead on its centreline.
