# Study 540 · A ladder out of the shaft tunnel

**Later work.** [Study 549](sprint549.md) moved the provisional brine coils clear of all 399 shifted trials at O. With the [E door at O](sprint551.md), 587 rays now meet structure within 300 mm of E. No tested centre reaches the passage. The measurements below record the earlier fits.

[Look at the brine coils](https://rmstitanic.app/explore/?start=BRINE165) across the end of the refrigerated hold. The probable escape from the space below would pass through the port end of this bank. The coil position is provisional. The watertight boundary beneath it is documented.

**Update after [study 545](sprint545.md).** The refitted passage at O comes within 169 mm of the projected axis. Of 1,681 rays, 574 now meet geometry within 300 mm of E. The shifted trials reach usable E at the edges in 63 of 147 large cases and 48 of 252 narrow ones. No centre reaches E and all 147 larger trials still hit the brine bank. The checks now exercise this revised model. The diagram and original results below preserve the earlier comparison.

![Two escape positions from the 1911 plan and court profile with the collision checks at N and O](plan-540.svg)

## Which escape did the crew use?

[Frederick Scott, questions 5573–83](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott01.php), described descending a ladder to release the last door and climbing back out. [His account at 5718–21](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php) identifies the route along the working passage from the [turbine room](sprint539.md) while doors were shut. [Edward Wilding, 19923–25](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), distinguishes three escapes.

* The electrical machinery space leads to E near N.
* The shaft tunnel between N and O leads to the after end of that working passage.
* The space beyond O has a separate escape to the steering gear house.

The [compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) allows just one lower door at each of N and O. The [structural report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) makes the Orlop roof of the tunnel watertight. A protected trunk could pass through the insulated cargo space. An exposed hole opening into the store would break that boundary.

## Find the probable trunks

Use [The Shipbuilder, June 1911, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up), 10,940 × 5,600 pixels, bow right and port above. Each strip has a small square forward of O to port. A similar mark appears at N on three strips. Crop origins, columns and rows are pixels, with mark positions local to each crop.

| Strip | Crop origin | O / N columns | Centre row at O / N | O mark | N mark |
|---|---|---:|---:|---:|---:|
| Tank top | 1250, 4510 | 220 / 851 | 445 / 433 | 234, 360 | 866, 331 |
| Orlop | 1250, 3160 | 275 / 900 | 448 / 441 | 292, 350 | 923, 338 |
| G | 1330, 2020 | 223 / 852 | 319 / 314 | 242, 228 | 867, 227 |
| F | 1330, 608 | 210 / 845 | 446 / — | 226, 357 | unresolved |

Use 16.4592 m divided by the N–O pixel interval for the pitch. Subtract the distance right of O from station 194.0836 m. Multiply the row offset from the local centreline by the same pitch to estimate x, negative to port. At O the centres fall at stations 193.59–193.72 m, 2.22–2.58 m to port. At N they fall at 177.02–177.23 m, 2.28–2.71 m to port. A 30 px outline suggests about 0.8 m externally. Internal ladder width and the orientation of its exit remain unknown.

On [National Archives 5722336](https://catalog.archives.gov/id/5722336), [exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), 13,249 × 11,481 pixels, inspect O from (2460,3170) and N from (3235,3080). O lies near local column 250 and a broken line near 290–291. N is near 145 and a broken line near 181–182. Both lines rise to E. With 670 px between bulkheads, treating the lines as forward edges gives centres near 193.59 and 177.17 m. The section supplies no side, label or ladder detail. Ventilation remains a possible reading. The drawings may share a design source.

The working alley on [Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) runs just outboard of both marks. Compare the [E registration](sprint542.md) and [revised passage at N](sprint543.md). The proximity supports testing a side exit. A floor hatch is another possibility. The trial positions below are independent of the [atlas markers](spaces/access.csv) and the [shaft cutaway](https://rmstitanic.app/explore/?start=SHAFTEXIT).

## Original full-height trials after the adjustment at N

Run `node viewer/check-540.mjs`. Each 800 mm square uses 1,681 rays spaced 20 mm apart from just above the −21.35 m engine floor to 1.82 m above local E. All meet obstacles. All have floor beneath. Neither square includes a walkable E point.

| Centre x, station in metres | Rise to E | Usable lower points | First E wall to port |
|---|---:|---:|---:|
| N · −2.55, 177.17 | 11.402 m | 1,189 | 0.309 m |
| O · −2.35, 193.65 | 11.601 m | 1,008 | 2.469 m |

* **N.** The centre meets the [transverse passage reserve](sprint519.md) at −18.510 to −15.795 m and machinery casing at −15.650 to −15.550 m. The larger footprint also clips the [refrigerator return](sprint520.md) and F Deck door guides. The 933 rays encountering geometry within 300 mm of E cannot establish a landing. Walks toward the port tunnel from the electrical side and back both stop at N.
* **O.** The centre meets the machinery roof at −18.630 to −18.530 m, cargo floor at −18.450 m, insulation at −16.100 m and overhead at −15.830 m. No surface is within 300 mm of E. Even the inner 440 mm square intersects the [brine circuits](sprint165.md). Both directions between the trial foot and the port tunnel walk at x −1.40, station 192.90 m work in the viewer. That local walk remains isolated.

Shift the centres by up to 400 mm across and 240 mm along the ship at 40 mm intervals, excluding footprints extending aft of the bulkhead. Test each on an 11 × 11 grid. No shifted centre lands on a usable E point. At N the edges reach usable E in 40 of 168 large trials and 12 of 252 narrow trials. At O none reach E. All 147 large trials at O hit the brine bank. Of 252 narrow trials, 84 miss it. A body-width gap cannot substitute for a sealed trunk.

## What would justify a connection?

The [1911 refrigeration account](https://www.encyclopedia-titanica.org/refrigerating-installation.html) supports interlaced circuits but does not fix this bank to the aft face. With the O passage refitted, seek a piping layout and test a sealed casing with both circuits and their returns intact. Preserve the cargo route through N. The port trunk and apparent starboard door also leave a question about reaching the operating gear. [The Shipbuilder, page 56](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n247/mode/1up), right column, gives a 20½ in turbine shaft increasing to 22½ in at the tail. Those bare diameters cannot settle the clearance at bearings, couplings or a crossing. Scott does not locate such a crossing.

Keep the electrical escape X315 separate. Retain X317 as a provisional route, X318 as an unconfirmed alternative and X325 as a proposal. No new walking link or second escape follows from the paired marks.
