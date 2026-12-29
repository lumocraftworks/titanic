# Study 11 · From the well decks to D Deck

[Study 12](sprint12.md) extends these landings to the D promenade and E Deck.

[Route map](views/routes11.svg) · [Walkthrough](walkthrough.md) · [Blender file](../exterior/Outfit.blend) · [Adjustable dimensions](../exterior/controls.json)

![No. 1 hatch with a sloping sea deflector, two vent lids and four lights](views/Hatch11.png)

## Three walks to try

1. Press **[** and walk forward through the open doorway beside the exterior stair. The door on the left belongs to the lamp room. Descend to D and come back up. Compare the [standing](views/Forward11.png) and [seated](views/Seated11.png) sightlines.
2. Press **,** and pass the starboard side of No. 6 hatch to the door. Enter and turn toward the centreline. **]** starts inside, aligned with a descent. D is the limit of this model. The historical entrance continued to G.
3. Press **.** to face the second-class stair on C Deck. Go up on the starboard side, cross the landing behind the lift, then turn aft and climb the port flight to B. The stair onward to the Boat Deck passes A without an exit. Walk aft on B and return by the external stairs to the after well. Enter either side passage on C to return along the covered promenade.

These routes show where the geometry connects. A raised gate or open leaf is an inspection choice. Access depended on class, crew duties and circumstances.

![Both entrances beneath the poop on either side of No. 6 hatch](views/Poop11.png)

## Reading the plans

The [British inquiry report, C and D Deck](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) establishes the library between two stairways, side promenades, paired forward ladders and the effective width under the poop. The [court exhibit, sheet 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) supplies the relationship of the stairs to the lift, wells, entrances and hatch outlines. The [D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) in the [Olympic and Titanic collection](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) is a cross-check on the footprint below. Sister-ship details remain provisional.

One Blender unit equals one metre. Station zero is the forecastle break, 38.10 m aft of the bow datum. Stations increase aft and positive X is starboard. Register each plan on the centreline and local break or lift shaft. Transfer nearby door and stair spacing within that registration. Do not project a single pixel scale from one reduced image across all decks.

| Area | Evidence and scale | Reconstruction choices in metres |
| --- | --- | --- |
| Library | Stairs at both ends. The C and B drawings place flights beside the lift. | Covered walks extend forward to 157.95. Each side opens at 162.60 and 164.76. The new flights run between 161.50 and 159.50 at X ±1.85. Width 1.64 and the half-rise turn are estimates. |
| Forward | Two 4 ft ladders per side, each 1.2192 m wide. | Doors at X ±6.46. Two banks centred at ±5.82. Descend from −2.18 to −4.67. Landing ends at −6.46. |
| Under poop | Reported effective width 16 ft to E. | Two doors at X ±3.54 at 198.96. Four adjacent 4 ft runs represent the combined width. The division and rail spacing are inferred. Descend from 203.78 to 206.75. Landing ends at 209.32. |

The model uses nominal C–D intervals of 9 ft forward and 9 ft 6 in aft. These are deck-height controls, with local sheer and camber shared by the floor and walking model. Local headroom, exact slopes, door clear widths, hardware, room partitions and where the modeled landings end remain estimates. The library interior, working lift, accommodation corridors and lower decks are outside this study.

## Cargo hatches

[Bob Read, *Titanic’s Cargo Hatch Covers and Associated Structures*](https://rms-titanic.fr/otb/armement/otb_ecoutilles.pdf) provides nominal dimensions, beam counts and differences between openings. The [generator](../exterior/hatches.py) converts feet at 0.3048 m per foot. Coamings rise a nominal 30 inches and free radiused corners use 12 inches. Stations are model placements.

| Hatch | Across × along in feet | Station reference | Arrangement |
| --- | --- | --- | --- |
| 1 | 14 × 12 | centre −13.75 | Steel lid, four lights, two vent panels, bolts, brackets and forward apron |
| 2 | 20 × 16½ | centre 2.69 | Three beams, close cleats and aft reinforcement |
| 3 | 20 × 12 | centre 9.30 | Two beams and provision for securing bars |
| 4 port and starboard | 9 × 6½ each | forward edge 175.90 | One beam each. Covers on B, trunks through C and inverted cleats at the walls |
| 5 | 18 × 12 | forward edge 187.29 | Two beams against the entrance house |
| 6 | 18 × 10 | after edge 198.96 | One beam between the entrance doors |

The board and grating layout shows exposed construction. Canvas and heavy-weather bars are omitted. Board pitch, cleat and bolt counts, light positions, bracket projection and steel thicknesses are visual estimates. The two No. 4 trunks are closed volumes. The walk uses conservative rectangular clearances at rounded corners.

![Starboard galley stores hatch against the two house walls](views/Stores11.png)

## Verification

Run `node viewer/check-11.mjs` after the [rebuild](walkthrough.md). It compares 52 landing and promenade elevations with the exported shell within 8 mm, checks seven coaming footprints to 1 mm against nominal sizes, and tests the doors, overlapping decks, side clearances and trunks. These tolerances measure agreement between the files. Historical uncertainty is greater. Run `node viewer/check-routes.mjs --map` to regenerate the annotated routes.

Desktop Chromium 160 reached both D landings and the library turn over the LAN. Chromium touch emulation reached the forward landing with the thumbstick. The desktop test also confirmed that returning to whole-ship view releases the local sections and that revisiting the bow loads its detail again. These runs used SwiftShader on the Mini. Physical phone performance remains untested.

[Study 580](sprint580.md) revises the No. 1 hatch cover and the four lights above the cargo grating.
