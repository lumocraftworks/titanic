# D Deck second-class cabins and the berth discrepancy

[Study 376](sprint376.md) revises the 3F door axes and tests an alternative four-place fit. The sweep figures below describe the earlier 9.55 m axes.

Visit [port 2C](https://rmstitanic.app/explore/?start=P2C365) and turn outboard. There are now two stacked pairs. Compare the single pair in [starboard 2C](https://rmstitanic.app/explore/?start=S2C365). The port cell carries a **4** on the [comparative D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf). Its counterpart has no legible capacity. The [collection notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) caution that these early drawings can predate changes. The labels on this sheet are study codes. Historical cabin numbers remain uncertain.

![Berth counts and their basis in the 38 rooms and four bath candidates](plan-371.svg)

## What changed in the cabin

The [previous fit](sprint365.md) reserved the space by the port light. The extra berth frame measures 1.944 × 0.654 m. Moving this stack 347 mm aft relative to the inner pair clears the door arc. The 772 mm aisle takes a 726 mm washstand at its after end, with 23 mm to either side of its footprint. The outboard stack has only 13 mm to the lining. The window remains visible between or above the tiers from the aisle. The positions are fitted estimates. The number of berths has stronger support than their orientation.

The [cabin register](spaces/berths371.csv) cross-references all 42 cells with the atlas and working entrances. It gives the sleeping places implied by actual pairs, the plan reading and how each missing count was treated. Floor areas use the modeled rectangles before fitting out. The main cell and its private extension are separate. There are 20 legible cabin counts, three apparent bath labels, 15 repeated port counts and four unsettled assignments. All layout estimates remain provisional.

## Testing the early table

| Record | Doubles | Fours | Cabins | Places |
| --- | ---: | ---: | ---: | ---: |
| [Previous reconstruction](sprint368.md) | 22 | 16 | 38 | 108 |
| With the port 2C correction | 21 | 17 | 38 | 110 |
| [1911 Shipbuilder, table VI](https://www.encyclopedia-titanica.org/passenger-accommodation.html) | 19 | 20 | 39 | 118 |
| [1912 British inquiry, D Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) | Unknown | Unknown | 38 | Unknown |

The ten-place discrepancy narrows to **eight**. The later report separates the 38 rooms from the baths and lavatories. It gives no berth breakdown for D. The two records also differ elsewhere. Table VI lists 40 second-class rooms on G, while the inquiry's description of G lists third-class passengers and no second-class rooms. Shipwide, the inquiry explains its convention for accommodation assignable to more than one class. These differences warrant caution about transferring the earlier figures to Titanic. They do not prove a particular change on D.

Reproduce the [plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) detail with `pdftoppm -singlefile -png -scale-to 13200 -x 1520 -y 256 -W 1250 -H 1350 research-local/planddeck.pdf output/plate371`. Bow right, port up. The 4 near crop pixel (569,157) is in 2C. The adjacent 3C has a 2 near (367,171). Between columns 137 and 261 on the left, two port compartments appear marked as baths. On starboard only the middle cell carries a similar mark. The inboard cell S3D has a door symbol and no clear use. Both outer 3F cells have doors and no legible berth count.

Allow two or four places in S2C, P3F and S3F. Allow a bath, a double or a four in S3D. Of **24 combinations, four** match both columns in table VI. Each needs three fours and one double across these four cells. If both 3F rooms agree and S2C mirrors port, only S3D can be the double. That would give a 39th cabin and remove one bath. No source here identifies that cabin.

Geometry also constrains this hypothesis. Try the same longitudinal outer pair as port 2C, flush against the after and outboard walls to maximise its distance from the hinge. Compare the nearest corner with the 700 mm swinging leaf plus the 40 mm model envelope. The best margins are +110 mm at S2C, −20 mm at either 3F and −164 mm at S3D. Every matching trial needs at least one four in 3F. Adopting any of them would require a different layout, fitting or door geometry. This test cannot exclude other historical solutions.

[Beesley, chapter III](https://www.gutenberg.org/files/6675/6675-h/6675-h.htm) describes his two-berth D-56 near the saloon, first in a gangway. The [allocation list](https://www.encyclopedia-titanica.org/cabins.html) cites his own account. That is one witness. His description helps constrain the forward end but cannot identify an after berth or assign D-56 to a particular door.

## Which 88 feet?

The modeled outboard run remains 22.93 m against the inquiry's 26.8224 m. Read the plan at 6,600 px using [study 270](sprint270.md), 3 ft per 22.08461 px. Columns increase forward. Compare the [saloon](sprint301.md), [No. 4 readings](spaces/hatch321.csv) and [stepped after limits](sprint368.md).

| Trial endpoints on the drawing | Columns | Feet |
| --- | --- | ---: |
| Outer cabin front to sanitary end | 1370–828 | 73.63 |
| Centre saloon partition to third-class stair hall | 1329–790 | 73.22 |
| No. 4 forward faces to stair hall | 1437 or 1438–790 | 87.89 or 88.03 |
| Centre partition to after class annotation under the hull | 1329–674 | 88.98 |
| Full second-class annotation under the hull | 1370–674 | 94.55 |

The near-exact 88 ft span starts on a cargo projection inside the saloon. The inquiry does not identify that datum. The class annotation extends beyond the cabin bank. Neither comparison justifies stretching the fitted rooms by 3.8924 m. A dated Titanic-specific second-class accommodation plan with numbered berths and frame references would discriminate between these readings.

## Reproduction

After exporting the ship and rebuilding the atlas, run `node viewer/check-371.mjs --write` to refresh the register and sheet. Run `node viewer/check-371.mjs` to compare them to the export, test the alternatives and sample the aisle in 41 places. Run `node viewer/check-365.mjs` for the 120 directional walking trials, door sweeps and 40 seated and standing sightlines in the after bank. The first corrected export passed all of these checks.
