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
