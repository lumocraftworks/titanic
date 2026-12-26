# Sixteen standing views under the stern

[Look through light 1940 in the port G Deck cabin](https://rmstitanic.app/explore/?start=GPORT477). When entering from the alley, step through the doorway and turn aft. Move about 650 mm, close the door, then walk forward beside the bunk. The open door occupies the spot where you need to stand.

![The four rows of sidelights on F and G, with the washstand offsets highlighted and the approach to light 1940 shown in plan](plan-477.svg)

The same manoeuvre reaches the last cabin on either side of both decks. All sixteen rooms now have a clear view at the viewer’s standing height of 1.65 m. At 1.15 m none of the sixteen tested lines gave a clear view. The [sightline register](spaces/sightlines477.csv) records where to stand and where to aim.

## What we can place

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places third-class accommodation in the after compartments on F Deck and records 186 passengers in 60 rooms across the two after compartments on G. The comparative [F plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and [G plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) show short outboard rooms, the stair and the No. 6 hatch group. The two plans differ in detail.

We kept the [working divisions beside the hatch](sprint36.md). The fitted rooms are a subset of the accommodation. The R36 labels identify model spaces. The evidence does not establish a historical one-to-one correspondence between cabins and windows.

| Model rooms | Side | Lights in order from forward to aft | Lining from centreline, first pair then last pair |
| --- | --- | --- | --- |
| R36-001 to 004 | F port | 1911, 1922, 1929, 1939 | 6.833 m, 5.903 m |
| R36-043 to 046 | F starboard | 1914, 1926, 1932, 1943 | 6.833 m, 5.903 m |
| R36-005 to 008 | G port | 1912, 1923, 1930, 1940 | 5.953 m, 5.003 m |
| R36-047 to 050 | G starboard | 1913, 1924, 1931, 1941 | 5.953 m, 5.003 m |

The [registered elevations](skin.md) use Bob Read’s [starboard profile](https://titanic-cad-plans.website/titanic-plans/) and [port profile](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf). These sixteen ordinary circles have nominal diameters of 250 mm on F and 230 mm on G. We retained every exterior centre. The two low double-crescent symbols 1917 and 1918 remain unresolved, as discussed in [study 473](sprint473.md).

## Why two openings angle aft

The [joint brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) illustrates a washstand between opposing berths. The [F Deck fit](sprint129.md) uses that arrangement in the wider cabins. The [G Deck fit](sprint124.md) has a single longitudinal stack and no assigned washstand. These remain fitting hypotheses.

In R36-002 and 044 the washstand centres are at 197.300 m. The mounting rail ends at 197.627 m and the stand footprint at 197.630 m. The retaining rim extends 109 mm either side of its axis. Straight fittings would intersect the rail. The port glass lies at 197.650 m and the starboard glass at 197.700 m. Moving only the **inner centres to 197.760 m** gives 110 mm of offset to port and 60 mm to starboard. Both rims clear the stand footprint by about 21 mm. The other fourteen openings run straight through.

## Forward check beside bulkhead B

The [six new G Deck rooms](sprint476.md) brought three existing marks up against new walls. Lights 107, 112 and 120 now open through the lining. From the port aisle there are standing views through 112 and 120. At 120 the [berth endpost](sprint478.md) hides part of the glass from inside the room. It blocks eleven of 37 samples started 40 mm inboard, while all 37 pass from 20 mm inboard. The iron clears the rim. The transverse bunk at 107 limits access to the glass and only the opening itself has been verified there.

The existing landing light 121 still has a standing view from x 6.20 m at station −6.19 m. The wall detected farther inboard belongs to the adjacent cabin.

## How to repeat the checks

* `node viewer/check-477.mjs` checks 1,406 rays in both directions and 684 rim and wall positions across the nineteen openings. It also tests triangle contact with nearby fittings. At the stern it samples 201 points at each eye height, 1 mm apart, along a vertical line through each aim. It checks 48 round trips at 1×, 3× and 6×, including 192 door selections and 7,680 collision checks during the swings. Use `--write477` to regenerate the register.
* `node viewer/check-124.mjs` and `node viewer/check-129.mjs` verify the rooms, furniture and approaches. Studies 244 and 256 check the sleeve axes and angled cuts.
* `node viewer/check-433.mjs` compares the [original survey](spaces/lining433.csv) with the export. Fourteen old flags closed. Lights 1929 and 1932 exceeded the original 2.25 m search depth. **130 observations remain**. Of these, 31 on E, 35 on F and 11 on G align with room walls. The other 53 need individual assessment.
