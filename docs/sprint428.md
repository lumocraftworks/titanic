# 428 · Daylight for the inner cabins on E Deck

Start at the [first branch](https://rmstitanic.app/explore/?start=EBRANCH413), walk aft along the starboard alley to the [second branch](https://rmstitanic.app/explore/?start=EBRANCH428), then enter E-5. [Look along the narrow end of E-5](https://rmstitanic.app/explore/?start=ELIGHT428). The passage turns behind E-6 to reach a side light. E-3 and E-7 also have their own paths to the hull.

![Eight numbered cabins with fifteen lower bedsteads, seven folded upper positions and green paths through the two branches](plan-428.svg)

## Why both branches moved together

The [twenty-light comparison](sprint424.md) matched four close pairs on the [White Star Line plan, Love collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/). In [photograph 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg), crop 820 × 290 from (2875, 3215) at 6000 × 4000 resolution. Bow is right. Trace the narrow ends of E-3, E-5 and E-7 towards the paired marks on the lower edge. The [1911 description following figures 109–111](https://www.encyclopedia-titanica.org/passenger-accommodation.html) explains how the inner tier received daylight through this tandem arrangement.

The first branch now centres on the 19.90 m side light, 1.72 m aft of the [earlier fit](sprint420.md). The second centres on the light at 28.10 m. These stations come from the [model’s profile registration](skin.md) against [Bob Read’s comparative elevations](https://titanic-cad-plans.website/titanic-plans/). At the revised scale the entrance strokes suggest a pitch of 779–803 mm. Each branch uses 800 mm between wall centres and 726 mm between faces. The outer lining steps out at 20.30 and 24.00 m.

The move replaces four direct entrances from the alley. The old forward wall of R36-128 and its provisional bunk and washstand would have intercepted the translated beds. Their removal lets the paired rooms share a division at 24.00 m. At the following pair the division falls at 32.225 m. The existing door of R36-132 stays at 35.0275 m even though the room begins farther forward.

## Follow the numbers

A 1 and 2 in the same footprint indicate an upper position over a lower bed. In rooms marked 1, 2 and 3 the White Star caption specifies two bedsteads and a Pullman upper. E-2 shows only 1 and 3. The model has **15 full-length lower frames and seven folded upper positions**. These are printed provisions. The actual voyage allocation remains unresolved.

| Cabin | Lower numbers | Upper | Where the route ends |
| --- | --- | --- | --- |
| [E-1](https://rmstitanic.app/explore/?start=EBED416A) | 1 | 2, folding mechanism inferred | Alongside the inboard bed |
| [E-2](https://rmstitanic.app/explore/?start=EBED416B) | 1, 3 | — | At the 18.05 m light |
| [E-3](https://rmstitanic.app/explore/?start=EBED416C) | 1, 3 | 2 | Behind E-4 to 23.55 m |
| [E-4](https://rmstitanic.app/explore/?start=EBED416D) | 1, 3 | 2 | At 21.70 m |
| [E-5](https://rmstitanic.app/explore/?start=EBED428E) | 1, 3 | 2 | Behind E-6 to 24.45 m |
| [E-6](https://rmstitanic.app/explore/?start=EBED428F) | 1, 3 | 2 | At 26.30 m |
| [E-7](https://rmstitanic.app/explore/?start=EBED428G) | 1, 3 | 2 | Behind E-8 to 31.75 m |
| [E-8](https://rmstitanic.app/explore/?start=EBED428H) | 1, 3 | 2 | At 29.95 m |

Each inner passage turns around a divider that runs straight for 2.08 m and then shifts outboard by 380 mm over 900 mm. The final transverse stretches measure 646, 646 and 671 mm between wall faces. The diagonal angles, clearances, 650 or 690 mm door leaves, hinge sides, bed ends and [1,974 × 741 mm frames](sprint416.md) are model choices. The 16.25 m light remains in the forward enclosure. Its original assignment and the precise forward limit of the first pair remain open.

The possible E-3/E-5 connecting door remains unresolved. The break on White Star’s drawing lacks a matching door stroke on the [comparative E plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf). The division stays closed. Use the two branches to walk between these cabins. Further work must locate the washstands, presses and dressing tables before claiming a complete fit. The [inquiry’s passenger totals](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) do not resolve individual allocations.

## Reproduction

From the repository root after export, run `node viewer/check-428.mjs`. Add `--write` to redraw this plan. Four approaches, including the descent from D, run both ways through all eight cabins at 1×, 3× and 6× with the selected door or all eight open. The export passed 384 walks, 16 approaches, 454 wall checks and 183 floor and overhead samples along the narrow ends.

Run `node viewer/check-416.mjs` for the bed envelopes, upper positions, pillows, fixed jambs and 1,448 half-degree swing samples against the exported frames. The closest fixed jamb clearance was 15 mm. All moving samples exceeded 5 mm with the uppers folded. The nearest open hardware cleared a centred 420 mm visitor by 11 mm. These clearances apply only to this model with the uppers folded.

Checks 413 and 420 still exercise the first branch, with 420 testing the centred passage beside the closed hardware. The diagrams in those studies and 416 use the [archived inputs](../viewer/branch420-baseline.json) so the earlier measurements remain reproducible. Check 424 compares that baseline with the new branch positions and the twenty profile marks.
