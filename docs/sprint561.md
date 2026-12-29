# The after peak is one trimming tank

**Hold022 and Orlop027 record two heights in one tank.** The watertight roof lies at G. The watertight flat over the shaft tunnel ends at bulkhead P, forward of the tank. There is no established walking floor between these two tank records.

![Section of the after peak with the tunnel on the left, the two heights of the tank below G on the right and the existing landing above the tank](plan-561.svg)

## Which boundaries can we place?

The [British inquiry’s compartment schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) lists the trimming tank both under Hold and between Orlop and G, with stores above. The [structural report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) specifies the G flat over the after peak and distinguishes the Orlop roof over the tunnel. Compare the [forward tank](sprint523.md), where the watertight roof is on the Orlop.

[Edward Wilding, questions 19998–20002 and 20030–36](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding02.php), explains the shaft protection and the end of the inner bottom between O and P. Two thirds of the 57 ft interval gives station 205.67 m. The [full-width limit](sprint343.md) at 205.36 m describes a related control. Neither gives a floor across the tank. Wilding also describes [admitting water to the after peak, questions 20613–16](https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding05.php). He gives no location for a cover or an inspection ladder.

In [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), crop 750 × 760 at (1390,3130) from the 13249 × 11481 sheet. The bow points right. Under the **Lower Dk** line at rows 390–400, the peak tank lies to the left of column 609. The flat under No. 6 reaches the cargo return at column 664, near row 512. Its continuation to P is inferred across the narrow strip in [study 338](sprint338.md). The drawing shows no corresponding floor across the tank. The division by the stores near column 434 is roughly 4.28 m aft of lower P. Its relationship to the stern structure remains uncertain.

## Why the ladder stays provisional

On [The Shipbuilder, 1911, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) use the 10940 × 5600 scan. Take 700 × 480 crops at (270,2070) for G and (270,3320) for Orlop. Use the [No. 6 controls](sprint559.md), moving both column origins 300 pixels to the left. With the 57 ft O–P interval the station is 211.4572 m plus the pixel distance left of P times 17.3736 divided by the column separation.

| Reading | P, O columns | Other columns | Projected station, m |
| --- | --- | --- | --- |
| Court profile, store line | 609, 1320 | 434 | 215.73 |
| G, cabins beside store | 603, 1283 | 454 | 215.26 |
| Orlop, line within taper and end | 582, 1256 | 375, 184 | 216.79, 221.72 |
| [Comparative Orlop](https://titanicverein.ch/wp-content/uploads/2012/12/planhdeck.pdf), same features | 744, 1589 | 474, 227 | 217.01, 222.09 |

Use full page columns on the last plan at 13000 pixels wide. The [comparative G plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) also places cabin divisions between the tapering store and lower P. The joint plates show six-place rooms where the inquiry schedule puts stores. Their centre division cuts through the fitted ladder landing. Do not assign the paired rooms, relocate the ladder or treat that division as a hatch here. Look for a dated Titanic store arrangement and the tank access and wash plate drawing.

The inquiry gives 36 ft from P to the stern, or 222.43 m on this axis. The hull narrows at different rates at different heights. The **215 m** end shared by the two reservation boxes is a coarse index limit. It does not locate an aft tank wall. Neither a single upright in a plan nor the interrupted lines next to the propeller determine the internal subdivision.

## Completing the boundary in the model

The old [bulkhead P](sprint340.md) ended at the tunnel roof. The only G surface above the peak was a 2.18 × 2.38 m inspection landing, stations 211.79–214.17. At station 213 the mesh reaches about 2.29 m either side at the underside of that landing, leaving about 1.20 m uncovered on each side.

The [new surfaces](../exterior/peak561.py) continue both faces of P up to G and fit a flat around the existing landing. Follow the underside of the 85 mm landing with the local sheer to the hull intersection near 220.76 m. The continuation through the narrow taper is a provisional enclosure. Preserve the existing shaft gland and the intact [tunnel roof](sprint338.md). The one millimetre edge inset and 0.6 mm chord tolerance prevent visible protrusions. These are rendering surfaces with no physical leak simulation. The tank's stiffeners, wash plates and any inspection closure remain unresolved.

Look down from [the G landing](https://rmstitanic.app/explore/?start=PEAK561). The F–G ladder lands at 213.48 m, 490 mm to starboard. The solid deck near your feet covers the [original inspection markers](../plan/access.py) at station 213 on the centreline. Both remain in [the register for review](../plan/build.py). X289 records that the inspection cover has yet to be located. X288 identifies two levels of the same volume. Neither represents a route into the tank.

Run [check 561](../viewer/check-561.mjs) after Blender export. It probes the two faces of P, the landing and surrounding flat, their joins to the shell and 121 possible inspection positions. Repeat [check 340](../viewer/check-340.mjs) for the lower gland and [check 52](../viewer/check-52.mjs) for the store ladders.
