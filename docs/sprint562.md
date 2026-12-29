# Study 562 · Where the forepeak ladder ends

[Study 628](sprint628.md) opens the dry store forward of the landing, fits the frame and reverse bars and locates a provisional lead for the tank overflow. The sealed tank and G scuttle are unchanged.

[Descend from G into the store](https://rmstitanic.app/explore/?start=FOREPEAKORLOP). At the bottom of the ladder you are standing on the watertight roof of the forepeak trimming tank. The atlas previously suggested two more descents here. The evidence places both lower survey heights inside one tank. The dry walk ends on the Orlop.

![The Orlop roof in plan and a transverse section at collision bulkhead A. Two dashed lines locate samples within the same tank.](plan-562.svg)

## Why the floor continues to the hull

[Samuel Hemming](https://www.titanicinquiry.org/BOTInq/BOTInq15Hemming01.php), questions 17716–21, describes a dry store just forward of the chain locker. His [US account](https://www.titanicinquiry.org/USInq/AmInq07Hemming01.php) places him on top of the tank. The [inquiry report on flooding](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepGradEff.php) traces the descent from the scuttle to the Orlop.

[Edward Wilding](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding02.php), questions 19982–85, identifies the heavy line over the tank as watertight. Questions 20030–32 locate the forward end of the cellular double bottom at the after end of the forepeak. The tank extends down to the outer shell. This explains why a broken reference line on the profile can run across the tank without a dry deck at that height. The [structural report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) identifies the Orlop flat. The [compartment schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) records no door through A.

## Locating the ends

Use [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) at 13,249 × 11,481 pixels. Crop 425 × 355 from (11505, 3363), bow right. The roof line rises about 13 pixels over 320 between local columns 25 and 345. This agrees approximately with the model’s rise of 1.56 m in 38.1 m. Shifting one end by just two pixels changes that slope by about 0.006. The reading checks the direction and approximate rise only. Use [Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) and [study 526](sprint526.md) for the ladder position.

* **Forward.** The top surface meets the modelled stem at station −36.622 m. Each face meets the triangles of the hull independently, so the underside can finish at a slightly different station. Stations increase aft from the forecastle break.
* **Aft.** Adding the inquiry’s 46 ft to the project bow datum of −36.65 m places lower A at −22.6292 m. The forward face of the chain locker used for the landing lies 12 ft farther forward. [Study 445](sprint445.md) explains the distinction between upper and lower A. The new lower panel runs from the roof underside to the shell, down to −23.757 m on centreline at its forward face. Its aft face clears the existing No. 1 inspection floor by 245 mm.
* **Across the ship.** The original 2.76 m wide landing remains between −28.22 and −26.2868 m. The new surface follows the landing plane across that width. Outboard of it, a second plane meets the nominal deck curve at 3.30 m from centre. The model uses the existing 85 mm floor depth and the upper partition’s 74 mm visual depth. Neither dimension is a measured steel thickness.

## Two entries in the atlas

The former minimum drawing width carried the deep survey strip into open water near the bow. The revised outline starts where the nominal hull half breadth will accommodate a 120 mm inset and at least 50 mm of sample on each side. The higher strip already fits at its existing forward limit. Both stop at A. The table describes the inset samples, in metres.

| Reference | Height | First station | Half width there | Half width at A |
|---|---:|---:|---:|---:|
| Lower001 | −18.45 | −31.0000 | 0.7667 | 2.1232 |
| Hold001 | −22.50 | −28.4806 | 0.0500 | 0.4429 |

X210 still leads to the landing. X211 and X212 remain at their original survey positions as review markers, so earlier reports can still be traced. Neither grants access. The inspection cover location, pipework and means of maintaining the tank remain unresolved. No extra walk or accessibility closure is counted. The full dry store and the chain locker fittings remain separate work.

## Checking the exported model

Run the following from the project root after exporting and regenerating the atlas.

* `node viewer/check-roof562.mjs` checks 14,612 samples on the two faces, including 1,302 in the original bay. It probes the hull edge at 2,248 positions just inside and outside the rim, checks the joint at A and casts 250 rays down to the shell.
* `node viewer/check-seal562.mjs` checks both sides of A at 7,872 positions, 492 shell margins and 250 cap joints. Existing exterior seams seat into the shell by up to 5.71 mm here. A butt strap near station −30.48 m seats up to 3.51 mm inside the roof edge. These local contacts are checked separately. The tests describe a rendered enclosure and do not simulate flooding.
* `node viewer/check-562.mjs` checks the two review markers, 1,200 transverse measurements and 1,813 paired samples on the landing and down to the shell. The least measured horizontal inset is 110.86 mm. Repeat checks 52, 445, 523 and 526 to exercise the dry route above.
