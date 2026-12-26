# Study 176 · G Deck cabins beside No. 2 hatch

> [Studies 480](sprint480.md) and [482](sprint482.md) replace the earlier six-room trial beside No. 2. This page records the previous arrangement.

[Paul Lee’s comparison](https://paullee.com/titanic/g_deck_comp.jpg), published with [this discussion](https://paullee.com/titanic/switch.php), puts Olympic’s open berths beside an arrangement labelled Titanic with individual partitions, doors and two-tier berth marks. This is a small composite. Its Titanic panel gives a more useful layout comparison here than the [earlier comparative G plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf). It does not certify the final hull offsets or cabin numbering. The [Encyclopedia Titanica plan key](https://www.encyclopedia-titanica.org/deck-plan-key.html) identifies G Deck third-class bunks as two-tiered and places single men forward.

## Register the hatch

Use the right half of the 750 × 370 comparison, bow right and port above. The reading crop begins at column 571, row 65 and measures 104 × 274 pixels. The figures below refer to the **original** pixel coordinates. Do not transfer the red outline of the changed area as a measured wall.

The centre of No. 2 hatch is near column 614.5, row 205. Compare the model hatch station 2.69 m and 16½ × 20 ft opening in [hatches.py](../exterior/hatches.py). Columns 582–647 span approximately 5.03 m and rows 165–244 approximately 6.10 m. Both give about 13 pixels per metre. With u increasing to the right, use station 2.69 + (614.5 − u) × 5.0292 / 65. A two-pixel reading error alone is about 0.15 m. The larger G005 reservation is unsuitable as a scale bar.

## What can be identified

Read two outer rooms, an inboard room along the forward part of the hatch and a narrow return aft on each side. Their door marks face a branching passage. The following are **candidate readings** of blurred numbers for rechecking against a better print. None has been applied to a live room or passenger assignment.

| Figure area | Port reading | Starboard reading | Approximate station span |
| --- | --- | --- | --- |
| Outboard, forward | 248? | 243? | 0.2–2.7 m |
| Outboard, aft | 250? | 247? | 2.7–5.2 m |
| Inboard, forward | 246? | 245? | 0.2–3.8 m |
| Narrow aft return | 252? | 249? | 3.8–5.2 m |

The inboard transverse edge near column 600 and the outer break near 614 do not coincide. An apparent fore-and-aft passage lies near rows 130–141 to port and 267–278 to starboard, roughly 4.8–5.8 m from centre. A transverse branch near columns 604–614 appears to run out between the outer rooms. The [study 119](sprint119.md) model instead has three consecutive bays per side, a 4.95 m passage wall and a 7.68 m outer lining. A numerical match to six individual rooms is therefore unsupported. The transverse extent of the printed outer rooms also exceeds the modeled lining. Keep the current walkable paths while recovering the hull section and identifying the missing branch.

Before splitting the bays, trace the eight room outlines and all hinge marks on a legible Titanic plan. Register the hatch and baggage partition independently. Then test a passage beside the hatch with the new outboard return and check both stair approaches. Do not duplicate the existing six entrances or infer a passage through baggage.

## Partial fit

Retain R36-177–179 to starboard and R36-215–217 to port. Across each side use one stack in the first bay, two in the middle and one in the last. Their centres are near 1.27, 2.07, 3.71 and 4.51 m. This puts two two-tier frames within each **longitudinal** outer-room span. Four places per span are a conservative trial based on the visible paired marks. The print suggests additional berths in some groups. Do not attempt the full capacity or infer new rooms from that arithmetic.

The former longitudinal stack in the middle bay crossed the approximate station 2.69 m division. The trial turns the frames athwartships with pillows outboard and sideboards toward the working entrance. That orientation is a clearance choice. The surviving model walls and inboard aisle still differ from the print. The ambiguous small symbols do not settle basin assignments. No washstand is added.

Inspect **BUNK119**, level g, x 5.32 m, station 2.89 m, yaw π/2, pitch −0.32. Run `node viewer/check-176.mjs` after export. It includes the earlier bank, threshold, pillow and tier checks plus the station comparisons and passage-to-bed walks. Repeat `node viewer/check-59.mjs` for the shared fixture inventory. Passing these checks establishes the trial fit only.

![Forward cabin by No. 2 hatch](views/review177/177-HATCH176.jpg)
