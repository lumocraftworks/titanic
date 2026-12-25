# Study 308 · D Deck second-class side passages

**Update from studies [364](sprint364.md) and [365](sprint365.md)** — 34 adjoining rooms now have working entrances. X1605–1608 have been resolved as doors. The following account describes the earlier survey.

Choose **D Deck · Second-class side passage** and a number and side. Number 1 is nearest the dining saloon. Face outboard to inspect the port, then turn around and walk inboard. Turn forward along the alley to the after staircase, or cross between hatches 5 and 6 to the other side. The six passages are open for inspection. The adjoining accommodation remains closed.

## Which passages and which rooms?

[Lawrence Beesley’s account, chapter III](https://www.gutenberg.org/files/6675/6675-h/6675-h.htm) provides an unusually useful check. D-56 had two berths, a sofa and a wardrobe. It was near the saloon, first in its gangway. Beesley describes another room at the far end, the hall by the stair and a bathroom along the corridor. A future D-56 fit should satisfy that sequence. He does not give a frame number or measure the passage.

The [D drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) shows groups of door marks along six outboard runs. There are also narrower projections inside pairs of rooms. The [June 1911 Shipbuilder account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) explains how the tandem arrangement brought natural light to inner rooms. The [Royal Museums Greenwich photograph of Olympic E-89](https://www.rmg.co.uk/collections/objects/rmgc-object-20503) identifies one such private route to a porthole. We have kept those extensions separate from the six shared passages. The photograph is comparative evidence for room planning on another ship and deck.

The room count remains open. The Shipbuilder table gives 19 two-berth and 20 four-berth rooms on D. The [British inquiry report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places **38 rooms** and sanitary spaces in 88 feet aft of the saloon. Counting apparent cells on the print gives 16 on each side up to the third branch (2 + 7 + 7), plus four inboard between hatch trunks. A possible 39 requires interpreting three more compartments by the baths as passenger rooms. That classification is uncertain. The [drawing collection notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) caution that early publication plans predate changes. Keep the after limits and the No. 4 hatch fit under review before numbering rooms.

## Reading the mouths

Use the [study 307 register](spaces/d307.csv) for all six station intervals and the [same grayscale crop](sprint307.md). In crop pixels, sample 25 columns centred on each point below. Scan from ten rows above to ten rows below. Count the darkest row by the number of pixels below grayscale 110, 130 and 150. All three thresholds give the same distinction.

| Ship side and pair | Crop centre | Peak dark pixels | Model treatment |
| --- | --- | ---: | --- |
| P1 / S1 | 1080, 520 / 1080, 945 | 25 / 25 | X1599–1600 framed thresholds |
| P2 / S2 | 684, 517 / 684, 945 | 0 / 0 | X1601–1602 clear passage |
| P3 / S3 | 302, 536 / 302, 928 | 0 / 0 | X1603–1604 clear passage |

The forward transverse strokes and nearby angled marks suggest closures. Their form and swing remain unresolved. Model the forward openings with the [study 306](sprint306.md) working head height of 2.18 m and 65 mm casings. Leave them open. The other four continue to the overhead at 2.68 m. All six mouths have 810 mm clear width before skirting. Stop the alley rail and skirting at each opening or casing.

D087–D092 identify the six corridors. D051–D052 and D093–D098 reserve the eight banks between and beside them. X124–X125 project No. 4 into the forward reserves. Those links locate a hatch. They provide no passenger access. X820–X821 and X1605–X1608 mark closed review positions only. The six routes should count toward circulation coverage without granting entry to any room.

## At the shell

The [study 307 comparison](sprint307.md) found that straight sleeves would mask the glass centres from seated eyes. Keep all six [study 244](sprint244.md) collars, panes and shell cuts. Join the 24 vertices of each retaining lip to a round 600 mm opening in the lining, centred 90 mm below the glass. The resulting opening reaches 390 mm below and 210 mm above centre. A bevel projects 18 mm into the passage. This splay is a reversible sightline trial. Small boxes at the outboard ends on the print may represent other fittings or obstructions. Their purpose, the depth of the lining and the historic treatment of each recess remain uncertain.

The 120 mm floor stops on either side of the existing E overhead strips. Port reuses 4.86–6.70 m from the centreline in all three passages. Starboard reuses 6.18–7.52 m at S1 only. The shortcuts start 790 mm inboard of the close inspection points so both eye heights can see the rim in the viewer’s 61° vertical field.

## Verify

After export and route survey, rerun checks 244, 301, 306, 307 and 308. To replay the print evidence, supply the same Poppler crop to both checks.

```sh
node viewer/check-307.mjs --pgm=output/branches307.pgm
node viewer/check-308.mjs --pgm=output/branches307.pgm
```

Check 308 tests the connected floor graph and 36 walks from the after stair and back at 1×, 3× and 6×. It checks both faces of the floor and overhead at 1,098 sections, 432 samples around the openings and 648 sightlines through the glass from seated and standing positions. Check 307 now requires physical support at all 336 shared and 1,881 newly filled floor samples. The model tests establish clearance and visibility. They cannot establish the historic opening shape or passenger permissions.
