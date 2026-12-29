# Study 567 · How high was the firemen’s passage?

[Study 596](sprint596.md) adds the side bays above the landing and checks both deck widths against Plate V. It preserves the spiral foot and its unresolved position.

[Stand in the passage](https://rmstitanic.app/explore/?start=PIPE). Turn forward to see the foot of the two spirals. The [new inner bottom under No. 1](sprint563.md) leaves 1.389 m below this landing slab. Did the crew really walk so high above the tank top?

**A raised floor is plausible, but the model probably puts it too high.** The passage stays at its existing height for now. Lowering the stairs alone would push both sides through the hull. The gap beneath them remains closed and provides no evidence of another accessible level.

![Heights above the tank top in the current passage and a lower trial, with the shell interference drawn at the forward edge of the spiral landing](plan-567.svg)

## Three surfaces

The [inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) and [Hendrickson 4859–66](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php) support the crew route. [Wilding, Betts on Exhibit 4-a](https://titanicinquiry.org/lol/depositions/wilding04.php) gives the tunnel top as “about 10 feet, 6 inches from the tank top”. This measures the overall height from the structural datum. The current model adds the full 3.2004 m to the raised walking surface instead.

[Court 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), crop 1640×360 at 9475,3680. The passage lettering falls between two solid lines. A blank interval separates the lower line from the upper ends of the short vertical strokes in the double bottom. The study interprets this lower line as a raised walking plate, continuing towards the stokehold. Its construction remains uncertain. [B to D](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives two 51 ft intervals at columns 1482,852,228 or 24.79 mm/pixel overall.

|Near|Column|Roof / floor / tank rows|Rise at equal axes|Rise scaling total to Wilding|Clear height by same scaling|
|---|---:|---|---:|---:|---:|
|B|1388|99.5 / 204.5 / 233.5|0.719|0.693|2.508|
|C|829|97.5 / 197.5 / 226.5|0.719|0.720|2.481|
|D|247|94 / 189.5 / 219.5|0.744|0.765|2.435|

Allow ±3 pixels each pick, roughly ±0.15 m on a difference. The differences are too small to establish a slope. [Shipbuilder](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) gives a normal 5 ft 3 in double bottom, not local offsets. On the nominal tank top from study 563 at −22.824 m, a 28 in sensitivity trial gives floor −22.1128, roof −19.6236 and 0.626 m beneath an assumed 85 mm landing. Current values are −21.35, −18.1496 and 1.389 m. The roof calculation compares ceiling lines and excludes the 70 mm cover. Wilding’s approximate height cannot resolve that thickness. [Barrett 1883–87](https://www.titanicinquiry.org/BOTInq/BOTInq03Barrett01.php) concerns the stokehold. His rough estimate cannot set the tunnel floor.

## Why lowering fails

[Wilding 20014–23](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding02.php) remeasures about 3 ft 3 in (0.9906 m) horizontally from the lower stair casing corner to the shell. Retain the earlier [3 ft 6 in](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepFlooding.php) as a sensitivity. Confirm corner identity on the original blueprint before applying the offset.

[Shipbuilder Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up), joint Olympic/Titanic, 10940 × 5600 scan, crop 1640×480 at 7820,4630. B/C/D columns 1393/799/205 give 26.17 mm/pixel. Apparent passage widths near these stations are 2.77/2.73/2.66 m against 1.52 m in the model. Outer casing and clear width may differ. Paired stair symbols occupy about 1.62 × 5.30 m, centre column 1362 about 0.81 m aft of B. That yields s −8.10 vs current −10.02. The [study 528](sprint528.md) alternative origin gives about −9.56. Resolve the registration before moving either stair across B.

In the exported ship, the landing extends from station −11.73 to −9.17 m. Sampling every 10 mm on both sides gives a minimum wall clearance of 67 mm and a slab clearance of 21 mm. The projection uses the full width of the landing across its length. Lowering by 763 mm puts all 514 wall probes outside the hull, worst intrusion 574 mm and slab 618 mm. Even at B the trial permits only 0.926 m half-width with Wilding’s clearance, against current 2.185 m. Translating to the plate centre alone cannot fix this. A stepped or narrowing base is worth testing only with a section.

[Check 567](../viewer/check-567.mjs) measures the new tank top, the stair landing, the width and ceiling of the passage, and the surrounding shell. It also tests floor rises of 2 ft and 2 ft 6 in. In both trials the casing still cuts the hull at every sample. These measurements narrow the options for a repair. They do not establish the original shape.

## What would settle the fit?

1. Obtain the stair-foot detail or Wilding blueprint and frame offsets. Register B, G landing, No. 1 and No. 2, tank sheer and lower corner together. Hold hull shape fixed until independently verified.
2. Separate roof and floor controls in the [crew geometry](../exterior/crew37.py). Refit both spirals and all passage pipework. Trial line crowns exceed the proposed roof by 94–465 mm. Allow 1.511 m above it for the existing lifting door sweep or establish another mechanism.
3. Reconcile the 763 mm step at the engineering interface with stokehold plates and machinery. Preserve watertight boundaries, both gates and the [reserve coal](sprint521.md) and [No. 2 Orlop](sprint564.md) openings. Check X148, X240/241 and X253/254 both ways, viewer interpolation and headroom. Repeat checks 37, 204, 318, 521, 563, 564 and 567 after export.
