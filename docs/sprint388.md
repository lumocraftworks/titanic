# The panelled bed wall and a wardrobe trial on B Deck

Open [B-18](https://rmstitanic.app/explore/?start=B18) and look a little above the luggage rack. The two short slopes at the head of each narrow panel are easiest to see against the wall above the bed. Compare [B-24](https://rmstitanic.app/explore/?start=B24) across the passage.

![Wall elevation and the entrance-wall width test](plan-388.svg)

## Reading the room photograph

In the [1911 single-berth photograph, figure 108](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/96a-FirstClassSingleBerthStateroomOnBDeck-500.jpg), the wall behind the dressing glass shows tall narrow fields with clipped upper corners. The upper moulding has several horizontal lines. A low skirting runs behind the legs of the table. The return beneath the luggage rack also has vertical divisions. [The accompanying text](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes the furniture expected in single rooms. Neither identifies the pictured room by number. [The room schedule](https://www.encyclopedia-titanica.org/deck-plan-key.html) and [study 386](sprint386.md) delimit the comparison.

I applied the pattern only to the continuous bed partitions of B-11, B-12, B-14, B-15, B-18–21, B-24–27, B-30–33 and B-36–37. The B-14/15 runs stop at the 27.12 m return beside B-16/17. The four forward rooms B-7–10 and the [recesses at B-38/39](sprint284.md) need separate treatment. The photograph does not establish identical wall treatment in all 18 rooms.

The trim follows the deck rise and crown. The skirting rises 146 mm, the cornice begins at 2.438 m and the 19 mm wide beads project 14 mm at their crest. All dimensions, pitches and moulding profiles are estimates. The fields leave plain backing beneath the rack brackets. Local breaks clear the lower board of the wall pocket. All 106 fields use the existing lining as their centre. The three optional groups add 11,100 triangles and leave the required walking surfaces intact.

## Can a wardrobe fit beside the door?

The [1911 text](https://www.encyclopedia-titanica.org/passenger-accommodation.html) supports a wardrobe. The [plan registration](sprint41.md) gives the entrance positions used here. The trial borrows the model's C-12 press footprint of 790 × 510 mm from [the accommodation inventory](https://github.com/lumocraftworks/titanic/blob/a66bbfcb602e04dec4e93e2c0fe497789a45e91b/exterior/fit28.py). This is a comparative envelope. The B Deck cabinet dimensions remain unknown.

In the 14 transverse-bed rooms the sofa begins 265 mm from the entrance wall centreline. A 510 mm deep cabinet on the entrance wall must therefore stay inboard of the sofa. Measure outboard from the opening to the sofa and keep even the most favourable case flush against it.

| Cabins | Width available | Margin | Outcome |
| --- | ---: | ---: | --- |
| 18–19, 24–25, 30–31, 36–37 | 625 mm | −165 mm | Too narrow |
| 21, 26, 33 | 815 mm | +25 mm | Projecting jamb intersects the shelf |
| 20, 27, 32 | 815 mm | +25 mm | No jamb hit at shelf level |

The [existing jamb detail](https://github.com/lumocraftworks/titanic/blob/a66bbfcb602e04dec4e93e2c0fe497789a45e91b/exterior/joinery.py) projects into different rooms depending on the door hand. The last three cases still require the door swings, dressing table, adjacent mouldings and a working approach to be tested together. No wardrobe was placed or doorway altered.

Run `node viewer/check-388.mjs` after export. It tests the cabin face of the beads, clear fields, lining, skirting, cornice, bracket and pocket clearances with 1,848 probes, then checks the 14 wardrobe gaps and the six marginal jamb arrangements.
