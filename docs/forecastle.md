# Forecastle review 01 · Titanic, April 1912

![Plan with local alignment points](../reference/forecastle.png)

B Deck stem to aft break and adjacent C Deck well. This is a horizontal registration study. Both levels project to Z = 0. No surfaces, clearance, collision or walkable route are implied. The frame range, baseline and ship-wide origin are **unresolved**. Coordinates below use (X starboard, Y forward) in metres, +Z up, 1 Blender unit per metre. The native PNG uses 20 px/m.

## Scale and registration

- **Documented** · [BOT-1912, accommodation, B and C Deck paragraphs](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives 125 ft × 0.3048 = 38.10 m for the forecastle and about 50 ft ≈ 15.24 m for the well. It places third-class entrances on both sides at the aft end. It does not specify survey endpoints.
- **Inferred** · [NARA-DECKS, RG 21, 5722336, page 2, exhibit 14](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg), S.S. Titanic, revision unknown. Read from the 13249 × 11481 scan in pixels from top left. The title gives 1/32 inch per foot (1:384 on paper). Digital scale comes from measured spans. A is the aft break at the centreline near (10515,8104), B the stem near (12095,8119). Use the 1580 px horizontal run for 38.10 m, or 41.47 px/m. Treat the slight centreline slope as scan skew. The well spans about 625 px or 15.1 m on this basis. Use the rounded report value for its extent.
- **Independent checks** · Title beam 92 ft = 28.0416 m. B plan amidships near column 6400 spans about 1144 px, giving 40.80 px/m transversely. This assumes the drawn edges represent the quoted breadth. The profile's A.P. to F.P. runs approximately 1566 to 12096 px in scan columns. Its written 850 ft B.P. = 259.08 m gives 40.64 px/m, implying 38.9 m for A–B, about 0.8 m longer. Do not average the scales. Drawing distortion, differing projections and endpoint definitions remain possible. Registered length was not used.

## Working points and limits

**Inferred** from the exhibit. Precision below identifies guide locations, not survey accuracy. B edge samples in [the generator](../reference/forecastle.py) pair scan column and full width in pixels. Half widths are mirrored about CL. A 975 px span gives about 23.9 m at A. The well sides are straight context guides to about ±13.1 m based on the C plan. Do not loft a hull from them.

| Guide | Reading and working placement |
| --- | --- |
| A / B | (0, 0) and (0, 38.10) by local convention |
| C / No. 1 hatch | B centre near column 11085, 570 px ahead of A → (0, 13.75). About 148 × 173 px → 3.56 m fore-aft × 4.23 m across. C shows a larger outline, roughly 190 px across. Opening vs coaming unresolved. |
| Capstans | B pairs about 715 and 1060 px forward, transverse offsets about 155 and 100 px → (±3.8, 17.25) and (±2.45, 25.6). Markers have no dimensional meaning. |
| Stairs | B symbols roughly 75 × 45 px at offsets around 214 px → 1.8 × 1.1 m near (±5.25, −0.9). C shows corresponding up stairs. Doors into accommodation are separate. |
| Well hatches | Register C independently at its break near column 10508. Centres about 95 and 386 px aft → No. 2 (0, −2.3), bunker (0, −9.3). Approximate boxes 208 × 253 and 151 × 253 px → 5.0 × 6.2 and 3.65 × 6.2 m. No. 2 projects 0.2 m past A. Check line selection and coaming before cutting openings. |

[PERIOD-PLATES](https://titanicverein.ch/titanic/bauplane-olympic-titanic/), Günter Bäbler collection, 1910–12 Olympic/Titanic group, individual vessel and revision unconfirmed. On the [B sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planbdeck.pdf) rendered at 3 px/point, break, hatch centre and tip fall near columns 1945, 2060, 2265. The hatch fraction 115/320 ≈ 0.36 agrees with NARA 570/1580. Both show paired stairs and four capstans. The [C sheet](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) shows the same hatch sequence and paired access. Similar linework may share a source. The [profile](https://titanicverein.ch/wp-content/uploads/2012/12/planseitenriss.pdf) shows rise toward the bow. [BROWNE-BOW](https://www.titanicmuseum.org/artefacts/father-browne-titanic-photo-collection/) anchor-raised view shows the exterior, without measurable deck control points.

**Unresolved** · Verify deck levels, sheer, camber, stem intersection, frame spacing and edge offsets against HNW-LINES and HNW-STRUCTURE. Check hatch revision against HNW-BOW. Obtain fitted views for stairs, doors, rail and machinery footprints before selecting a route. See [source register](sources.md) for provenance and reuse. Scans stay in ignored research-local. Codex generated the original diagram, script and wire scene for human review.

## Rebuild from checkout root

Run Blender in a fresh background process. Use Python with Pillow and macOS Arial for the sheet.

```sh
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python-exit-code 1 -P reference/forecastle.py
PYTHONPATH=output/libs python3 reference/forecastle.py
```
