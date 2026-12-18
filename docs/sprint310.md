# Study 310 · Where the bath passage crosses bulkhead F

**The passage still fits forward of the division. Test the inner sliding door 1.83 m forward of its present position before moving any walls.** A fit to the ship’s side lights and a separate reading of the upper lines of the court exhibit agree within 6 cm at F. Both put the transverse passage at about 52.35–54.18 m. The [305 route](sprint305.md) preserves the order of turns. Its absolute placement and door stowage remain provisional.

![Two registrations of the bath passage and the unresolved cooling partition](plan-310.svg)

## Separating the upper divisions from the lower schedule

Stations increase aft in metres. Each letter names a division, independently of deck. The [1912 report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives two consecutive 57 ft compartments. Those lengths agree with the lower frame lines. The report alone does not locate every upper return. The [1911 Shipbuilder account](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) gives the 36 in pitch used here.

| Division | Lower frame | Upper trial frame | Atlas station | Upper profile | Plan by lights | Trial station |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| E | 60 F | 60 F | 38.636 | 37.725 | 37.752 | 37.721 |
| F | 41 F | 42 F | 56.009 | 54.237 | 54.185 | 54.180 |
| G | 22 F | 21 F | 73.383 | 73.266 | 73.374 | 73.383 |

* On [exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg), use the full scan identified in [269](sprint269.md). Read columns from left, bow right. [Five readings](spaces/frames310.csv) at rows 3860–3990 give a local ruler of 6814.08 + 37.2413 × (forward frame number − 0.5) pixels, RMS 2.00 pixels. Convert using the [model frame origin](sprint270.md) of 92.06 m. At rows 3396–3425 the upper spans measure 18.06 and 20.81 pitches. Moving each chosen line by up to five pixels preserves each inferred integer step. This tests reading error only. At F the nearby lines at columns 8283, 8354.5 and 8431.5 need interpretation. The latter pair bound about two pitches. The plan places the division at the aft edge of this pair. G also appears to step above the bunker.
* On [Halpern’s figure 4, page 9](https://www.titanicology.com/Titanica/LifeboatLaunchTimesList%26TrimPart1.pdf#page=9), use the [303 crop](sprint303.md) at 5×. Columns 1132, 649 and 85 span 18 and 21 frames at about 26.85 pixels per frame. Fit the [starboard light sequence](spaces/ports310.csv) at rows 815–831 to 18 [profile marks](../exterior/ports244.json) between 37.25 and 74.75 m in order. This uses [Read’s 1:144 profiles](https://titanic-cad-plans.website/titanic-plans/) without fixing the divisions. Station = 54.18485 + (649 − column) × 0.03402306 m. RMS 25 mm, worst omitted mark 84 mm. All three forward starboard and 18 of 19 port checks at rows 20–45 match within 83 mm. A port symbol at column 636 projects to 54.63 m without a profile match. The port profile mark at 61.00 m has no matching circle. Leave both unresolved. Modern drawings may share sources.
* Thus **one** of the two pitches forward at F comes from the proposed step. The other is a datum discrepancy between the lower atlas and the fitted profile. The [older forecastle-break registration](sprint269.md) can differ by another half metre. The table gives calculation precision. It does not establish as-built stations or justify translating engineering below.

## What the trial can accommodate

Columns 703 and 783 independently predict the forward passage wall at 52.348 m and end of cubicles at 49.626 m. Test two pitches of passage, three pitches divided between showers and thirteen cubicles forward to E. A rigid translation cuts into showers and carries the bench 183 mm into the basin. Holding E for now avoids a 914 mm overlap with the third-class reservation. It gives thirteen 844 mm bays. The trial bench at station 51.76 is only 900 mm long. Those sizes test clearance.

Run `node viewer/check-310.mjs` after export. At this fit the forward partition and F clear the nearest modelled starboard rims by 226 and 259 mm respectively. Two copied leaves and temporary obstacles test movement forward through the inner plate, to starboard across the passage, then forward through the pool door. The 5,397 planar samples include both turns, the outboard path around the pool and each cubicle and shower entrance. At 315 points over the casing the existing meshes leave at least 2.76 m below a probe 180 mm below proposed floor and 2.36 m above a probe 100 mm above it. This does not establish structural support or validate a rebuilt walk. No atlas, hull or route changes here.

## Conditions before a rebuild

1. Check the stair against E Deck, lift lobby and trunks. Column 546.5 predicts 57.67 m, the profile near column 8236 gives about 57.15 m and the current transverse flight is at 56.90 m. Keep the present landing. Reconcile the roughly 33 ft basin on the plan with [the published 30 × 14 ft bath](https://www.encyclopedia-titanica.org/passenger-accommodation.html).
2. The **separate fore-and-aft passage** beside cooling still encounters a shampoo slab. The [secondary dimensions, post 8](https://www.encyclopedia-titanica.org/community/threads/turkish-baths-size.55065/) suggest 35 ft 6 in × 3 ft 6 in. Column 327 gives a length of 10.96 m against 10.82 m. Rows 678–709 agree with a corridor centred near +9.49 m. A 17 ft cooling room inboard places a wall at +3.77 m. The parked inner plate reaches +4.41 m, crossing that line by 638 mm if the wall runs to F. Test a return or forward-face slide. Recheck F031 and the electric and shampoo rooms together.
3. Keep the outer crossing closed. Verify the raised sill, remote controls, side lights, existing walks and service access before replacing the current entrance. No evidence here settles the slide direction or places a control on E Deck.
