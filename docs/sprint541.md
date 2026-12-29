# How did workers enter the forward cargo holds?

[Look up from the Lower Orlop under No. 1](https://rmstitanic.app/explore/?start=COVER1). Then compare the [port](https://rmstitanic.app/explore/?start=HOLD2) and [starboard](https://rmstitanic.app/explore/?start=COVER2) inspections under No. 2. The firemen’s passage separates the last two positions. The viewer can take you to either side. There is no verified walk between them.

![The forward cargo openings, the protected passage and the separate layers that block a descent through either opening](plan-541.svg)

## Access during cargo work

The [British dock regulations of 24 October 1904](https://upload.wikimedia.org/wikipedia/commons/4/49/UKSRO_1904.pdf#page=176) cover loading and unloading in docks, harbours and canals. [Regulation 6, page 149](https://upload.wikimedia.org/wikipedia/commons/4/49/UKSRO_1904.pdf#page=179) called for ladder or step access to a working hold more than six feet deep, with hand and foot support to the top of the raised hatch rim, or coaming. It favoured aligned flights where the lower openings allowed. It also called for foot clearance beside cargo, space between winch and coaming and no more recess under the deck than necessary.

[Home Secretary Herbert Gladstone, 28 May 1908](https://api.parliament.uk//historic-hansard/commons/1908/may/28/ladders-in-ships-holds) explained that these rules prescribed no uniform ladder design. [Alexander Carlisle’s deposition](https://titanicinquiry.org/lol/depositions/carlisle1.php) describes hold access through an opening by vertical ladder or stanchion. These sources support a descent during cargo work. They leave the side, attachment and availability at sea unresolved.

## The hatch and the spiral stairs

[Wilding, questions 20380–91](https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding03.php), discusses what would have happened **if** No. 1 hatch had been enclosed by a watertight trunk between Orlop and G. He places the spiral outside that proposed enclosure. [Archer, questions 24410–20](https://www.titanicinquiry.org/BOTInq/BOTInq25Archer03.php), describes a separate proposal between E and D that was never fitted. The [closing arguments](https://www.titanicinquiry.org/BOTInq/BOTInq33Arguments03.php) also distinguish the hatch and the stairs. The lower stair enclosure and passage described by [Wilding on exhibit 4-a](https://titanicinquiry.org/lol/depositions/wilding04.php) protected the route to the stokeholds. No side door into either cargo hold follows from this testimony.

[Symons, questions 11365–11410](https://www.titanicinquiry.org/BOTInq/BOTInq10Symons01.php), could see down through the grating at No. 1 during the casualty. The [study 528 lining](sprint528.md) reconstructs that view to the covered hatch on G. Its exact boundaries are inferred. The sightline establishes neither a watertight casing nor a ladder position. [Plate V of the joint 1911 plans](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) places the spirals separately from the cargo openings. Keep X240–241 and X253–254 as spiral transits.

## Testing all four edges

The [study 318 projections](sprint318.md) put X331 and X332 320 mm inside the starboard edges. We tried the same inset along all four sides every 100 mm, stopping at least 450 mm short of each corner. At each candidate we tested the lower surface and three weather-deck approaches outside the rim. Each end had to pass navigation, support and headroom checks. The three right-hand columns count pairs of usable endpoints, before checking the space between them.

| Opening | Lower inspection | Usable lower points | 0.60 m out | 0.85 m out | 1.05 m out |
| --- | --- | ---: | ---: | ---: | ---: |
| No. 1 | Lower002 | 120 of 120 | 33 | 87 | 65 |
| No. 2 | Hold003 | 142 of 184 | 122 | 122 | 122 |

**Later exports.** [Study 546](sprint546.md) cleared the C slab beneath the side gratings on No. 2. The 366 approaches to the two long sides still encounter D plating. [Study 563](sprint563.md) graded both cargo plates under No. 1 and fitted a narrow tank top. [Study 564](sprint564.md) rebuilt the Orlop around the passage under No. 2. The extra ceiling sheets are gone under both openings. All 551 endpoint pairs still meet closed boards. At No. 1 the X331 line also runs into the hull before reaching the tank top. [Study 567](sprint567.md) explains why the stair foot beside the opening needs its own review.

The observations below describe the earlier export.

The **551 endpoint pairs** represent 242 distinct vertical lines. A ray along every line met the modeled lower cover and a separate ceiling face. Removing a single lid would still leave a barrier. The following are observations of this export, with heights in model metres.

* At No. 1, the forecastle brackets and deflector limit approaches close to the coaming. At the proposed starboard line the cover underside lies near −16.18 m, the ceiling at −16.14 m, the G closure near −12.70 m and the forecastle slab above. This inspection starts on Lower002. X331 targets Hold002, a deeper space that still needs a landing.
* At No. 2, both long sides give the same result. All 41 positions per side passed both endpoint tests at each approach distance. The lower cover begins near −16.43 m, followed by the ceiling at −16.39 m, D plating near −5.69 m and C well plating near −2.98 m at the centre of each side. The middle of the opening is over the protected passage. A ladder on one side alone would leave the opposite inspection isolated.

Run `node viewer/check-541.mjs` against the exported ship and route graph. The check keeps the two ladder proposals distinct from the cargo mouths X121 and X122 and verifies the separate walks. The upper slab contacts are reported so a future casing correction can be measured independently. A yard drawing of hatch beams and ladders, a cargo-working photograph or an inventory identifying portable ladders by hold could narrow the search. Until then both covers stay closed.

[Study 580](sprint580.md) revises the No. 1 hatch cover and the four lights above the cargo grating.
