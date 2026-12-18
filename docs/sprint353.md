# Study 353 · Forward D crossway and D-40

**CROSS353S4** faces across the ship. Walk to port past both alley mouths to the port light. **CROSS353P4** faces that light from inside. Turn aft along the port alley. The first door on the inboard side leads to **D40**. Across on starboard, **D41** and **RACKETS** have separate entrances.

![Fitted D Deck crossway showing the two working cabin doors, the stair notch and fourteen unresolved openings](plan-353.svg)

## What joins the passages

Use the [White Star Line print, Vincent M. Love Collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) at [image 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg), bow right. Inspect columns 2940–3500, rows 1220–2800 at 6000 × 4000. The passage between D-1 to D-8 and the next bank runs across the ship. Following only the outboard branches misses the segment past D-38 and D-39. The upper racquets stair lies farther aft, beside D-41 on the [comparative D sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) as well as on the White Star print. The [collection scope](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) limits what can be inferred from that second sheet.

[Study 291](sprint291.md) gives the two independent registrations. From the [control table](spaces/d291.csv), columns 3334 and 3285 give 19.509–20.325 m on port and 19.649–20.459 m on starboard. The fit keeps the existing forward stops at 19.440 m and uses the [D-41 forward wall](sprint346.md) at 20.365 m. This allows one fair transverse line plus 40 mm each side for lining, giving **0.845 m clear**. The forward wall is 209 mm farther forward than the starboard estimate. The camera and opening markers use the [existing light centres](spaces/d291-lights.csv) at 19.850 m port and 19.900 m starboard. The two short reveals connect the lining at ±12.350 m to the retained glass. The different offsets of the ports are deliberate.

For D-40, s = 75.00149 − 0.01664439 u and x = (v − 2015) / 60.40. The room reads as 20.325–23.770 m aft of the forecastle break and −5.447 to −3.046 m across. The fitted box follows the common bath and passage linings at 20.365–23.830 m and −5.510 to −3.040 m. The entry at u 3136 gives s 22.805 m. An initial 22.760 m fit left less margin than required for the sweep beside the berth. Returning to the printed estimate keeps the whole bed. The 700 mm leaf, hinge, pillow end, details and mirror remain inferred. Berth 1 is on the alley side, the stippled settee and W.B. are inboard, D.T. is forward and W aft. The key allows berth 2. Its installation is unconfirmed.

## Access and reservations

* The previous X1086 point at 18.33 m, x −5.51 m falls **inside** the D-1 to D-8 bank. It survives as a review marker in D065. It gives no basis for a walk between D009 and D065 or for a fan room there. The earlier fan-room note is superseded for this location.
* X1664 now joins D008 to S4. The other three junctions let both alleys reach the central crossway and P4. The four markers divide one open space. They do not imply additional door leaves.
* D009 holds D-10 and D-12, D010 holds D-9 and D-11. The reserve between D-40 and D-41 contains D-38 and D-39. Fourteen individual entrance markers follow the printed rows. Their x positions use the appropriate side registration. Their stations follow the fitted wall. All fourteen remain **review points with solid backing**. They establish which passage to investigate without providing walkable access. The broad envelopes include wall and lining space. Future partitions still need separate clearance checks.

## Checks

After exporting, refresh the atlas, accuracy, door and opening registers, walking survey, route graph and accessibility tables. Run `node viewer/check-353.mjs`. The check covers D-40’s moving leaf, five fittings, 48 directed manual and guided walks, four open junctions and fourteen solid review markers. On the scratch build 871 floor and overhead probes had a minimum 2.659 m headroom, 72 seated and standing rays crossed the glass both ways and 66 underside probes left at least 120 mm to the loft. The graph check follows the junctions to both cabins, the upper racquets stair and the Grand approach. Those clearances describe this model only.
