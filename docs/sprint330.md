# Study 330 · Two small lockers at the B Deck service stair

Stand on the crossing facing the bow at the [port](https://rmstitanic.app/explore/?start=PORT330) or [starboard](https://rmstitanic.app/explore/?start=STBD330) end. The two narrow shelf bays face aft. Across the passage the three [larger lockers](sprint328.md) face forward. The five compartments have separate backs. There is no onward route through them.

## Tracing the two faces

1. On [National Archives 5722336](https://catalog.archives.gov/id/5722336), [14b, second sheet](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), crop 460 × 370 pixels at (5604, 7899). The bow is right and port above. The two end boxes with **L** run from column 185 to 268. The [comparative plan key](https://www.encyclopedia-titanica.org/deck-plan-key.html) supports locker. The curved swing by the word *up* belongs inside the stair landing, below the port box. Keep it distinct from the locker opening.
2. On the [White Star plan, Love Collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), full photograph at 5085 × 3934, take a 120 × 158 crop at (2060, 1360). The aft boundary near column 74 is interrupted at both ends. The two short openings face the same transverse passage as the three on the opposite wall. The uninterrupted outboard lines face the long cabin alleys.
3. Check the starboard end on the sharper 6000 × 4000 B and C detail. Crop 203 × 127 at (1657, 230). The gap near column 75 lies between the short side walls. Reading the small gap against the casing breadth gives roughly half a metre, with uncertain ink edges. No swing or sliding direction is established.

## Fit inside B028

The two B028 fixtures have their own records in `nav.side330`. Both use stations 115.2372–116.3316 m and absolute offsets 2.4454–3.3000 m. Mouth centres are ±2.8727 m. The existing 1.14 m crossing and the stair rail stay clear. The 0.50 m mouths show the interiors for inspection. No full-height walkable threshold is assumed. The 0.16 m base, 2.04 m head, shelf elevations, retaining lips and absence of visible shutters are provisional.

The [longitudinal section on 14b](https://catalog.archives.gov/id/5722336) shows deck levels between the casings without locker elevations. These inboard shelves provide no height control for lockers beneath C Deck sidelights. The [Halifax medical examiner’s record 157](https://archives.novascotia.ca/titanic/fatalities/archives/?ID=157) identifies a key for a numbered C Deck linen locker. It gives no location or size. A [discussion of Olympic photograph H1598](https://www.encyclopedia-titanica.org/community/threads/agree-or-disagree.14252/) mentions two other photographs of low lockers beneath portholes. Those two views remain unidentified. Below-sill storage is plausible where a side light is independently located. Its height still needs an elevation or a measured photograph.

Run `node viewer/check-330.mjs --mesh` on the rebuilt ship to check the two search positions, connections from both cabin alleys at three speeds, retained blocked footprints, visible backs, jambs and shelf lips. The approaches join the main mesh survey.
