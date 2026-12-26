# E Deck · Eleven port lights beside Scotland Road

[Look through light 317](https://rmstitanic.app/explore/?start=EPORT509). The next light aft, 330, is only 90 cm away. Both open into the same room in the model. Depending on how we align the comparison plan, a partition may have separated them.

**Four openings had glass outside and a solid wall inside.** We opened the lining at 293, 317, 330 and 423, leaving the exterior centres, walls and doors in place. Eleven lights along this stretch now give views at both eye heights. The five rooms are unfurnished. Their sightlines need another check when berths and other fittings are added.

![The eleven lights and five working room divisions. Two different alignments of seven strokes on the comparison plan are shown below.](plan-509.svg)

## What the plan can tell us

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places accommodation for petty officers, most of the stewards and the engineers’ mess between the ship’s side and the long port working passage. The [port profile](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) supplies the approximate glass positions through the [profile survey](skin.md). Neither establishes which door led to each window. As [study 149](sprint149.md) records, the room IDs and group labels are working references.

| Model room | Door station in metres | Lights in order, forward to aft |
| --- | ---: | --- |
| R36-085 | 17.50 | 253, 256 |
| R36-086 | 20.90 | 282, **293** |
| R36-087 | 24.30 | **317**, **330** |
| R36-088 | 28.56 | 343, 352, 362 |
| R36-089 | 33.52 | 397, **423** |

The bold numbers are the four new lining openings. The inner face of the lining is 11.413 m to port in the first three rooms and 12.263 m in the other two. Its thickness is 74 mm. The [earlier angled recess at 343](sprint250.md) still shifts 28 mm aft at its inner end. Its 130 mm construction radius and retaining lip leave about 13 mm to the forward wall. The other ten recesses run straight.

## Why the partitions remain provisional

Render the [comparative E Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) at a width of 6,500 pixels, bow right. Inspect columns 4,250–5,079, starting at the top of the sheet. Seven strong vertical strokes occur around local columns 365, 431, 505, 615, 659, 723 and 783. Some bound service spaces. They are useful for testing alignment even where a room label is unclear.

For absolute column *x*, [study 155](sprint155.md) uses 120.0172 − (*x* − 2615) / 24.345 metres from its K–L controls. [Study 163](sprint163.md) gives 5.205 − (*x* − 5372) / 24.35 metres from the after edge of No. 2 hatch, after halving its reference image width. The second estimate puts each stroke about 1.57 m farther forward.

At local column 659, for example, the two estimates are 25.79 m and 24.22 m. Light 317 at 23.55 m lies forward of both. Light 330 at 24.45 m falls between them. Across all seven readings, lights 282, 293, 330 and 343 change sides of a possible division. Resolving the divisions needs a closer plan control near these rooms. We have left the broad room labels unchanged.

## Walking and glazing checks

The [sightline register](spaces/sightlines509.csv) records eye positions and aims for each light. The seated samples use a 1.15 m eye and the standing samples use 1.65 m. At 343 the visitor stands 210 mm aft of the exterior centre to clear the room’s forward wall.

Run `node viewer/check-509.mjs` on the export. It checks the two alignments, 814 rays in both directions combined, 396 positions around the retaining lips and both faces of the lining. Each visit begins in Scotland Road opposite the first room. The visitor opens the correct leaf, closes it from inside, moves to the recorded eye and returns to the starting point. Two eye heights, three speeds and three frame rates give 198 round trips, 792 door selections and 31,680 clearance samples during door motion.
