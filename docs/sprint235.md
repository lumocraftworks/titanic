# Study 235 · The passage beyond C-14 and C-15

## Register the whole group

On [Titanic exhibit 14b, NARA 5722336](https://catalog.archives.gov/id/5722336), include the next cabins aft in the crop. Use the [13,249 × 11,481 scan, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) at x 9210, y 9080, width 520 and height 1200 pixels. Bow is right. The coordinates below are local to this crop at original resolution. Starboard appears below port.

Follow the transverse passages at both ends of each group. C-11 and C-12 have forward entrances beside the inner bedrooms. A short angled return runs behind each outboard room. The wider crop also shows an alley **abaft** the baths and C-14 and C-15, with openings toward the baths and the next group. The model shares the after wall of C-14 with C-16, and C-15 with C-17. It has no alley there. Its straight branch **forward** of the baths is therefore a poor substitute. The 1.04 m discrepancy in [study 231](sprint231.md) cannot be resolved by moving a single door.

| Group | Forward wall F | Bath wall T | After wall A | Opposite side of passage P | Slant columns, inboard to outboard |
| --- | ---: | ---: | ---: | ---: | --- |
| C-9, C-11, C-15 | 469 | 325 | 212 | 176 | 374 to 350 across 108 of 148 rows |
| C-10, C-12, C-14 | 474 | 330 | 216 | 177 | 384 to 362 across 103 of 137 rows |

Hold the model's 19.53 m forward line. Assign the common 26.96 m wall first to A, then to P. For column c, calculate station 19.53 + 7.43 × (F − c)/(F − last). The two fits test which side of the absent alley the model might preserve. These are fitted controls. A single pixel is about 25–29 mm. The line weights, distortion and uncertain anchors dominate the displayed numerical precision.

| Side | Bath wall if A held | Slant at press edge | Bath wall if P held | After wall if P held | Passage width if P held |
| --- | ---: | ---: | ---: | ---: | ---: |
| Starboard | 23.693 | 22.655 | 23.182 | 26.047 | 0.913 |
| Port | 23.677 | 22.487 | 23.132 | 25.984 | 0.976 |

All values in metres. Holding A puts both slants inside the existing presses spanning stations 22.350–22.860. Holding P puts each proposed after boundary forward of the transverse bed centre at 26.44 m. Both trials locate the bath partition inside the model's 22.96–24.00 m branch. Neither can be adopted with furniture in place.

Keep the current doors provisional. Next register the adjoining C-16 through C-19 group against the shell openings and transverse frame grid, check the marks on the C-12 slant and both C-14 and C-15 returns, then refit the four outboard bedrooms and both baths together. [Figure 106](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/94b-PlanOfStateroomsOnCDeck-ForwardOfGrandEntrance.jpg) places a dressing table on the forward side of C-11 and its washstand aft. The generic chair and basin positions in our C-11 do not reproduce that plate. Leave furnishing and access verification open.

## Comparative joinery

[Figure 109, The Shipbuilder, 1911](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/96b-FirstClassThreeBerthStateroomOnCDeck-500.jpg) shows slender hanging fittings beneath the folded panel, one conspicuous near column 452 of the 500-pixel reproduction. Add two short pendants per folded berth, with narrow stems and collared ends beneath the hinge sleeves. Their attachment, dimensions, count and function remain inferred. The [accompanying text and caption](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html) support a three-berth type. They do not identify the fittings of each room aboard Titanic.

Extend the [open bed ends](sprint211.md), [upper supports](sprint214.md), [molding and pierced chairs](sprint231.md) by comparison to the four adjoining triples. Fit the feet of their beds, seats and washstands to the local deck, including the transverse beds. Preserve all walking footprints and moving wardrobe leaves.

## Checks

Open BASIN214 in C-9 and inspect below the folded upper. Compare C-11 at starboard x 11.015 m, station 20.8 m, then C-15 from the existing branch. Repeat to port. Run `node viewer/check-235.mjs` on the export. The two fits, 36 two-way threshold legs at 1×, 3× and 6× and 84 geometry probes passed. Checks 29, 78, 207, 211, 214, 221 and 231 also passed. These results verify the current digital arrangement only.
