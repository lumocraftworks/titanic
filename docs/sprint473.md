# G Deck sidelights beside the post office and court

[Stand in the sea post office facing light 246](https://rmstitanic.app/explore/?start=GPOST473). Look slightly down through the glass, then sit and aim just above its centre. **The two post office lights, 246 and 290, have verified views at both viewer heights.** Five other openings pass a separate check at 1.40 m. The viewer has no 1.40 m setting.

![Profile marks, viewer and inspection sightlines, and measured offsets at the post office and cabin washstand](plan-473.svg)

## Where the evidence puts the openings

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places the post office, baggage, racquet court and seven third-class rooms for 34 in this compartment. The [comparative G Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) shows open berths. [Paul Lee’s comparison](https://paullee.com/titanic/g_deck_comp.jpg) helps locate the registered letters division and cases. The [mail room measurements](sprint174.md) and [trial court cabins](sprint131.md) explain the fitted boundaries. The room numbers below identify model spaces. The evidence does not locate each berth or washstand behind a particular pane.

| Space | Lights | Standing at 1.65 m | Seated at 1.15 m | Inspection at 1.40 m |
| --- | --- | --- | --- | --- |
| Sea post office R36-180 | 246, 290 | Both | Both | Both |
| Registered letters R36-316 | 237 | No clear samples | No clear samples | Clear |
| Port cabins R36-247, 249, 251 and 252 | 235, 248, 268, 289 | No clear samples | No clear samples | All four clear |

### Two symbols still need identification

Compare the [starboard profile on sheet 1](https://titanic-cad-plans.website/titanic-plans/) and [port profile on sheet 2](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) using the [profile registration](skin.md). At station 14.40 m, look near PDF points (4589, 1597) on starboard and (1360, 1597) on port, measured from the top left. Symbols 243 and 241 are lower and more than twice the diameter of the plain circles beside them. Each contains two facing crescents.

The same form appears on both sides near −2.25 m, 182.55 m and 196.85–196.90 m. Those marks correspond to 150 and 151, 1849 and 1851, and 1917 and 1918. We have no legend establishing their function. The current glass at 241 and 243 remains provisional. Both inner walls remain intact there.

## Where the fittings constrain the angle

All seven exterior centres stay at the profile stations. Five openings run straight through the lining. Two inner rims move along it. These dimensions reproduce a trial fit. Neither shift is a shipyard measurement.

* **Light 246 moves 100 mm aft at the inner wall.** Its centre at 15.300 m lies only 23 mm aft of the near face of the transverse wall at 15.240 m. The flange radius is 100.4 mm. Moving the inner centre to 15.400 m leaves about 23 mm clear. Six of nine perpendicular probes still meet the wall. All nine clear the opening when aimed along the sleeve.
* **Light 289 moves 60 mm forward at the inner wall.** The R36-252 washstand starts at 20.868 m, only 68 mm behind the light at 20.800 m. The 96 mm flange would overlap it. At 20.740 m, the rim clears the stand’s footprint by about 32 mm.

The other difficulty is the distance to the glass. At light 235 a visitor in the narrow aisle stands 613 mm from the lining. The glass lies a further 1.088 m beyond it. The bunks constrain how far back the visitor can step. At 237 the sorting case limits the available space. A flatter wall than Titanic’s actual lining, an incorrect furniture position or a wider historical reveal could all affect this result. We kept the current heights and tested the same intermediate eye used at [light 228](sprint264.md) in R36-247.

## Verification

The [measured sightlines](spaces/sightlines473.csv) give eye positions and results at all three heights. Each scan tests one vertical line through the pane at 1 mm intervals from −100 to +100 mm. Blank aims mean no clear sample at that eye position. Other viewing angles may differ. Light 246 yielded 88 clear standing and 97 seated samples. At 290 the corresponding counts were 21 and 95.

* `node viewer/check-473.mjs` checks 518 two-way rays, 252 rim and wall positions, 77 individual door openings and 4,221 vertical samples. Use `--write473` to regenerate the register.
* `node viewer/check-244.mjs` and `node viewer/check-256.mjs` follow the axis of each angled opening and check the lining near its edges. Studies 131, 162 and 174 test the surrounding spaces.
* `node viewer/check-433.mjs` compares the [original survey](spaces/lining433.csv) with the fitted openings. Seven observations closed since [study 469](sprint469.md), leaving **144 unresolved**. Of these, 31 on E, 41 on F and 19 on G coincided with room walls. A further 53 required individual assessment. [Study 477](sprint477.md) follows the stern accommodation.
