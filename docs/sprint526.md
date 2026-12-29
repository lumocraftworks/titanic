# The dry store above the forepeak tank

[Study 628](sprint628.md) opens the dry store forward of the landing, fits the frame and reverse bars and locates a provisional lead for the tank overflow. The sealed tank and G scuttle are unchanged.

[Start on G Deck](https://rmstitanic.app/explore/?start=FOREPEAKORLOP) and walk toward the opening. At the foot of the ladder, turn toward the bow and walk 0.90 m, then turn to starboard to see the landing. The floor beneath you forms the watertight roof of the trimming tank. The route ends here. The [inquiry’s account of flooding](https://titanicinquiry.org/BOTInq/BOTReport/botRepGradEff.php) independently identifies the Orlop tank top as the lowest destination reached from the deck scuttle forward of the collision bulkhead.

Coming from [F Deck](https://rmstitanic.app/explore/?start=FOREPEAKG), go around the forward edge of the opening on G. Walk 0.90 m toward the bow, cross 1.72 m to port, then walk 0.90 m aft. Face starboard to descend. This extends the route that [study 523](sprint523.md) stopped on G.

![G Deck approach beside the chain locker and a section through the ladder down to the watertight Orlop](plan-526.svg)

## Where Hemming went

In the [US Senate inquiry](https://www.titanicinquiry.org/USInq/AmInq07Hemming01.php), lamp trimmer Samuel Hemming describes going with the storekeeper to the top of the tank. In [British inquiry questions 17716–21](https://www.titanicinquiry.org/BOTInq/BOTInq15Hemming01.php) he recalls removing a hatch, descending and finding the store dry. He places it immediately forward of the chain locker. These accounts come from one witness. He may be describing the first hatch beneath the forecastle head. He does not identify a separate lid on G or count the intermediate ladders.

[Edward Wilding, questions 19982–85](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding02.php), identifies the heavy line over the peak tank as a watertight boundary protecting the stores. The [structural report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) places that flat at the Orlop. Here the tank top means the roof of the forepeak tank. It is distinct from the top of the cellular double bottom farther aft. The [compartment schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) records no door through collision bulkhead A.

## Locating the opening

On [court exhibit 14b](https://catalog.archives.gov/id/5722336), [page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), crop 425 × 355 at (11505, 3363) on the 13,249 × 11,481 scan. Bow right. Just forward of the locker face near local column 173, the G and Orlop lines lie near rows 131 and 231. At about 41 pixels per metre this is consistent with an eight-foot descent. Shifting one control five pixels changes the estimate by about 120 mm. The broken Lower Orlop line crosses the tank.

[The Shipbuilder, June 1911, plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) shows a ring in a small outline on G beside the locker. On the 10,940 × 5,600 scan, compare the G crop in study 523 with the 590 × 765 Orlop crop at (9670, 3130). The store lies below the mark. A corresponding opening through its floor is not evident. This joint Olympic and Titanic drawing helps locate the descent but does not settle the symbol’s function.

## How the model fits

X210 now links G001 with the dry portion of Orlop001. The 0.94 m square opening is centred at station −26.85 m, about 90 mm forward of the estimated symbol centre. A 480 mm shift to port leaves room for the arrival from F at 320 mm starboard. The new ladder has nine rungs over a fitted 2.4384 m drop. Its upper approach lies 1.40 m to port. The aft rim clears the nearest face of the locker partition by 56 mm.

The 2.76 m wide inspection bay extends from station −28.22 to −26.2868 m. Its floor follows the local deck curvature. These limits, the ladder and the approach are reconstruction choices. The full store, its contents and the chain locker interior remain open research questions. X211 and X212 stay proposed. Neither provides access to the sealed tank represented by Lower001 and Hold001.

## Checking the export

After regenerating the atlas and walking routes, run `node viewer/check-526.mjs`, `node viewer/check-523.mjs` and `node viewer/check-52.mjs`. The new check samples both faces of the solid floor at 11,921 positions, the opening in G at 2,025 positions and all nine rung heights. It checks 3,294 support and headroom positions and 1,449 clearances along the ladder. Thirty-six walks exercise both landings in both directions at three speeds and three frame rates. The least of 3,172 sampled transverse hull margins was 555 mm. At 204 wall joints the largest difference from the underside of G was under 0.63 mm. These measurements describe the exported model.
