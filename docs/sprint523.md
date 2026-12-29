# The forepeak ladder runs beside the chain locker

[Start on F Deck facing the opening to G](https://rmstitanic.app/explore/?start=FOREPEAKG). Walk toward the opening to descend. Turn back to inspect the short port aisle. When coming from [the E Deck ladder](https://rmstitanic.app/explore/?start=FOREPEAKF), move about half a metre to starboard on F, then slightly aft, then toward starboard again. The two approaches are staggered so that crossing the first landing does not automatically start the next descent.

![Plan of F Deck with the staggered approaches and section showing the earlier ladder in the chain locker](plan-523.svg)

## Finding the store

[Samuel Hemming, questions 17716–21](https://www.titanicinquiry.org/BOTInq/BOTInq15Hemming01.php), describes lifting a storeroom hatch with the storekeeper and descending as far as the tank top. He identifies the store immediately forward of the chain locker. His evidence supports the descent and the location of the store. It does not identify a particular opening on each deck.

On [court exhibit 14b](https://catalog.archives.gov/id/5722336), [page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), crop 1,550 × 875 from (10,700, 2,990) on the 13,249 × 11,481 scan. The bow points right. In the profile the chain locker runs down from E to the Orlop between the divisions near columns 828 and 980. The [earlier registration of the step in bulkhead A](sprint445.md) gives working stations −22.6292 and −26.2868 m. The model retains the lower position of A on F and G. The forward face of the locker lies under the upper panel.

Compare [The Shipbuilder, June 1911, plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up). Use the [10,940 × 5,600 scan](https://archive.org/download/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) with bow right and port up. Columns are local to each crop.

| Deck | Crop origin | Size | Chain locker columns | Small outline in store |
| --- | --- | --- | --- | --- |
| F | 9530, 590 | 700 × 490 | 332–477 | 477–516 |
| G | 9480, 2050 | 880 × 550 | 382–532 | 532–571 |

The outlines touch the forward face of the locker near the centreline. G also has a circular mark. At roughly 41 pixels per metre their centres are about 0.48 m forward of that face, or station −26.76 m. Five pixels correspond to about 120 mm. This local comparison uses the same locker face as a control. It cannot independently establish the position of A. The joint Olympic and Titanic drawing does not distinguish the scuttle, its cover and any ladder below it.

## What changed

The previous X1537 ladder at −24.42 m would have taken visitors through the locker. Both store landings now end at its forward face. The fitted opening is 0.94 m square and centred at station −26.85 m, 0.32 m to starboard. This leaves 56 mm between its aft edge and the near face of the 74 mm partition. The transverse offset, nine rungs and exact aperture are working dimensions. Both landings are partial inspection areas. The store fittings and the chain locker interior remain to be established.

| Link | Descent | Station | Upper approach | Foot |
| --- | --- | ---: | ---: | ---: |
| X1536 | E to F | −27.12 m | 0.21 m port | 1.22 m port |
| X1537 | F to G | −26.85 m | 0.69 m port | 0.32 m starboard |

The [D landing](sprint311.md) and X1536 stay in place. The new X1537 supersedes the earlier port alignment in [study 445](sprint445.md). Extending the F and G walls to the overhead also closes gaps of 256 and 103 mm respectively.

## Why the walk stops on G

On plate V crop 1,700 × 2,400 at (8730, 3020). The Orlop shows a store and chain locker. The lower Orlop and tank top both show the peak tank. The lower Orlop level crosses the tank as a dashed line in the court profile. The [inquiry structural report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) describes the forepeak Orlop as a watertight flat. The [compartment schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) records no door through A.

Orlop001 reserves the store and locker above the tank. Lower001 and Hold001 track two heights in the same trimming tank. The former label for Lower001 suggested another dry store. No extra floor has been added. X210 remains a proposed approach to the Orlop store pending a separate check of the G opening. X211 and X212 do not provide routes into or through the tank.

## Reproducing the inspection

Run `node viewer/check-523.mjs` after exporting the model, atlas and walk survey. The two landings passed 36 walks in both directions at 1×, 3× and 6× across three frame rates. The check samples 1,116 floor and headroom positions, 1,089 positions on the ladder transfer and all nine rung heights. At 328 wall joints the largest sampled difference in height from the underside of the deck was under 0.03 mm. Another 700 rays checked both faces of the locker partition. The least of 1,764 transverse hull margins was 475 mm. These figures describe the exported geometry. They do not measure shipyard tolerances.
