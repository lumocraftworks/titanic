# Sprint 25 · Dining, reception and circulation

## Accounting for the seats

![First-class saloon comparative fit](plan-25.svg)

The old fit used 83 tables and 472 seats. I counted symbols on [The Shipbuilder, midsummer 1911, figure 76](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/73-PlanOfFirstClassDiningSaloon.jpg) independently of the capacity statement. The image labels the deck C. Its arrangement and lettering predate the voyage. It is a comparative source. Use the [1912 inquiry](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) for the D Deck identification, 112 ft span and relationship to the two funnels.

| Band | Tables per side | Seats per side |
| --- | ---: | ---: |
| Side wall | 6 | 12 |
| Outer | 15 | 72 |
| Bay | 6 | 46 |
| Both faces of the bay screens | 8 | 16 |
| Aisle | 13 | 80 |
| Inboard | 6 | 25 |
| Total on each side | 54 | 251 |

The centreline has five more tables with 4, 4, 12, 4 and 6 chairs. This gives 113 tables and 532 seats, matching the [1911 account near figures 75–76](https://www.encyclopedia-titanica.org/passenger-accommodation.html). The two sides use a common pattern. Small rectangles without flanking chair symbols are excluded. The count remains a reading of the plate. The original omission included 28 two-person tables and two four-person groups. Recounting the other groups removed four places overall.

The [table register](spaces/seating25.csv) uses project IDs. Column u is the approximate horizontal pixel in the 1,000 px GGA image. Register 34–674 from aft to forward against 107.436–73.2984 m. The main dividers fall at 255 and 455. Adjustments for chair clearances, the inboard band, the chair angles, heights, top dimensions, rectangular versus curved profiles and the symmetry assumption are in [dining25.py](../exterior/dining25.py). The No. 3 casing face near column 196 maps to 98.80 m. The model uses 98.75 m, ±3.05 m to match the other casing. The continuation to station 115 is inferred. The old crossing at 105 m intersected this enclosure. Use the side aisles to reach the pantry and cross at 97.97 m.

**April 1912 remains open.** [Chirnside’s Olympic notes](https://markchirnside.co.uk/wp-content/uploads/2022/12/Thomas-Andrews-Notes-1911.pdf) document changes on the sister. [Titanic Connections](https://www.titanicconnections.com/the-wreck-of-the-titanic-a-tour-of-the-first-class-dining-saloon/) gives 115 tables and 554 seats. Its [window article](https://www.encyclopedia-titanica.org/window-from-the-first-class-dining-room.html) has the same attribution. The gap is now two tables and 22 seats. A total cannot specify which groups changed. Seek a dated 401 furnishing plan or seating register before moving the bay screens to satisfy that number.

Run `python3 plan/seating.py` to regenerate the register and drawing. After the Blender export, `node viewer/check-25.mjs` checks every dining chair in the actual GLB for floor height, placement, orientation, collision and seat-pan overlap. The two pantry approaches and blocked centreline are tested independently.

## D Deck inspection

[Steinway](https://www.steinway.com/news/articles/rms-titanic-five-steinway-pianos-for-the-ages) identifies the reception grand as a Model B, 6 ft 10½ in (2.0955 m). [Maxner’s study](https://titanicpiano.blog/2012/03/23/titanics-first-class-pianos/) puts it forward to starboard near the stair foot and illustrates Olympic. Both accounts draw on Maxner. The exact angle, keybed, spiral legs, pedals and stool are reconstructed. Adjust x, station and case length under `passenger.grandPiano`. The separate dining upright still needs a position.

[Figure 77](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/74-FirstClassReceptionRoom-500.jpg) informs the low settees, pilasters and ceiling returns. [Figure 75](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/72-BayWindowInFirstClassDiningSaloon-500.jpg) informs the diamond leading and fan motif. These are illustrations. The sideboards use that motif as an analogy. Their position against the casings, number of settees, hardware, hinge sides, gangway fastenings and open leaf angles are provisional. The windows share stations with the exterior port register. The decorative screens remain opaque. Gangway doors at the hull stay closed. Both interior approaches lead to the reception room.

[Figure 74](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/71-FirstClassPassengerElevators-500.jpg) guides the three arched lift surrounds with fluted jambs, triangular outer pediments and a segmental centre. Ornament and repetition across the five stops are interpretive.

## Landings, lift gates and service routes

The [inquiry, Boat and A Decks](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) locates the three first-class elevators forward of the stair E–A, the second-class installation Boat–F, and the stewards’ stair between machinery and funnel casings through to E. The A bypass is explicit for the second-class stair. The elevator’s intermediate stop pattern remains a reconstruction.

- [Waygood description, Lift Service](https://www.encyclopedia-titanica.org/passenger-accommodation.html) gives about 5 ft 4 in × 6 ft × 7 ft. The previous forward block was only 1.26 m deep. Keep the front at station 49.14 and move the stair, well, upper dome and turns aft 0.68 m as a unit. The **provisional** 1.94 m reservation now admits 1.626 × 1.829 m cage footprints on 1.84 m centres. This is a minimum envelope check. Machinery, counterweights, framing and running clearances need a shaft section. All gates are fixed. The second-class access markers have moved from the presumed shaft interior at 160.4 to the modeled gates at 161.5.
- The forward turn is now at 52.055 m. Keep the 3.14 m centre run and 1.95 m landing, with 2.46 m across the narrow end between caps. See [the width caveat](sprint14.md). The C–B after turn stays at 130.825 m. The [C](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) and [B](https://titanicverein.ch/wp-content/uploads/2012/12/planbdeck.pdf) outlines support the approach from the alleys and restaurant reception. Neither justifies making the two staircases identical. Walk from E up to D and from reception via C to the B restaurant with either return. At the old fixed turn coordinate the mesh check struck the relocated panel. Both continuous routes now compute the turn from the landing.
- X088–091 and X048 carry the stewards’ route E–D–C–B–A–Boat at station 115.8344. Its 0.9144 m width and offsets are model values. X499 is the separate [restaurant spiral](sprint24.md#restaurant-spiral). The [D drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) and adjacent decks still leave a C gate and any extension above B unconfirmed. Keep only D–B open.
- The [1911 kitchen description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) mentions a cold-storage hoist. D029/D033 end at 138.23 m and Orlop024 starts at 158.422 m. A straight shaft between those reservations misses by at least 20.192 m. Even including the pantry through 154.69 leaves 3.732 m. Inspect the intervening provision passages and the location of the lower stores before opening a hole. X200 is a lower-level access proposal. The hoist remains an unlocated equipment connection.
