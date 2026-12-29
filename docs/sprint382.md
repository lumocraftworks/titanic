# Study 382 · B Deck single bedsteads

[Study 599](sprint599.md) measures which bedstead parts can share a download while retaining the differences between these rooms.

![Bed end elevations and aisle orientation](plan-382.svg)

## Which rooms

The [Titanic deck plan key, B Deck](https://www.encyclopedia-titanica.org/deck-plan-key.html) identifies B-7–12, B-14–15, B-18–21, B-24–27, B-30–33 and B-36–39 as having a sofa that could accommodate an extra passenger. Each of these 24 model rooms already has one fixed bed and a sofa. The key supports the occasional berth. The choice to apply one family of bedsteads to all 24 remains an inference. No extra bed, change of capacity or change to the walking footprint follows from this study.

## What the photograph shows

Open [The Shipbuilder, midsummer 1911, page 96, figure 108](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/96a-FirstClassSingleBerthStateroomOnBDeck-500.jpg). At the far end of the bed, look between the two tall posts above the pillow. Six short turnings sit under the raised crown. The lower edge rises at the middle and falls away into two curved shoulders. At the near end the long turnings stand in front of the coverlet. A second upholstered object obscures some of them. Below the long wooden side rail a gathered covering hangs toward the deck. The [article’s introductory note and figures 107–109](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html) make this a contemporary Olympic-class comparison. The plate does not identify a numbered Titanic room. [Project 401](https://titanichg.com/project-401) is a modern comparison only. No dimensions or room assignments come from that reconstruction.

## Reconstruction and limits

The former opaque panels in both ends have been removed. The bed has an arched head field, open shoulders, six head spindles, ten foot spindles and four tapering finials. Ten is an estimate where the foreground hides the right side. The 1.97 m length and 760–800 mm widths follow the existing furniture inventory. Rail heights, turning profiles, 72 mm fold repeat and 55 mm nominal deck gap are modeling choices. Local post bottoms follow B Deck camber and sheer. The direction toward the sofa selects which side gets the valance, including where the bed turns through 90 degrees. The high rack and the small fitting hanging below it still need a wall clearance study before placement.

## Checks

Run `node viewer/check-382.mjs` from the checkout. It probes the exported B Deck packs at every spindle, clear interval and finial, then checks the valance on the sofa side and the absence of a second one against the wall. Compare B-7 with B-8, then B-18 with B-24 to see the two bed orientations and the reversed aisle. The bed and its new parts travel in the same spatial pack. There are no new textures.
