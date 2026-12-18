# Study 264 · Light behind the Cairo screen

## Why is the view partly obscured?

The [1911 description of the Turkish baths, figure 87](https://www.encyclopedia-titanica.org/passenger-accommodation.html) explicitly describes a carved Cairo curtain concealing the ports and admitting filtered light. The [Olympic photograph](https://commons.wikimedia.org/wiki/File:Cool_Room_of_the_Turkish_Baths,_RMS_Olympic.jpg) is a sister-ship comparison. Neither source specifies the exact pitch of Titanic’s lattice. The [F Deck comparison plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) helps place the cooling room. We retain the grille across the forward light and cut a separate angled passage through the outer lining behind it.

## Which room gets the G Deck light?

The [1912 inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the accommodation. Compare the [G Deck plans](https://paullee.com/titanic/g_deck_comp.jpg) with the [open arrangement](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf). Our third-class subdivision remains provisional. The glass centre lies 10 mm forward of the model partition centre. We take the inner opening aft into room R36-247, preserving the wall at the baggage boundary. A surveyed transverse section could change the assignment.

## Reproduce the fit

| Register row | Side and station | Inner face from centre | Aft offset | Radius | Forward clearance at lip |
| --- | --- | --- | --- | --- | --- |
| 667 | F starboard 61.05 m | 13.475 m | 115 mm | 112 mm | 12 mm |
| 228 | G port 11.65 m | 9.883 m | 133 mm | 66 mm | 21 mm |

These are adjustable fit dimensions in `exterior/ports264.json`. The glass stays at the profile station. Clearance deducts half the transverse wall thickness and the 1.14-radius flange. The F stud projects 36 mm into the nominal 37.5 mm gap to the screen frame. This is a close model fit with no allowance for moving the catch.

Run `node viewer/check-264.mjs` after export to check two-way glazing paths and the wall around each collar. The perimeter sweep in `viewer/check-256.mjs` checks the angled cuts closer to their edges.

At [the cooling room screen](https://rmstitanic.app/explore/?start=PORT264), both standing and seated rays pass through the grille from separate positions. On G Deck a 1.40 m eye at x −9.135 m and station 11.968 m sees the glass. We did not find a clear ray from either standard viewer height within the sampled aisle. The deep lining still limits the view.
