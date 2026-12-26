# 490 · The D-42 door grip and the wardrobe

[Stand outside D-42 on the port alley](https://rmstitanic.app/explore/?start=DGRIP490). Open the door and look past its free end toward the after wardrobe. At full opening the earlier grip just touched the cupboard. The revised grip leaves **12 mm** between the two.

![D-42 in plan with the full door arc and an enlarged section through the lever at the after wardrobe](plan-490.svg)

## Reading the room

Use the [White Star plan in the Vincent M. Love Collection](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), [image 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg), bow right and port above. In the 6000 × 4000 image, D-42 occupies approximately columns 2704–2894 and rows 1686–1831. The [study 291 transcription](spaces/d291.csv) places its alley door at column 2750. The port calibration gives 75.00149 − 0.01664439 × 2750 = 29.229 m aft of the forecastle break. [Study 326](sprint326.md) fitted the door centre at 29.285 m to clear the berth. We kept that 56 mm adjustment, the 700 mm leaf, the hinge on the after jamb and the wardrobe at the after end.

The plan supports the positions of the doorway and wardrobe. It cannot determine the exact handle type, projection, hinge hand or cupboard depth. This is a fit correction to the existing two-sided hardware. The single-occupancy configuration and optional upper berth remain as in study 326.

## Why the earlier check missed the contact

Study 326 tested furniture vertices against an allowance around the door sweep. The lever extends beyond the leaf faces. At 90° its outermost surface reached station 29.635 + 0.082 + 0.015 = 29.732 m. The facing surface of the wardrobe case is at 29.825 − 0.186 / 2 = 29.732 m. The two meshes met.

A trial moving the entire wardrobe aft 15 mm left about 10 mm at the back wall. Keeping the wardrobe in place and bringing the lever centre 12 mm closer to the door retained the space behind the case. The spindle now starts 19 mm from the centre plane, seated 1.5 mm inside the 41 mm door core. Each grip retains its 93 mm length and 15 mm radius. At the new 70 mm centre offset it leaves 34.5 mm from the core face to the inside of the grip.

The same model hardware serves D-40 through D-50, including [D-41](sprint346.md) and [D-40](sprint353.md). Its use across the eleven entrances is provisional. The change also increases the D-43 clearance from 10 mm to 22 mm. Hinge travel, room boundaries, furniture and door locations are unchanged.

## Repeat the inspection

Run `node viewer/check-490.mjs` after export. It checks both grips on all eleven leaves, replays the old spindle and lever offsets in memory for D-42 and D-43, and walks through D-42 both ways at three speeds. The broader check uses the moving triangles at half-degree intervals against selected exported furniture, following [study 486](sprint486.md).

| Door group | Leaves | No audited fitting in reach | Poses tested |
| --- | ---: | ---: | ---: |
| Numbered D Deck cabins | 49 | 0 | 8,869 |
| Numbered E Deck cabins | 20 | 0 | 3,620 |
| B Deck forward, middle and parlour groups | 186 | 18 | 30,408 |
| Boat Deck officers’ quarters | 24 | 0 | 4,344 |

All sampled poses leave at least 10 mm to the audited fittings. A door without nearby geometry may belong to an incompletely furnished space. The test keeps other moving assemblies closed. It does not establish clearances between two simultaneously moving doors or against every fixed wall.

Repeat checks 326, 346, 353 and 361 for the D Deck rooms and returns. Checks 444 and 446 exercise the corresponding E Deck approaches.
