# D Deck emergency dynamos and the afterpeak ladder

The [port stern cabin](https://rmstitanic.app/explore/?start=PEAK370P) stands beside the closed D059 enclosure. Walk out and turn inboard toward the centreline. The service ladder crosses this level inside the screen. From the [steering room approach on C](https://rmstitanic.app/explore/?start=STEER354), the ladder descends directly to E. Its position is provisional. The emergency generating flat farther forward remains inaccessible.

![Plan of the two auxiliary sets, turbine casing and the blocked ladder trial, with an independent section at the stern](plan-372.svg)

## D037 · A separate generating flat

The [1912 British report, electrical installation](https://www.gutenberg.org/files/39415/39415-h/39415-h.htm) puts two steam-driven emergency dynamos on D, 21 ft above the load waterline. [The Shipbuilder, electrical equipment](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) specifies two 30 kW engines with two cranks, cylinder bores of 9 and 12 inches and a 5-inch stroke, running at 380 rpm. The four main sets in the lower station each had a 400 kW rating and a different cylinder arrangement.

The [comparative D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) shows the flat between the second-class pantry and the turbine casing. [Stephen Carey, section 5.2, figure 5](https://www.ssrichardmontgomery.com/download/Starting-RMS-Titanic-Rev-21.pdf#page=15) shows the same relationship. Carey describes entry from the turbine room by ladders and rejects a direct pantry connection. His modern account offers a route hypothesis. The two plans appear closely related and carry no independent weight for a door hand or a ladder centre.

For the comparative sheet use `pdftoppm -scale-to 13000 -singlefile -png -x 3970 -y 451 -W 930 -H 800 research-local/planddeck.pdf output/turb372`. Bow right. On this crop the combined enclosure occupies approximately columns 70–470 with its division at 206. Using the [existing model stations](sprint24.md) for its ends gives 138.23 + (470 − 206) × 8.77 / 400 = 144.018 m. A three-pixel reading difference moves the split by 66 mm with both ends held fixed. Rows 308–609 imply about 6.60 m width if the same scale applies across the sheet. Transverse scale and overall registration need independent controls.

| Control | Working geometry | Remaining uncertainty |
| --- | --- | --- |
| Flat | Station 144.06–146.95 m, 3.10 m either side | Fit inside the D037 reservation against the forward face of the pantry wall |
| Height | 6.343 m above model water, 58 mm below the reported 6.401 m | Rigid bed height tied to local D sheer. The report gives a whole foot |
| Machinery | Two coupled sets, centres 1.48 m port and starboard at 145.675 m | Shaft orientation, spacing, jackets, bed and yoke proportions inferred |
| Access | 1.00 m gap in the forward screen facing the turbine casing | Door position, hand, approach platform and ladder offsets unknown |

The [Blender construction](../exterior/reserve372.py) uses the bore diameters to size the two external jackets with a 44 mm radial allowance, and the stroke plus 240 mm for the barrel height. Both allowances are estimates. The engines are static and the pipework, switchgear, wiring and running gear need further evidence. No inspection shortcut bypasses the missing approach. The only threshold associated with D037, X395, serves the restaurant spiral.

A vertical trial centred on station 143.40 m hit the existing F-level machinery cap on all 49 rays at 100 mm pitch. The engineering account warrants further research into the cap and its openings. This test diagnoses a **model conflict**. It cannot establish that Titanic lacked a ladder. A convincing revision needs the ladder location at F and E as well as the entrance on D.

## D059 · What the C and E projections establish

Compare the [C steering arrangement](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf), D plan above, [E store](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) and [court exhibit 14b](https://catalog.archives.gov/id/5722336) using the [stern registration](sprint370.md). The store label lies below D. The narrow central fitting on D lacks an identifiable landing or doorway. The [separate steering escape study](sprint354.md) also finds a station mismatch between the tunnel and the C entrance.

At the current ladder centre, 216.60 m aft and 0.49 m starboard, the C–D interval is 2.8956 m and the D–E interval 2.7432 m. The 25 vertical rays spanning a 400 mm square clear the existing shaft. No D walking surface intersects those rays. This verifies the modeled crossing only. Keep X202, X203 and X1066 open for evidence of an intermediate landing, enclosure use or access from a different direction. The neighbouring cabin doors remain independent.

## All 33 D marks outside the 350 mm survey tolerance

The [review register](spaces/d372.csv) records every endpoint separately. Its comparison distances are horizontal distances between markers, never distances walked. The original [D point survey](spaces/d370.csv) retains the earlier positions.

| Count | Finding |
| ---: | --- |
| 8 | Four passenger lifts each have two D links. Call positions are 710 mm forward for first class and 1,130 mm aft for second class. See [study 218](sprint218.md). |
| 7 | Cargo trunk projections include two separate No. 4 openings. Keep them out of the passenger floor. |
| 6 | Older cabin estimates now have working alternatives. D-18 and D-19 use [X1630 and X1642](sprint331.md), D-46 uses [X1647](sprint326.md), D-4 uses [X1680](sprint361.md). [P5 and S5](sprint364.md) use X1701 and X1708. X820 and X821 now identify those replacements. |
| 4 | Closed shell gangways. The [inquiry, ship’s side doors](https://www.gutenberg.org/files/39415/39415-h/39415-h.htm) records two each side at the first-class entrance. |
| 3 | Stern centre projections and threshold remain unresolved as described above. |
| 3 | Two proposed engine links at station 128 m and one galley service link at 114 m have no demonstrated stair here. Neither station aligns with D037. |
| 1 | The [forward uptake](sprint369.md) has no passenger floor. Its maintenance approach remains unknown. |
| 1 | The [aft stair partition](sprint349.md) blocks the centre. Both side returns remain clear 5.10 m from centreline. |

After the Blender export, atlas, marker survey and `python3 plan/diagram370.py`, run `python3 plan/access372.py` and `node viewer/check-372.mjs`. The checks cover the 33 marker identities, active lift calls, replacement doors, side returns, four cylinder caps, 1,708 generating-flat sections, the turbine cap and the peak shaft. Also run the full [lift](../viewer/check-218.mjs) and [peak ladder](../viewer/check-52.mjs) checks.
