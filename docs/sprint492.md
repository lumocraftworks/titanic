# Study 492 · Inboard of the two F Deck alleys

[Look into the port branch](https://rmstitanic.app/explore/?start=FALLEY492) or [stand at its after door](https://rmstitanic.app/explore/?start=FINNER492). Open the door facing aft. Walk straight through to see the two tiers across the far end. To compare the last pair of rooms, return to the alley and walk aft. On port the final door opens from the alley itself. On starboard the alley turns inboard first.

![F Deck port and starboard cabin ranges beside the casing](plan-492.svg)

## What the plate shows

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the third-class accommodation abaft the third watch across three compartments, followed by the bath and linen spaces. It gives no list of assignments for these particular rooms. On the [comparative F plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) there is a row of cells **between each longitudinal alley and the fans and boiler uptake**. The earlier model had a wide empty passage here. The [publisher’s attribution warning](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) matters for individual partitions, doors and capacities.

Rasterize the sheet at 11,000 pixels wide and crop from (7670, 30), 860 × 1180 pixels. Bow right. Read port rows 418–506 and starboard 750–848. In this crop the six cells run between columns 656 and 110 on port, ending near 144 on starboard. Opposed door swings flank the two narrow branches around columns 495 and 312. The after port swing reaches the alley near row 419. The starboard return turns at column 144. Fit a straight port jamb in place of the uncertain angled line. The short marks at the two inner ends are represented by returns, their purpose unresolved.

The forward cell on each side, columns 656–585, lacks a clear swing. **F104 and F105 are closed reservations.** A blank or faint print cannot establish that there was no access. F094–103, R36-356–365 and X1841–1850 are model identifiers. The first ten room entrances retain provisional hinge hands and widths.

## Fitting a range to a sloping deck

[Study 310](sprint310.md) separates the upper and lower frame controls. [Study 493](sprint493.md) compares the registration to the side lights. Use 36 in pitches aft of the [D bulkhead crossing](sprint333.md) at 22.1764 m. The new returns fall at 6½ and 11½ pitches, **28.120 and 32.692 m**. Keep the solid E division at 38.6356 m for the [linen and bath approaches](sprint329.md). The upper estimate at 37.7212 m is a full pitch forward. The port terminal room and starboard terminal return take up this difference temporarily. The existing [outer room spurs](sprint489.md) remain on their earlier centres for comparison.

| Control | Approximate reading or prior fit | This fit |
| --- | --- | --- |
| Half-width of casing | 2.87 m port and 3.28 m starboard on the plate, 3.73 m previously | 2.82 m |
| Inboard edge of alley | 4.99 m port and 5.53 m starboard | 4.95 m |
| Outer edge of alley | 6.03 m port and 6.69 m starboard | Retain 5.75 m |
| Forward end of casing | 24.18 m previously | 24.0052 m |

The shared widths keep both present outer banks and leave 0.726 m between the alley linings. The asymmetric printed widths deserve another check with the outer rooms. Retain the operating slide at D, the passage across the forward end of the casing and the lower machinery arrangements. X213, X214 and X290 remain proposals. Their F markers now fall in the alley. The relocation supplies no evidence for a flight at that position.

## Berth limitations and checks

The [period description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) and [brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) support the tiered type. Between two frames the usable length after lining is 1.7548 m. A 1.95 m frame must turn across the ship in this fit. Place one transverse two-tier frame in each entered room and a second, longitudinal frame along the inboard wall of the longer port room. The heads of the transverse beds face inboard and the elevated guards face the open floor. These placements and the 590 mm width follow a [model precedent](sprint482.md). The **22 places shown** fall short of a literal capacity reading of the 4 and 6 marks at the after port end. Confirm the mark meanings and check other berth sizes before inferring an occupancy.

Run `node viewer/check-492.mjs` after export. The check samples both closed cells on four sides, 888 vertical clearances along the two passages and the head, foot, guard and raised rail of each tier. It exercises ten returns through moving doors and six to the retained outer branches, using standing and seated eye heights, 1×, 3× and 6× speeds and 20, 30 and 60 Hz steps for 288 returns. Checks 36 and 97 cover the assembled room routes. Checks 329 and 333 test the neighbouring solid division and operating slide. These are model checks. They cannot settle the arrangement aboard Titanic.

## What streams with the rooms

The first export needed 752,048 regional triangles near the F Deck return. Keep the eleven frames, bedding, side boards and guards with the rooms. Load their collars, bolt heads and cap strips in the existing close-detail group. That moves 6,600 triangles without changing a face or adding a request. The peak is now 745,448. The chamber and frame tests include both groups.
