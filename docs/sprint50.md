# Sprint 50 · Paired doors and engineering

## Double-door audit

[The B016 observation](sprint49.md#b016-boarding-lobby-correction) established that a working pivot can still have a handle at the hinge. Screened the 1,233 moving panels for parallel neighbours within 160 mm in depth, level difference below 160 mm, and edge separation within 350 mm. The additional RoomLeaf candidates were separate sanitary and wardrobe doors. The [panel register](spaces/doors32.csv) records each moving assembly.

| Group | Pairs | Result |
| --- | ---: | --- |
| Forward Grand Staircase, Boat Deck | 2 | Formerly offset by 70 mm with opposite face normals. One face orientation, outside hinges and one head datum per pair. The 1.68 m opening includes two 59.5 mm stops, so 777 mm leaves leave 4 mm at centre. |
| B016 boarding entrances | 2 | Retained both [corrected pairs](sprint49.md#b016-boarding-lobby-correction). |
| C Deck aft recesses | 2 | Common head, two 806 mm leaves, 4 mm centre joint. Preserve the [open recesses](sprint48.md). |
| Chart locker | 1 | Mirrored the hardware, retained independent operation and the structural shelf divider. |
| C Deck wardrobes | 152 | Both handles already face the meeting edges. |

The A Deck smoking-room leaves parked against the returns had one knob at the wrong end in each pair. Both knobs now face into each opening at the aft ends. The [court](sprint16.md) and [Café Parisien](sprint22.md) parked panels already mirror their pulls. Parked decorative panels remain static and are outside the moving-panel count. The register does not establish that every historic doorway has been modeled.

Widths, operating clearances and ironmongery are model fits. Compare the [entrance review](sprint35.md), [A Deck study](sprint20.md) and [chart-room study](sprint32.md). Run `node viewer/check-29.mjs` for all 159 moving pairs, including actual exported grip and hinge vertices, and checks 30, 34 and 35 for motion and passage. The [glazing audit](spaces/windows28.csv) now counts both lobby faces, includes previously unregistered B lights and excludes basin mirrors.

## E Deck machinery boundaries

Compare the [E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf), 6,500 pixels wide, bow right, port above. Crop from (1790,68), 1300 × 670. K and L fall near crop columns 825 and 313. Fit them to stations 120.0172 and 141.0484 m from the [inquiry compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php), about 24.34 px/m. Preserve the working alley bends and the [F stair approaches](sprint37.md). The comparison sheet cannot establish Titanic’s final partition positions.

- **EPANTRY** opens from the starboard alley forward of K. The plan shows a pantry and adjacent rooms. Their combined working footprint is inferred.
- **ENGINELOOK** is the small guarded port landing just forward of L. The symbol near the casing boundary suggests access. The platform, rail, height, sightline and inward extent are inferred. There is no confirmed onward stair. E061 and E062 still need section evidence. They remain in the [gap list](spaces/gaps36.csv).
- **COOKS** and **CREWWASH** open from Scotland Road. **ETWIN** and **ETWINAFT** represent the four-place rooms on the opposite side. The modeled room count, berth frames and grouped sanitary fixtures are approximate.
- **ESTORE** serves the store beside the after end of the turbine casing. The old E065/E066 split marks a passage bend. It is continuous inside this store. The 410 mm aft adjustment to the proposed doorway keeps the route clear of the shelf.

Seven 885 mm leaves and their rooms are recorded as R36-298–304. Checks 36 and 50 cover door targeting, walk speeds, connection to Scotland Road and the rail boundary. The survey found routes inside five more broad reservations, reducing the E–G ledger from 41 to 36. Only a part of each envelope has been verified. Former automatic edges without an established passage through the casing or adjacent walls are marked for review. The inspection landing does not establish a passenger route.
