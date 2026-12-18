# Study 286 · The forward A Deck house

**Thirty-four cabins and two longitudinal alleys fit the plan. None of these cabins can be entered in the audited model.** The [room readings](spaces/rooms286.csv) distinguish these spaces from [three alternate window assignments](spaces/first286.csv). They are a survey for the next geometry pass. The assignments do not change the certified room total.

## Trace the rooms before the fittings

On [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), [NARA 5722336](https://catalog.archives.gov/id/5722336), take the 1640 × 1360 px region at 8050,5650 from the 13,249 × 11,481 scan. The bow is right. Port is above the centreline.

* A-1 and A-2 share the centre of the front wall. A-3 and A-4 occupy its outer ends. The longitudinal passages end beside these rooms. The line at the front of the deckhouse continues across both alleys. The outer stair enclosures are separate spaces. Keep X1031 under review before opening a public route from the lookout.
* The port inboard and outboard pairs are A-6/8, 10/12, 14/16, 18/20, 22/24, 26/28 and 30/32. Across the ship read A-5/7, 9/11, 15/17, 19/21, 23/25, 27/29 and 31/33. The numeral on the A-19 cell is faint. The [Cave list transcription](https://www.encyclopedia-titanica.org/cabins.html) supports that number and A-10 already occurs to port. There is no A-13.
* A-34 and A-35 run aft alongside the lifts. X782 and X783 each stand in for a complete bank of doors. Each side has four short branches ending at L marks and another narrow transverse space with a swing near the passage. Keep that space distinct from a through route. Its use and the specific fittings behind the L marks remain uncertain.
* The A030–032 centre block includes a forward bath and pantry group, cross passage, gentlemen's lavatory with service space, fan and vent trunks bracketing the boiler casing, stewardess space, ladies' lavatory, a second cross passage and three aft bath marks. Reserve this whole group before assigning doors or furnishings. The present A032 label, Pantry and linen, omits the aft lavatory and baths. The baize symbols lie near 49.8–49.9 m. They give better controls for X1227/1228 than the current 48 m joint. X1032 and X1033 need individual scrutiny.
* [The Shipbuilder, June 1911, Table VI and figures 107–109](https://www.encyclopedia-titanica.org/passenger-accommodation.html) gives 30 singles and four triples on A, a total of 42 berths. The triple symbols fall at A-3, 4, 34 and 35. The account supports a bedstead, sofa, wardrobe, dressing table and basin in single rooms. Use the illustrations as comparative Olympic material. [Project 401](https://titanichg.com/project-401) offers a modern comparison without settling furniture orientation. The two later additions A-36/37 belong to the after stair group, outside this count. See [study 54](sprint54.md).

## Set out the house

The CSV gives the full image columns of each division with separate B and C transfers using [269](sprint269.md). Read the longitudinal alley edges at y 685 and 741 against centreline 866 in the forward part of the crop, then 677 and 738 against 857 aft. At about 40.5 px/m this gives offsets of roughly 3.0 to 4.45 m on each side. The double row divides near 6.9 m and the side wall near 9.5 m. The aft triple rooms narrow on the inboard side to about 5.65 m from the centreline. Compare the starboard strokes before setting either hand. The present 3.65–4.95 m corridor is too far outboard for this fit.

The transfer through B puts the main casing and its two fan groups at 29.66–44.09 m, with the boiler enclosure itself at 31.63–41.67 m. The C transfer gives 29.75–44.17 m and 31.72–41.76 m. The aft baths end around 50.3–50.4 m, leaving about 3 m before the [new lift gates](sprint274.md). The aft bedrooms reach 55.40–55.56 m in the transfers and 55.94 m in the frame trial.

## Try the lights independently

[Bob Read, Titanic sheet 6](https://titanic-cad-plans.website/titanic-plans/) gives both side elevations and the front. In displayed PDF points crop x 2580–3370, y 1396–1750 and 2210–2490 for the side views. Use the lower ruler at y 2409–2427. Frame 40F lies at x 2657.4 and the pitch is 18 points. Use station 92.06 − (frame − 0.5) × 0.9144 m following [276](sprint276.md). The [check](../viewer/check-286.mjs) pairs outer jamb strokes on both elevations. The dashed aperture at x about 3224.4 is inside the stair enclosure. For the front use x 3530–4130, y 1595–1770. The ten front lights are distinct from the stair doors. A passenger-facing wall is not established by a door in the external stair enclosure.

The script tries 245 partitions for each registration. Allow three or four frame pitches per cabin row and up to five pitches either side of the expansion strip. Keep the narrow bays one pitch each. Fix the model ends near 77F and 40F. Minimize the sum of squared longitudinal errors for all 30 strokes without using the lights. The local trial assumes the present 22.10 m front and the independently fitted 55.92 m corner. Its smaller residual depends on those end constraints.

| Fit | RMS m | Largest residual m | Next RMS m |
| --- | ---: | ---: | ---: |
| Through B | 0.345 | 0.543 | 0.358 |
| Through C | 0.343 | 0.556 | 0.345 |
| Local endpoints | 0.192 | 0.406 | 0.208 |

Thirteen of eighteen side marks on each hand fall in the same bay in all three winning fits. Five vary near the first three cross passages. Even the same bay can mean an L compartment. The final assignments to L4 at 52.74 m and the outer bedrooms around it should be checked against more transverse sections. A frame-centred divider with 84 mm thickness, 640 mm opening and 60 mm stool leaves about 35 mm spare at half pitch. The drawing uncertainties exceed this margin.

The surveyed export has 14 side marks per hand. Thirteen follow the sequence on the profile with a systematic shift around 0.21 m. The last, at 47.97 m, crosses the [expansion cover](sprint10.md) at 47.89. The drawing has a break there. It also gives a dashed aperture near 27.14 and four more lights near 50.00, 51.82, 52.74 and 54.57 m per side. This calls for a new side schedule and preservation of old observation IDs.

## Geometry handoff

1. Replace the single A Deck block in exterior/decks.py. Start with both longitudinal alleys, two cross passages, trunk limits, baths, lift approach and the baize pair. Preserve the external steps and the vertical routes around the forward Grand.
2. Return the forward Grand side walls near 55.9 m. The current face at 48 m in exterior/grand.py and promenade supports in baywork.py, craft34.py and walkway.py cross the proposed aft bank. Check lift clearances and both existing 60.92 m entrances. Keep the central vestibule open to the gates.
3. Fit the 34 cabin outlines and branch doors. Probe plate clearances before cutting the sashes. Keep a single through pane and one common frame for the two faces. Recheck from both eye heights with the fittings present.
4. Run `node viewer/check-286.mjs` after the B window work. Add `--write286` to regenerate both survey tables. In the B cabin banks before 136.20 m the 87 outer B.Window marks now have panes. The 29 Utley lights on the private promenade form a separate family. Another 24 B.Window marks at or after 136.20 m concern the restaurant and service group, outside these cabin banks.
