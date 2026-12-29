# Measuring the raised cover in No. 3

[Study 612](sprint612.md) now fits the specie room on the Orlop plate. Inspection is separate. The hatch landing and proposed X292 door remain unverified.

[Look up from the reserve hold](https://rmstitanic.app/explore/?start=COVER3). The cover now sits above a short rim around the opening. There is one closed lid. The old panel below the Orlop floor is gone. Both the seated and standing views look toward the underside.

![Court exhibit detail at No. 3 above a transverse view of the raised cover and the closed baggage and mail sides](plan-594.svg)

## Measuring the rise

The [court drawing, exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) shows a step up to the hatch line on **both** sides at the Orlop. Compare [No. 1](sprint563.md), where the two lower decks have raised lines, and [No. 2](sprint564.md), where the Orlop line beneath the motor-car space runs continuously across the opening. The same sheet shows these three different treatments. A [secondary description of the coamings](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/) also singles out the motor-car space. Neither source establishes the state of the boards during loading or the casualty.

On the 13,249 × 11,481 scan take a 1,880 × 530 crop from (9870, 3230), with the bow to the right. Count from the upper left. Compare the darkest horizontal strokes in three strips near No. 3, avoiding the vertical boundaries.

| Strip, columns inclusive | G row | Orlop row |
|---|---:|---:|
| Aft, 145–184 | 324 | 423 |
| Hatch, 203–327 | 310 | 403 |
| Forward, 351–419 | 317 | 417 |

The nearby Orlop rises toward the bow. Interpolating the adjacent lines to column 265.5 gives row 420.3, roughly 17 pixels below the hatch line. Using [the C–D spacing](sprint585.md) of 51 ft over 625 pixels gives a rise of about 429 mm. Using the [approximate 8 ft G–Orlop interval](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) over the neighbouring 99–100 pixels gives about 423 mm. These are two scales on the same drawing. Reading each line two pixels differently can change the difference by roughly 100 mm. The fit uses 16 in, or 406 mm. That is a trial dimension.

## What changes at the threshold

The new cover top is 406 mm above the adjoining baggage and mail floor at −16.30 m. It is 496 mm above the previous provisional top. The 55 mm thickness follows the earlier No. 1 trial. A short return at the bottom of the rim leaves a 6 mm gap to the room linings higher up. The [cover controls](../exterior/controls.json) keep rise, thickness and relief adjustable. The existing perimeter bearings and six cross pieces follow the underside. Their scantlings, spacing and the precise closure type still need a builder’s drawing.

The [port baggage turn](sprint589.md) and the [mail room](sprint577.md) both end at solid walls. Project the top of the lid to either room under its present 2.20 m ceiling and only **1.794 m** remains before allowing for a door head. The working rise would require at least two risers at the project’s 207 mm limit. The [plan symbols](sprint556.md) give no secure tread positions. [Study 568](sprint568.md) tested the leaves in plan only. No walking path or stair onto the cover follows from this fit.

## Verification

Run [check 594](../viewer/check-594.mjs) after export. It checks 5,063 stacks across the closure for a single upper and lower face, tests all four edges with 1,620 probes, checks the two closed linings at 648 positions and verifies both inspection views. Rays above the lid also test the limits of the model. Some find no overhead within 9 m. This indicates incomplete upper geometry, without establishing an open historical shaft. The [1.929 m conflict with C Deck](sprint585.md) remains. Repeat checks 204, 318, 529, 530, 556, 568, 577, 585 and 589 for the beams, view axes, door trials and existing routes.
