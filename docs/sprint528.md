# Study 528 · A view down No. 1 hatch

[Look down from the port passage](https://rmstitanic.app/explore/?start=GRATE528P) or [stand opposite on the starboard side](https://rmstitanic.app/explore/?start=GRATE528S). The bars sit just above C Deck. Through them you can see the covered hatch on G Deck. Walk around the forward end to change sides. The carpenter’s shop closes the aft end.

![C Deck plan showing the three clear sides and a section tracing the view from the grating down to G Deck](plan-528.svg)

## What George Symons saw

[Symons, questions 11365–77](https://www.titanicinquiry.org/BOTInq/BOTInq10Symons01.php), looked through the grating beneath the forecastle. The middle was uncovered. He could not say whether covers still lay at either end. His description concerns the night of the collision. We have left the entire grate visible for inspection.

Symons was uncertain about the distance down. In the discussion around question 11396, the Commissioner and the Attorney-General checked the drawing and compared the arrangement on Olympic. They identified G as the next coaming below C. Questions 11402–10 describe the lower cover and its securing. The Commissioner's rough estimate of 25 ft is shorter than the **10.52 m** between modeled deck levels. The section follows the identified decks. The grate pitch, height of the raised rim, lining and fastening details are provisional.

In the previous model a solid block and D Deck flooring interrupted the shaft. The new lining passes D, E and F without openings onto those decks. The G cover remains shut. The [inquiry’s compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) records no door through bulkheads A or B. The sight line establishes no crew route into the cargo spaces. Orlop002, Lower002 and Hold002 still need separate access evidence.

## Locating the opening

Use [court exhibit 14b, sheet 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), [NARA 5722336](https://catalog.archives.gov/id/5722336). Crop 830 × 620 at (10700, 9330) on the 13249 × 11481 scan, bow to the right. The C Deck outline spans columns 305–455. The carpenter’s shop and passage agree with [study 45](sprint45.md). The forward corners appear rounded. Their radii remain unresolved and the fitted rim is rectangular.

* From the [C Deck calibration in study 269](sprint269.md), the midpoint projects to (10507 − 11080) × 198.9582 / (10507 − 2510) = **−14.26 m** from the forecastle break.
* Compare [The Shipbuilder, June 1911, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up). Crop 1700 × 2400 at (8730, 3020) on the 10940 × 5600 scan. On Orlop, take lower bulkheads A and B near columns 1101 and 558 and the hatch at 615–761. At the inquiry spacing of 45 ft, the midpoint lies 3.28 m forward of B. The [current bulkhead datum](sprint445.md) puts it at **−12.20 m**. Applying study 269’s estimated 1.455 m origin difference gives **−13.66 m**. That adjustment tests sensitivity across drawings. It cannot establish the exact frame.

Retain the existing centre at **−13.75 m**, with the [study 11](sprint11.md) opening 14 ft across and 12 ft fore and aft. Moving this hatch independently could put it into the paired spiral enclosure. Recheck the spiral, bulkhead B’s step and the hatch together against a dimensioned section.

## What was tested

Run `node viewer/check-528.mjs` and repeat with `--shell-only` to test the view before bow details load. All 720 openings in the grid gave a vertical view of the lower cover. The test sampled 1,386 bar positions, 24 points on the lining and 235 floor and headroom positions. Both starts retained a view of the lower cover in all 36 aiming checks across the standing and seated eye heights. At three speeds and three frame rates, 36 walks along the sides passed and 36 attempts to step into the opening stopped. All 3,600 checks inside the shaft across C through G excluded walking.
