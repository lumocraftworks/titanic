# Three cargo levels under No. 1 hatch

[Study 622](sprint622.md) adds the separate Orlop inspection and checks the paired side plates on both levels.

[Study 596](sprint596.md) continues both decks to bulkhead B on either side of the enclosed stairs. The central stop and both covers remain.

[Start in the Lower Orlop](https://rmstitanic.app/explore/?start=HOLD1) and walk aft. Step onto the closed hatch boards, then look up at the separate Orlop cover. [COVER1](https://rmstitanic.app/explore/?start=COVER1) starts near its forward edge. The [firemen’s spirals](sprint37.md) pass beside the cargo spaces. Neither provides a verified landing here.

**The projected ladder misses the tank top.** At the original starboard marker, the hull turns inward about 1.22 m above the fitted bottom of the hold. No descent is counted. The historic ladder position and the exact shape of the lower bow are still open questions.

![Section of the three cargo tiers below G and the interference between the proposed descent and the narrowing shell](plan-563.svg)

## Which lines are decks?

[The inquiry’s description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) puts G and the Orlop about 8 ft apart. [Wilding, questions 19982–87](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding02.php), discusses the two partial decks below G. His answer while pointing at the drawing runs on into other holds. Use the actual section to tell where the lower line stops.

On [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) crop 790 × 535 at (10870,3490) in the 13249 × 11481 image. The bow is to the right. At bulkhead A, column 658, the G, Orlop and Lower Orlop lines lie near rows 10, 110 and 208. At B, column 87, they lie near 34, 137 and 236. Scale by the [45 ft A–B interval](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php). The four separations give about 2.35–2.47 m assuming equal scales. The lower line is continuous through the cargo space and broken inside the [forepeak tank](sprint562.md). Two distinct Orlop surfaces belong in the hold.

The court profile shows steps of roughly 10–13 pixels over the openings, about 240–310 mm. The working fit uses an 8 ft interval and a 254 mm rise on each cover. Its 85 mm deck depth, 55 mm boards, transverse support and joint layout are estimates. These readings cannot resolve steel plate gauges.

## Where the hatches align

On [The Shipbuilder, 1911, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) take three 830 × 590 crops from the 10940 × 5600 scan with left edge 9077. Read from the top left. The lower spiral symbols are aft of the openings. At tank top the outline over the cargo hold is dashed and marked **over**. It gives no evidence of another hole through the inner bottom.

| View | Top row | A, B columns | No. 1 columns | Centre from bulkheads, m | With origin trial, m |
| --- | ---: | --- | --- | ---: | ---: |
| Orlop | 3142 | 754, 211 | 268–414 | −12.20 | −13.65 |
| Lower Orlop | 4130 | 726, 185 | 238–393 | −12.22 | −13.68 |
| Tank top | 4660 | 680, 136 | 194–344 | −12.27 | −13.72 |
| Court profile | 3490 | 658, 87 | 148–305 | −12.26 | −13.72 |

Subtract the distance right of B from station −8.9132 m using each image’s own scale. The last column subtracts another 1.455 m as in [study 528](sprint528.md). This tests a possible registration difference. It does not settle the frame number. Retain the 14 × 12 ft fitted opening centred at −13.75 m. The unshifted projection would overlap the separate spiral housing. The [G cover and grating above](sprint528.md) stay independent.

## Refitting the decks

The previous [inspection fit](sprint37.md) had a level floor at −18.45 m and a separate ceiling across the roof hatch. The [revised geometry](../exterior/hold563.py) carries both plates up towards the bow with the slope of the adjacent forepeak flat. At the opening centre the Lower Orlop deck line is −17.573 m and the Orlop line −15.135 m. Each carries one raised closure. The existing inspection bay spans −22.31 to −11.90 m. Its lining stops short of A and the spiral housing. The narrow side margins, cargo fittings and aft continuation around the stairs need further work.

Below the Lower Orlop, the [1911 hull account](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) gives 5 ft 3 in for the normal depth of the double bottom. The inquiry rounds it to about 5 ft. On the profile the separation near B is about 65 pixels, or 1.56 m. That depth describes the structure between the keel and the inner bottom. The thickness of the tank top plating itself remains unknown.

The new inner surface starts against the aft face of A and follows the shell to B. Set the top at −22.824 m near the hatch. Follow the rise of the fitted keel forward, smoothing the model step near station −17 m. The plate edge sits 1 mm inside the hull. The fitted spiral foot stands at −21.35 m. [Study 567](sprint567.md) measures the 1.389 m gap below the floor slab and tests a lower position against the shell. No connection is inferred through that gap.

## Testing a descent

[X331](sprint318.md) is 320 mm inside the starboard rim, 1.814 m from centreline. At that offset the shell is at −21.603 m. The half breadth at the inner bottom below the hatch is just 0.966 m. This rules out continuing the marker straight down through the current mesh. A portable ladder, a different side or a change of direction would require evidence. [Dock practice](sprint541.md) supports provision for workers during cargo operations. It does not place X188, X189 or X331. [Wilding’s proposed trunk](https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding03.php) between G and Orlop describes a hypothetical alteration.

Run [check 563](../viewer/check-563.mjs) after export and the route survey. It tests the bottom edges on both sides, the separation between plates and lids, the starboard projection, twelve crossings of the lower boards and the absence of a new transfer. The export passed 480 tank top edge checks and 280 deck and cover samples. At 326 additional positions around the square coaming, the check compares the physical height with the viewer’s gradual rise over the last 210 mm of approach. The aft edge ends just 21 mm before the return wall, leaving no walk around that end. The least overhead clearance at those points was 2.099 m. Repeat checks 37, 204, 318, 528 and 541. The Orlop and tank top remain outside the walk. Lower002 remains a separate inspection area.
