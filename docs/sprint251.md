# Study 251 · Board of Trade load lines and six F Deck lights

## Why three apparent windows disappeared

[Study 247](sprint247.md) flagged three symbols whose centres fell below the loaded water plane. Inspect the symbols themselves before moving a deck or opening the steel. On the [starboard and port elevations, sheets 1 and 2](https://titanic-cad-plans.website/titanic-plans/), use the [profile registration](skin.md) at 19.685 PDF points per metre. Coordinates below are points measured from each sheet’s top left.

* At x ≈ 3060.4 on starboard and x ≈ 2888.8 on port, y ≈ 1620, the letters B and T flank a ring with a bar across it. FW, S and W sit on an adjacent scale toward the bow. The original candidate at 91.50 m with a 510 mm diameter picked up the composite symbol. Bob Read’s [load line study, figure 3 and placement discussion](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanics-Load-Plimsoll-Line-revised.pdf) places the Board of Trade mark between frames 1A and 1F. Centre both corrected rings at station 92.06 m. Retain the original keys for auditing.
* The load-line study puts the top of the horizontal bar 34 ft 6 in above keel. With keel −24.4242 m, that is −13.9086 m. The 51 mm stroke centres at −13.934 m. The [inquiry displacement reference](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) uses 34 ft 7 in. Keep the ocean plane one inch above the top edge in this loading condition. Switch the sea off to see the entire mark. The 305 mm ring, 457 mm bar, seasonal offsets and lettering are fitted to the printed symbol. Surface relief is exaggerated to keep the marks visible above the modeled shell seams.
* At x ≈ 3840, y ≈ 1627 on the [port elevation](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf), a solid dark dot sits above a row of smaller dots. Compare the hollow F Deck circles directly above. Keep the port-only filled symbol at 140.35 m. Its function and whether any pipe penetrates the shell here remain unknown.

All three retain intact steel. This corrects the modeled window denominator by three. It supplies no evidence of how the crew secured deadlights.

## Six openings close to wall ends

Visit the [third-class stewards’ quarters](https://rmstitanic.app/explore/?start=PORT251). The aperture at 116.70 m illustrates the difference between the drawn outer centre and an estimated inner lining. Compare the [F Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and [engineering accommodation study](sprint143.md). [Project 401](https://titanichg.com/project-401) is a visual reference for the surrounding spaces only.

Starting with [study 246](sprint246.md), scan along the inner face at 1 mm station increments. At each interruption, measure the nearest transverse wall edge. Keep the entire annular lip clear, with the outer glass fixed and the wall ends undisturbed. The sleeve can splay slightly over the depth between shell and lining. Check that a straight transverse ray through the exterior centre still reaches the room. These offsets are reversible model choices. The drawings do not specify the inside fittings.

| Station and side | Approximate wall clearance from outer centre | Mouth offset aft | Construction radius |
| --- | ---: | ---: | ---: |
| 116.70 port | 88 mm | +50 mm | 115 mm |
| 135.90 port | 123 mm | −16 mm | 115 mm |
| 137.75 starboard | 63 mm | −70 mm | 109 mm |
| 141.40 both | 123 mm | +16 mm | 115 mm |
| 156.00 port | 88 mm | −50 mm | 115 mm |

The paired 141.40 m bunks remain in place. A local opening can be clear with furniture obstructing a longer view. The starboard 156.05 m mark has only 38 mm to a return. Leave it backed. The other eight unresolved positions here are F port 15.30 and 62.85, F starboard 61.05, F both sides 120.35, G port 11.65 and G both sides 183.45. Those linings terminate, meet a transverse wall or overlap a screen.

## Reproduce

Run `node viewer/check-251.mjs` and `node viewer/check-246.mjs` after export. Inspect nine rays along each new sleeve and the perpendicular centre in both directions, plus 24 lip and wall samples per opening. Verify both ring profiles, scale orientation, original steel and the single filled symbol. The [station controls](../exterior/ports251.json) give the hand, outside station, height, nominal diameter, deck, reference, inboard face, construction radius and signed mouth offset in metres.
