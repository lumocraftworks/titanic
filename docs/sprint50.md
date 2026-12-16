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
