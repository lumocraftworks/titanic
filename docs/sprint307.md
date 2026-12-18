# Study 307 · Six second-class branches on D Deck

Reserve six short corridors off the longitudinal alleys in [study 306](sprint306.md). The [working table](spaces/d307.csv) records candidate extents and the lights that constrain them. None of these branches is open yet. No cabin numbers, berths or door swings have been assigned.

## How far the evidence takes us

The [1912 inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places 38 second-class rooms and their sanitary spaces beyond the dining saloon. The [D drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) shows three narrow outboard runs on each side. Follow the partition pairs through the grouped rooms on either side of the after stair. The [collection notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) warn of changes after publication. The correspondence to six shell lights supports the approximate pattern. It cannot settle every room, hinge, or whether a trunk or cupboard partly closed the outboard end.

[Study 301](sprint301.md) estimated branch axes visually and tested a common 20 px pitch. Here we measure both walls separately. Use the [study 270](sprint270.md) frame scale of 0.9144 m per 22.08461 px at a reference width of 6,600 px. At twice that resolution scan within 16 reference pixels of columns 1290, 1092 and 901. On port count rows 190 to 360 and on starboard 565 to 740, excluding the final row. Keep columns with at least 65% of pixels at grayscale 130 or darker. Record both inclusive runs in half-resolution coordinates. The midpoints give the two trial wall centres. At other thresholds the broad forward lines split or disappear. A one-pixel error represents 41 mm before any error in registering the print to the ship.

| Branch and light | Printed axis and pitch, m | Lip margin at print fit, mm | Reserved station interval, m | Lining and eye position, m off centreline |
| --- | --- | ---: | --- | --- |
| P1 · 1831 | 179.659 / 0.973 | +125 | 179.295–180.305 | 12.75 / 12.40 |
| S1 · 1832 | 179.690 / 0.911 | +125 | 179.295–180.305 | 12.75 / 12.40 |
| P2 · 1876 | 187.805 / 0.911 | +45 | 187.495–188.505 | 11.90 / 11.50 |
| S2 · 1877 | 187.805 / 0.911 | −10 | 187.545–188.555 | 11.90 / 11.50 |
| P3 · 1909 | 195.713 / 0.911 | −47 | 195.495–196.505 | 10.80 / 10.40 |
| S3 · 1916 | 195.713 / 0.911 | −47 | 195.495–196.505 | 10.80 / 10.40 |

Stations increase aft. Port uses negative x. Each proposed strip starts at the alley lining 4.25 m off centre. The interval includes two 100 mm walls at 910 mm pitch, giving 810 mm clear before trim. These are working dimensions. Centre the strips on the [registered shell marks](spaces/windows28.csv), keeping separate middle centres on port and starboard. The [study 244](sprint244.md) inboard lip extends 1.14 × 0.383 of these small profile diameters. The exported vertices confirm it. Recentring leaves at least 235 mm of station clearance beyond the lip. Negative margins in the table are plan overlaps under the stated assumptions, not observed collisions in cabins already built.

X820 and X821 project to station 187.495. That is at the forward wall of P2 and outside S2. Do not turn them into confirmed doorways. Keep those records under review and use separate links when the six branch mouths are cut.

## Where a straight wall fails

Horizontal rays at five stations across each strip follow the cambered floor to the hull. The minimum half-breadths at the underside of a 120 mm slab are 12.896, 12.009 and 10.908 m across the three pairs. The proposed lining planes stay at least 100 mm inside those samples. The shell flares outward from slab underside to deckhead by up to 0.590, 1.255 and 2.080 m. Extruding a slab to the porthole centre would break through the lower hull.

A second problem appears from the seated viewpoint. From the proposed eye positions, rays to the existing glass centre cross the trial lining plane **203, 238–239 and 318 mm below** the centre height. Standing rays cross 51–80 mm above. The clear bore radius is only about 135–138 mm. A horizontal sleeve of that radius would hide the centre of every light from the seated position. Either carry the lining out along the local shell or splay the opening down toward the room. A candidate inboard reveal extending 350 mm below and 180 mm above centre clears these centre rays. This is an inspection allowance, not evidence of a historical rectangular opening. Retain the round shell aperture and retest the whole view after fitting.

## What can be fitted next

1. Cut the six openings only in the outboard linings. Stop the existing longitudinal rail and skirting before each mouth. Preserve the two return openings and the crossing between hatches.
2. Reuse the E passage overhead on port from 4.86 to 6.70 m off centre at all three branches and on starboard from 6.18 to 7.52 m at S1 only. Add floor around those strips. Check both faces to prevent doubled slabs. The [No. 4 hatch projection](sprint11.md) clears the nearest proposed partition by over 1.8 m in station.
3. Fit the outboard ends and retest the lights from both eye heights. Keep the cabin entrances separate until the door marks, hull taper and inboard returns have been reconciled. The table reserves space for a trial. It does not confer walkability on D051 or D052.

Run `node viewer/check-307.mjs` against the exported model. The diagnostic checks 4,374 body columns beyond the uncut linings, 108 two-way light rays, 12 sightlines, 336 shared floor samples and 1,881 unsupported positions. To reproduce the drawing measurements locally, use the linked D PDF with Poppler and pass the optional crop to the same check.

```sh
pdftoppm -gray -singlefile -scale-to-x 13200 -scale-to-y -1 -x 1500 -y 200 -W 1260 -H 1420 research-local/planddeck.pdf output/branches307
node viewer/check-307.mjs --pgm=output/branches307.pgm
```
