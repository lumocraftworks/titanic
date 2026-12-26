# Which mirrors can you actually see?

[Stand inside B-37](https://rmstitanic.app/explore/?start=B37), then turn from the wardrobe toward the dressing table. In [B-36](https://rmstitanic.app/explore/?start=B36) the furniture faces the other way. Look straight into the [B-37 dressing glass](https://rmstitanic.app/explore/?start=BGLASS422S) or the [B-36 dressing glass](https://rmstitanic.app/explore/?start=BGLASS422P) to isolate each one. Both cabins share walls with other furnished rooms. A mirror behind one of those walls could take the reflection intended for the room you were standing in.

![Sightlines from B-37 showing the forward doorway and the three mirrors inside the bedroom](plan-422.svg)

## What changed

The [previous selection rule](https://github.com/lumocraftworks/titanic/blob/fa7d61eea6535a4f297bc7f9c8b81ffc7f140d10/viewer/mirror220.js) ranked nearby mirrors by size, angle and distance. A sphere around a tall mirror could overlap the screen even when the entire glass was outside it.

The viewer now clips the outline of each mirror to the camera view and compares how much screen it covers. The [barber pair](sprint398.md) contributes only the two panes. Clipped corners are approximated with their rectangular envelope.

For the B Deck cabin washstands, single dressers and mirrored wardrobes the viewer also checks the full-height partition spans used to build the rooms. If one wall or solid cabin door blocks both ends of a plate, the viewer skips that reflection. An opening can still admit a view. As a door swings, this check follows the moving panel. It does not treat every item of furniture as an opaque wall.

## Repeating the turn

We tested the same two cabin starts at 1.15 and 1.65 m with a 61° vertical field of view. The camera turned in 10° steps through a full circle at both 820 × 550 and 390 × 760. To stress the selection rule, every mirror owner was available and the cabin doors were closed. A selection is one active reflection at one heading. A blank heading counts as zero.

| Cabin | Screen | Earlier selections outside the room | Current selections outside the room |
| --- | --- | --- | --- |
| B-36 | Wide | 56 of 103 | 0 of 47 |
| B-36 | Narrow | 28 of 52 | 0 of 17 |
| B-37 | Wide | 38 of 91 | 0 of 47 |
| B-37 | Narrow | 20 of 44 | 0 of 17 |

Run `node viewer/check-422.mjs` to repeat the current sweep, including a separate door-opening test. The viewer still allows two simultaneous reflections at normal resolution and one in reduced-resolution mode. The viewer can enter that mode on a wide screen when rendering slows down. When three mirrors are visible together, some glass will still show its backing. The test establishes which room received the available reflections. It cannot prove the historical placement of the [mirrored cupboards](sprint408.md).
