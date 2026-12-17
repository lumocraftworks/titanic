# Study 238 · The crossing aft of C-14 and C-15

## Read the two groups together

Use [Titanic exhibit 14b, NARA 5722336](https://catalog.archives.gov/id/5722336), [full scan, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg). Crop at (8920, 9080), 810 × 1200 pixels, from the 13249 × 11481 image. Bow points right. Read across the bottom of the crop for starboard and the top for port. This extends [study 235](sprint235.md) 290 pixels farther aft.

| Approximate local column | Port | Starboard |
| --- | ---: | ---: |
| Forward end of C-9 through C-12 | 764 | 759 |
| Forward wall of baths | 620 | 615 |
| Aft wall of C-14/15 and baths | 506 | 502 |
| Forward end of C-16–19 | 467 | 466 |
| Aft wall of C-16/17 against next bath | 319 | 319 |

On **both** sides the white band is open to the long alley, runs aft of the baths, and stops at a small box marked L. C-11/12 open forward beside C-9/10. The baths and C-14/15 open aft into the white band. C-16–19 face them. The former model put this passage between the first bedrooms and the baths. The revision moves it aft and changes ten door locations while retaining the link IDs. Follow X430–433 from the forward crossing and X436–443 from the relocated branches.

## Scale and residuals

All stations increase aft in metres. Treat the extant shell lights as model constraints. The 22.60–22.65 and 24.45 lights bracket the partition at 23.48. The 26.25–26.30 and 28.10 lights bracket the new alley at 26.73–27.66. Its 0.93 m centre-plane width is between the 0.913 and 0.976 m trial widths in study 235. The nearest light centre is 0.43 m from the wall centre, leaving about 0.105 m after the 0.275 m reveal half-width and 0.05 m half-wall. The new alley is about 0.7 m aft of the second trial, whose after boundary ran directly through the light group. Internal door centres at 7.915 and 11.015 m off centreline and their 860 mm rough widths are fitted dimensions.

A uniform fit remains suspect. If we force the forward and far ends of the crop to 19.53 and 30.46, the starboard passage would start at 19.53 + 10.93 × 257 / 440 ≈ 25.91 m. That puts the 26.30 light in the passage. The next bath in the scan actually starts against C-16/17. The model still has another passage at 30.46–31.37 ahead of those baths. Its forward limit moved 0.13 m aft to preserve room for full-length lowers. The next registration needs to include C-20–27 and revisit the shell rhythm against frame stations. The present fit establishes the sequence and facing directions, with uncertain absolute stations.

## Furniture and limits

Keep two 1.97 m lowers and one folded upper per numbered bedroom. C-14/15 now have longitudinal lowers to either side of the aft entrance. C-16–19 have staggered lowers, a forward chair, an aft washstand and a press opening into the aisle. In the first trial the bed end blocked access to the basin. In the second the basin blocked the press. The revised 620 mm washstand is offset outboard, with the separate lower in C-16/17 narrowed to 700 mm. Both changes are estimates for access. The open end frames, chair backs and upper supports follow the same [comparative three-berth plate](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/96b-FirstClassThreeBerthStateroomOnCDeck-500.jpg) as study 235. The plate does not identify these cabins individually.

Still provisional are the straight returns behind C-11/12 and C-18/19, the L lockers, the possible secondary door strokes on the slopes, the direct bath connections from C-9/10, and the reading of C-19. The inferred C-9/10 basin sits on the line of the possible bath entrance. [Figure 106](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/94b-PlanOfStateroomsOnCDeck-ForwardOfGrandEntrance.jpg) also suggests a dressing table forward in C-11. The present centred door and two beds leave too little clear frontage for that arrangement. Keep these differences open for a polygonal cabin layout and further plan registration.

## Verification

Run `node viewer/check-238.mjs` against the exported model and updated atlas. It checks the links, 12 entrance and 20 wardrobe door arcs against furniture, room assignments and reveal margins, then walks 144 approach and return legs at 1×, 3× and 6× with opposite doors open. Checks 74 and 78 inspect the shell and routes from the Grand. Check 82 closes each room door and tests reachable fixture fronts. Check 221 tests targeting and crossing the reversed bath doors and probes both WC assemblies. Checks 231 and 235 retain the earlier registration trials separately from the new live stations.
