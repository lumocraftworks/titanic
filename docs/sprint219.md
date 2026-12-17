# Study 219 · Seeing through the A Deck bays and promenade screen

## Sources and registration

[The Shipbuilder, figure 80](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/77-PlanOfFirstClassLounge-ReadingAndWritingRoom-ADeck.jpg) locates the projections beside the reading room and lounge. Keep the [study 20](sprint20.md) outlines and the comparative [A Deck arrangement](https://titanicverein.ch/wp-content/uploads/2012/12/plana.pdf). The glazing heights, arch chords and casing dimensions remain fitted. [Browne’s port view](https://commons.wikimedia.org/wiki/File:Titanic%27s_A_Deck_promenade_on_portside.png) shows the open walk. For the enclosed part use the [study 17](sprint17.md) group spacing, 13 plus 29 per side. The reconstruction now shows the sashes raised. Their positions on any particular day are unknown.

The C-9 and C-10 pair studied in [214](sprint214.md) are inner cabins. Their washstand glasses are mirrors. No side opening belongs there. Use [C-76](sprint27.md) for the window comparison.

## What changed

* The previous exterior glass sat 25 mm outside a continuous chalk wall on the six port reading-room facets and twelve lounge facets. Retain the lower 870 mm, frame and head above 2.28 m. Open the 1.41 m daylight band. Keep the continuous seat and walking limits.
* On the straight walls the thickness is 104 mm. Cut between the sill and head using the sash width and the same twelve chords as the arched frame. The 24 tested through openings comprise the starboard forward gallery and port recess windows that face usable space, the flat ends of the lounge, the reading room and the port after approach. Four additional port openings at 60.70, 64.36, 66.20 and 68.94 m stop against the provisional service space. The service door at 115.8344 m remains clear.
* Add 84 two-sided panes within the existing enclosed promenade sash frames. Replace the lowered placeholders in the [window register](spaces/windows28.csv) with the measured components. The register still contains 2,050 records, including paired faces, inner treatments and omissions. This is not a count of unique windows.

## Rendering and limits

The browser resolves named glazing before static batching and door binding. Each loaded material shares its transparent variants. Thin glazing uses 11.5% opacity per face. Diffusing assemblies such as the Grand domes and dining room inner screens use 59%. Surface portlights use 44%. These are inspection settings. Diffusion is approximated by tint and opacity. No texture maps, transmission pass or additional lights were introduced. The separate drinkware, washstand, lamp and mirror families retain their materials.

A transparent face alone cannot restore a view through solid plating. Preserve the 1,040 surface lights pending registration of their interior endpoints, the ten [B Deck conflicts](sprint194.md), the [49.10 m partition](sprint190.md), unresolved A cabin blocks, overhead backing and open bridge frames. Direct Blender and standalone GLB viewers do not apply the browser override to older glass materials.

## Verification

Run `node viewer/window-audit.mjs` and `node viewer/check-219.mjs`. The first checks four permanent wall rays at each of the 84 sashes. The second casts rays in both directions at heights of 1.29 and 1.61 m with adjacent detail loaded. All 504 sightlines across 126 openings passed. Sixteen additional rays confirmed the four backed port recesses. Checks 14, 17, 18, 20, 21, 27, 53, 85 and 194 also passed. For inspection use Screen, the raised reading recess, both projecting lounge bays, and the port passage beside the after Grand.

![View through the A Deck reading room bay and promenade](views/review220/220-BAY219.jpg)
![B-58 window from inside](views/review220/220-BAY194.jpg)
