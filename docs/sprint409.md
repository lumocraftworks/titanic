# 409 · The compartment beside the starboard gangway

[Start inside E089](https://rmstitanic.app/explore/?start=EGANGWAY409) facing the ship’s side. Turn right, open X827 and walk aft to the [forward cross passage](sprint405.md). The closed starboard gangway lies to your left. To reach the washrooms, turn right past the two stairs from D, then right again along the inboard aisle at X1748.

![Plan of the separate E Deck compartment and elevation showing the three existing portholes](plan-409.svg)

## What the evidence supports

The [1912 British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places third-class lavatories forward of the crossing. [Edward Wilding, question 20474](https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding04.php) identifies the forward E Deck entrance as a passenger door. He locates a separate baggage entrance on D Deck. Neither identifies the small compartment beside the starboard E Deck stair. Its function and furnishings remain unknown.

Inspect the [comparative E drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) at 26,000 pixels wide. Crop 1,250 × 960 from (20,430, 1,980), bow right. Immediately below the stair symbol is an unlabelled compartment between columns 272 and 538. A triangular mark near (272, 490) suggests a door from the cross passage. The forward partition separates the room from the printed lavatory label. The second entrance mark near (610, 310) lies outside this room.

Use the same crop size from (20,430, 350) for port. Its stepped partition and indistinct lettering leave X826 unresolved. No matching door was cut. The [publisher’s notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) explain why a numbered Titanic drawing would be valuable here.

## Placement and access

Matching the D stair ends at columns 250 and 520 to stations 13.36 and 10.48 m gives 93.75 pixels/m. The two room partitions project to 13.13 and 10.29 m. Taking the page centreline at row 1,638 puts the door near 8.875 m starboard. The model places the room between 10.24 and 12.9114 m, fitting the existing passage wall and stair lining. Its transverse bounds are 7.83 and 11.08 m starboard. The opening is 860 mm wide with an 825 mm leaf hinged on the inboard side. Width and swing are estimates.

The former X827 reservation at 8 m starboard suggested direct access to the lavatories. The fitted entrance is 880 mm farther outboard, connecting E010 to the new E089 only. R36-319 records the same compartment in the fitted schedule. X1748 records the existing aisle between E010 and E009 beside the starboard stairs. The [washroom doors](sprint163.md) remain in their original positions.

Three new returns join the lining to the existing hull openings at stations 10.70, 10.75 and 12.55 m. The lower light at 10.70 m is unusual. The model preserves its registered height and glazing. A shipyard shell drawing could clarify its purpose.

## Checks

After the model and atlas exports, run `node viewer/check-409.mjs`. Add `--write` to regenerate the diagram.

The check targets X827 from both sides, opens it manually and tests occupied-door protection. Five paths enter the compartment and a sixth takes the washroom aisle. All 36 walks passed in both directions at 1×, 3× and 6×. The export also passed 616 floor and overhead samples, 48 wall and rim probes and 30 two-way rays to the three panes. The 25 mm minimum margin in the fitted schedule measures the room against the atlas hull estimate. It does not establish historical lining thickness.
