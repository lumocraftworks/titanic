# Study 292 · The lower flights of the forward Grand

The three lifts and the turn of the stair line up across A–E on White Star’s plan. **The five flights differ.** At D the central flight projects farther into reception. At E the treads are straight and a divider runs to port of the lift centre beside E-26 and E-27. The explorer still uses a shared centred flare. Keep the gate and shaft controls from [274](sprint274.md) while testing the lower stairs separately.

![Relative gate, turn, post and central foot positions across five decks](plan-292.svg)

## How to repeat the reading

Open the [Steamship Historical Society’s Love Collection, L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), White Star Line, circa 1912. Use the first, second and third photographs in order. The bow points right. This passenger plan is useful for relative positions. It does not supply builder’s dimensions. The photographs show the same print and count as one source.

The [control table](spaces/grand292.csv) records original image pixels. Start at the top left. In the 5085 × 3934 overview take 510 × 260 at x 2940 and the listed y. Read horizontal columns within each crop at the gate line, rear of the shafts, forward end of the central treads, outermost central foot and side post axis. Subtract columns within a deck so a rotated page does not shift a whole row. In each detail photograph crop 840 × 475 at the given origin, then read the gate, rear, turn and foot again. Divide gate-to-foot length by the transverse span of the elevator bank. The last three columns are the top and bottom bank edges and the central line at the foot. On E that line is the divider between two lanes.

| Deck | Gate to turn, overview px | Gate to central foot, px | Projection beyond posts, px | Detail length / bank width |
| --- | ---: | ---: | ---: | ---: |
| A | 76 | 132 | 13 | 1.164 |
| B | 77 | 132 | 15 | 1.139 |
| C | 79 | 135 | 13 | 1.154 |
| D | 78 | 154 | 22 | 1.295 |
| E | 79 | 134 | 0 | 1.154 |

D exceeds C by 19 px. Allowing three pixels in either direction at each of the four endpoints still leaves seven pixels. The larger image gives a smaller but consistent effect. The model rise to C is 3.20 m against 2.74 m on the flights from C to B and B to A. A taller deck gives a reason to test a longer run. It cannot determine the precise going.

## Trials to keep separate

* **D.** As a sensitivity test, take the mean 133 px A–C span to represent the present 7.78 m from gate to bowed centre. This would add 1.23 m at D. It is a scale transfer from the model. [Study 270](sprint270.md) reads a stair foot at 60.62 m on the comparative plan. Separate the newels, bottom riser and apron before adopting an absolute change. The current 60.90 m post line and 61.18 m centre already differ. A longer flight changes the opening above, the central divider, the balustrade and the approach beside the [piano](sprint275.md).
* **E.** The divider falls 41 pixels to port of the lift centre in a 246-pixel bank. Moving the whole flight to that line would displace the ascent. The upward arrow forks inside the lane on its starboard side. Its centre falls just one pixel from the lift centre. See the [paired plan check](sprint294.md) before changing the lower flight or the passage beside E-26 and E-27.
* **Boat Deck.** This sheet stops at A. Retain the independent roof and upper opening probes from [275](sprint275.md).

Run `node viewer/check-292.mjs` with a fresh export. It verifies the five gate and flight records, compares the two readings and checks which discrepancies are still present in the model. Replace the corresponding model assertions when a revised flight passes the supporting floor and headroom tests. No historical drawing is redistributed.
