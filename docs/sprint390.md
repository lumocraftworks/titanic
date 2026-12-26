# A working stair from D Deck to the maids’ and valets’ saloon

Enter the [forward end of the saloon](https://rmstitanic.app/explore/?start=CSTARBOARDMAIDSANDVALETSSTATION). Open the door and descend to port. Turn aft on the landing for the D Deck pantry. In the opposite direction, the saloon now continues aft past the first table without an intervening bulkhead.

![C Deck above the D pantry, showing the transverse flight, forward saloon door and provisional return to the starboard passage](plan-390.svg)

## Evidence for the working route

[James Johnson, British inquiry, questions 3343–3353](https://www.titanicinquiry.org/BOTInq/BOTInq04Johnson01.php), served in the first-class dining saloon. He links the pantry to working stairs and mentions A, B, C and E Decks. Several answers depend on pointing to a plan. His account supports the function of this route. The saloon he served in was on D Deck. The smaller saloon on C is identified separately by the drawing.

On [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [NARA 5722336](https://catalog.archives.gov/id/5722336), inspect columns 5200–6240 and rows 9350–9950 of the 13,249 × 11,481 scan. Locate C-136 on the port side. Across the ship, the pantry encloses the transverse stair between the engine casing and the fan space. Immediately under the down arrow a door swings into the pantry. The long starboard saloon reads as one space. A second swing appears by its aft end beside the after stairs.

## What changed

| Location | Model decision | Confidence |
| --- | --- | --- |
| D025 → D026 → C038 | Retain X390 at station 116.8244 m and the existing X089 flight centred at 115.8344 m. | Working route supported. The D return follows the [comparative D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) with a fitted door position. |
| C038 → C317 | Extend the C landing 354.6 mm to the lining at x +2.80 m. Move X655 here from the outboard passage. Hinge it forward and open into the pantry. | Swing read from 14b. The 860 mm aperture and 828 mm leaf follow the model schedule. |
| C317 → C318 | Remove the partition at 117.36 m. Record X1742 as an open edge across the 4.23 m room. Keep both survey identifiers and search entries. | The drawing supports the continuous saloon. The tables, presses and desks constrain the clear walk. Their placement remains provisional. |

The [study 28](sprint28.md) bath control gives 97.025 + (6621 − 5838) × 0.0246 = 116.2868 m at the door. This is 452 mm aft of the current stair centre. The fit holds the door on the stair axis pending a local frame register. Copying the shift directly would move the opening half a flight width.

## Unresolved boundaries

* The port reservation labelled “Port maids and valets station” occupies stations 115.00–117.36 m. Read C-136 between columns 5921 and 5790. The bath control gives 114.25–117.47 m, while holding the stair centre gives 113.79–117.02 m. Both place most of this reservation inside C-136. The break before C-138 measures roughly 36 pixels (0.89 m). Re-register the port row before reassigning the space. The new connection is starboard only.
* X656 at station 123 m is the model's provisional passage entrance. The aft swing near column 5299 calls for a fit against the after stair and adjoining enclosure. Its location and the outboard wall remain open questions.
* The saloon door gives a route to a working stair. It establishes no direct escape from machinery behind the casing. Retain X184 and X185 for review and keep the [D037 climb](sprint385.md) unresolved.

## Reproduction

After export, run `node viewer/check-390.mjs`. With only X390, X655 and X656 open it walks the route in both directions at 1×, 3× and 6×. It checks the closed leaf, swing, room links, 18 clear rays and three solid-wall probes through the former alley doorway. Run `node viewer/check-28.mjs` and `node viewer/check-44.mjs` against the regenerated route graph for the C Deck regression checks.

The updated survey from the port A Deck promenade to the poop deck takes 410 graph edges via the stewards’ stair. The 417-edge route through the aft Grand Staircase remains available. These counts describe the walking graph, not metres or historical passenger permissions. Run `node viewer/check-101.mjs` to check the two stair choices independently.

**Update from [study 394](sprint394.md)**  The aft entrance now opens directly onto the Grand landing. The latest survey takes the 417-edge Grand Staircase route first. The longer stewards’ route remains available. The diagram above records the earlier side entrance for comparison.
