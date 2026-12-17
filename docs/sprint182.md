# Study 182 · Forward B Deck cabin lights

## B-2 and its neighbours

Open **LIGHT182** in B-2 and look forward between the two beds. The fixed pane faces the forward assembly space. Cross the passage to compare B-1, or move outboard to B-5 and B-6 to see lights facing both forward and toward the promenade stairs.

[National Archives, Titanic deck views](https://catalog.archives.gov/id/5722336) and [exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) show the numbered rooms and the approaches. On the 13,249 pixel scan, crop x 9,160–9,940 and y 7,460–8,650. Port is above the centreline, bow to the right. B-1 and B-2 open onto the transverse passage forward of the baths. The shorter return between the outboard pairs serves B-3 through B-6. B-7 through B-10 are entered from the next transverse passage aft.

The small plan shows a step between B-7 and B-9 and another between B-8 and B-10. The current rooms simplify this into a straight forward partition. The exhibit does not dimension these windows. The [comparative CAD plans, sheet 7](https://titanic-cad-plans.website/titanic-plans/) and [study 40](sprint40.md) inform the stair-side treatment. The forward light positions come from the existing exterior study. Preserve the distinctions between the documented cabin arrangement, the approximate registration and the inferred sash sections. None of these checks proves bed orientation or washstand allocation.

## From surface frames to fixed panes

The previous B-2 glass sat at station 18.099 m. An outward ray from inside the cabin encountered solid lining at 18.204 m first. The same construction backed the five other forward lights and all six stair-side lights. The ten inspected cabin enclosures had floors, ceilings and doors. The missing feature was the opening behind each exterior frame.

| Faces | Cabins | Existing frame centres | Working span × rise |
| --- | --- | --- | --- |
| Forward | B-1–6 | Station 18.12 m, x ±1.94, ±5.18 and ±8.01 m | 500 × 900 mm |
| Stair sides | B-5, B-6, B-9, B-10 | x ±9.53 m, stations 20.42, 22.43 and 24.46 m | 540 × 940 mm |

Cut the 84 mm backing at the existing frames. Testing the exterior shell alone missed a duplicate opaque pane. Remove the inner glass and compare the shell, bridge and fine bridge geometry together. Return the casing over both jambs, head and sill, and fit one transparent pane per opening. The low wall remains continuous for collision. The sashes stay fixed. The timber profiles and sill projections are trial details. The end lights at the return near B-16 and B-17 remain as in study 40.

## Export checks

Run `node viewer/check-182.mjs` from the repository root. The test reads the exported shell and bridge, samples each room rectangle and uses the actual leaf axis to locate the entry. It checks the underside of the A Deck coaming near station 19 separately from the deckhead behind it. The following checks passed on the rebuilt export.

* 25,976 floor, ceiling and partition probes passed across B-1 through B-10. A further 500 samples checked the two faces of the door assemblies.
* All ten leaves could be targeted from both sides. Thirty local out-and-back crossings passed at 1×, 3× and 6× with the other leaves shut.
* All 216 sightlines met transparent glass from both directions without crossing solid backing. Another 96 samples checked the four returns of each light. All twelve positions remained blocked to walking.
* `node viewer/check-40.mjs` passed 396 directed passage walks. `node viewer/check-forward40.mjs` retained the assembly-space returns, 84 lining samples, forward A Deck canopy and sixteen folded upper berths.

The enclosure result applies to the sampled model of B-1 through B-10. The arrangement of the outer steps, window mechanisms, precise dimensions and completeness of furnishings remain open. Keep the remaining rooms beyond this group outside the review until their own geometry passes.

![B Deck forward window](views/review185/185-LIGHT182.jpg)
