# The fresh-water tank beneath the specie room

[Study 594](sprint594.md) replaces the provisional low lid with a raised closure at the same station. The tank, passage and cargo approaches remain as described here.

[Look up at the closed cover of No. 3](https://rmstitanic.app/explore/?start=COVER3). Follow the passage wall forward to the new end of the cargo space. The fresh-water tank beyond that wall extends over the firemen’s passage and down on both sides. [Enter from the reserve door at D](https://rmstitanic.app/explore/?start=COAL521) to see how the route under the tank stays separate.

![The former lower hatch crossed the fresh-water tank. The corrected position ends ahead of the baggage and mail return. The section shows water above the sealed passage.](plan-585.svg)

## A second measurement of the tank

[Study 521](sprint521.md) identified a possible fresh-water tank just aft of C. On [the court drawing, exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) the section labels that tank above the firemen’s passage. The after boundary continues as a broken line below its crown. On [The Shipbuilder, 1911, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) the tank occupies both sides of the passage. The section and the tank-top plan agree to about 23 mm in their projected stations. This is closer than the line widths warrant.

For each crop the bow is right. Scale the [51 ft C–D interval](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) from C at station 6.6316 m. Multiply the distance in pixels left of C by 15.5448 m and divide by the pixel distance from C to D.

| Drawing and crop, in pixels | Columns C, D | Tank end | Hatch front and back | Projected stations, m |
|---|---|---|---|---|
| Plate V tank top, 1170 × 1100 from (7870, 4350) on 10940 × 5600 | 747, 155 | 677 | 638, 505 | 8.470 · 9.494–12.986 |
| Plate V Orlop, [study 556](sprint556.md) | 625, 30 | below | 519, 384 | 9.401–12.928 |
| Court section, 880 × 762 from (9550, 3260) on 13249 × 11481 | 778, 153 | 705 | 661, 517 | 8.447 · 9.542–13.123 |

Six pixels span roughly 150 mm. The fit takes two 36 in frame intervals aft of C, placing the tank end at 8.4604 m. The lower cover starts at 9.40 m and retains the 12 × 20 ft opening. The tank and hatch limits remain adjustable in [the third cargo row](../exterior/controls.json). [Wilding’s account of exhibit 4-a](https://titanicinquiry.org/lol/depositions/wilding04.php) puts the watertight passage beneath Nos. 2 and 3, with the passage roof below the next deck. As at [No. 2](sprint564.md), the extra centre walls above that roof are gone. The transverse beams span the centre outside the trimmed opening.

## What this settles for the door

Previously the lower cover began at 7.4712 m, almost a metre inside the tank. It now starts 0.940 m beyond the tank and lines up with the likely single swing from the specie room. The Orlop and Hold markers follow the revised lower axis at 11.2288 m. The C Deck mouth remains at 9.30 m. The 1.929 m difference is a **registration conflict**. A stepped cargo shaft would need its own evidence. The intervening deck projections still need review.

[Follow the forward mail room](https://rmstitanic.app/explore/?start=MAIL518) to see the closed starboard lining. [Study 577](sprint577.md) cleared that approach. It did not establish the height of the cargo hatch coaming or how a person could reach X292. The repaired underside now covers the gap found in [study 568](sprint568.md) at station 11.18 m. The model closure is 90 mm below the mail floor. The [secondary account of the hatch doors](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/) does not specify the boarding carried here. The single swing, both pairs and the ladder remain proposals. No route enters the tank or crosses the hatch.

## Why the capacity is still open

[Samuel Halpern, *Titanic’s Hidden Deck*, figure 7](https://www.encyclopedia-titanica.org/titanic-hidden-deck.html) places the tank up to Orlop level and reports 170 tons. A grid through the fitted shell yields about 124 m³ after subtracting the nominal passage, before deducting internal steelwork. Even at one metric ton per cubic metre that would fall well short.

The court section puts the Orlop and inner bottom near rows 387 and 645 at the tank. Applying the longitudinal scale vertically gives about 6.42 m between them. The shared inspection floor and cargo ceiling in this model are only 4.96 m apart. A trial extending the fitted loft down to that depth gives roughly 149 m³, or 156 m³ without the 280 mm inset on each side. The [inquiry’s general deck and tank-top heights](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) and [mail-room flooding level](https://titanicinquiry.org/BOTInq/BOTReport/botRepFlooding.php) need reconciliation with the actual offsets and tunnel width. Stretching the tank aft to gain capacity would contradict both drawings. The tank stays a closed envelope within Hold004 until a separate tank register and better vertical controls are available.

## Repeat the checks

Run [check 585](../viewer/check-585.mjs) after export and route registration. It probes 13,366 roof positions, including 472 close to the cover edges, checks 7,400 sections through the tank and measures 2,506 points under the independent mail and baggage floors. The expected gap below those floors is 20 mm. It also checks both inspection lanes in both directions and rejects walking samples inside the tank. Repeat checks 204, 318, 518, 521, 529, 530, 556, 564, 568 and 577. The shorter cargo lanes change the sample count without changing the number of accessible rooms.

On the combined export, all 42 port and 60 starboard cargo samples connect to the main route. The nearest sampled tank boundary stays 236 mm inside the hull. These checks establish circulation around the fitted tank. They cannot resolve its capacity.
