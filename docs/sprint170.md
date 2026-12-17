# Study 170 · Port of the F Deck staircase

## Which ship had two electric baths here?

The [British inquiry, F Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) puts the stewards on the port side and Turkish baths opposite. The [comparative F plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) also shows two port electric bath rooms. In [study 167](sprint167.md) that conflict prevented a confident fit.

[Paul Lee’s comparison, F Deck](https://paullee.com/titanic/switch.php) reproduces [both layouts together](https://paullee.com/titanic/f_deck_comp.jpg). The Olympic image on the left matches the paired electric baths. The Titanic image on the right shows a pressing room, second assistant stewards and, across a passage, more staff quarters. One electric bath is on the starboard shell. This is a secondary comparison with a small drawing. It supports a different arrangement on Titanic but lacks the precision of a dimensioned yard plan.

## Registration

Use the original 600 × 420 comparison. In the right image take F near column 584 at station 56.0092 m and G near column 346 at 73.3828 m. Add 0.073 m per pixel to the left of F. Allow at least two pixels, about 15 cm, for the thickness of the linework and reproduction. The fitted coordinates below are construction controls.

| Mark | Column | Station aft | Result |
| --- | ---: | ---: | --- |
| Forward boundary of stewards | 491 | 62.80 m | Shared with press and attendants |
| Forward door | 476 | 63.90 m | 1019, X1076 |
| Aft door | 418 | 68.13 m | 1355 |
| Cooks’ division | 392 | 70.02 m | Shared wall |
| Cooks’ entry | 379 | 70.98 m | 1020, inferred from the approach by the stair |

X1076 represents the first threshold in the broad F029 reservation. The second leaf works independently. The repeated room subdivisions from study 36 put a wall across the stewards’ sleeping space. Both entries now open into the same room.

## Five rooms at the crossing

The modeled passage runs across the ship’s port service bay at stations 58.55–59.76 m. To its aft side are R36-255, the pressing room, and R36-312, the bath attendants. Forward are R36-313 through 315 for the female bath attendants, baggage master and racquets instructor together, and second steward. The print is stepped. The trial rooms use straight walls, a 1.21 m passage and five transverse leaves. Widths, offsets and swings are provisional. The second assistant stewards’ space falls largely in the modeled longitudinal route. Keep its location unresolved pending a new stair and casing survey. The pressing table is inferred. No electric cabinet is fitted here.

## Beds and washing

The Titanic panel marks 42 third-class stewards and shows two paired islands of transverse frames. Fit those islands plus end rows, with heads facing port to leave the inboard end free. This direction is inferred. The [joint brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) is passenger evidence for the [trial frame](sprint59.md). It cannot establish the crew tier count. Twelve stacks provide 24 test places, leaving 18 unrepresented. The cooks have four provisional stacks with the same head direction. Preserve the unresolved space at the sides until frame sizes, the stair return and the breadth of the inboard alley are better established. No private basins are inferred from the labels.

## Inspection

Start at STEWARD170. Try each doorway separately. From the passage forward, turn outboard at 59.15 m and try the five individual service leaves. The short branch stops at the shell.

* Run `node viewer/check-170.mjs` for the bed boards, 68 feet, three sleeping room entries at three speeds and 7,140 enclosure probes for the four new rooms.
* Repeat `node viewer/check-167.mjs` for the five revised port enclosures. Checks 36, 97 and 101 cover the new doorway paths, returns and network connections.

![F Deck steward berths](views/review173/173-STEWARD170.jpg)
