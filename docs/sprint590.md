# Study 590 · Beyond the starboard condenser

[Study 595](sprint595.md) adjusts the forward pump and condenser clearances. Use its approach measurements for the current build.

[Stand between the aft pumps](https://rmstitanic.app/explore/?start=PUMPS590). Walk aft down the middle aisle, turn to starboard behind the last pair and return along the hull. Cross between the pumps to look back at the [condenser](https://rmstitanic.app/explore/?start=AUXCOND). Its [long inlet](https://rmstitanic.app/explore/?start=NECK193) now runs fore and aft.

To approach from the [engine controls](https://rmstitanic.app/explore/?start=CONTROLS72), descend the forward port flight and continue forward past the engines. Turn to starboard and then aft beyond the first row of pillars. Keep the small air pump and circulating engine to starboard. The new return begins just past the latter.

![Starboard operating floor with two aisles around four aft pumps, corrected condenser orientation and enlarged detail of the paired heads](plan-590.svg)

## What the joint drawing changes

The [previous flat](sprint201.md) ended just past the condenser. [The Shipbuilder, Plate VIII](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n326/mode/1up) shows four paired pump symbols between that assembly and watertight bulkhead L. The long body of the condenser runs along the ship. Its air pump is at the forward end. Farther aft, a heavy transverse line connects the circulating pump to the body beside it. The drive lies forward of the pump casing.

The viewer rotates the [condenser and supports](sprint193.md) and the [twin air pump](sprint148.md) through a quarter turn. It reverses the [circulating engine](sprint152.md), with its branch still facing outboard. The former pump stations were 132.78 and 131.31 m respectively. Turning the engines alone would have left the drives at the wrong ends.

To repeat the reading, use the 7,861 × 5,600 scan. Crop 4,300 × 2,600 pixels at column 3,320, row 2,880 and resize to 1,430 pixels wide. The bow points right and starboard is below the centreline. At the starboard wing K falls near column 1,335 and L near 72. Their [69 ft separation](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives a local scale of 16.65 mm per pixel. Add (1,335 − column) × 21.0312 / 1,263 to station 120.0172 m. The two sides of the sheet have slightly different skew. Do not transfer the [port crop](sprint584.md) without adjusting the controls.

| Reading | Column | Projected station | Fitted station |
|---|---:|---:|---:|
| Air pump | 693 | 130.71 | 130.66 |
| Condenser | 627 | 131.81 | 131.85 |
| Circulating set | 562 | 132.89 | 132.81 |
| First facing pair | 352 | 136.39 | 136.38 |
| Second facing pair | 188 | 139.12 | 139.08 |

All stations are in metres. Ten pixels represent about 0.17 m. The values let us repeat a fit. They cannot establish installation tolerances. At the same scale, rows 556 and 704 relative to a centreline near row 4 suggest offsets of 9.19 and 11.66 m. The fitted beds stand at 9.20 and 11.62 m. The condenser’s axial length and the pump offsets from its side remain fitted to the casing and existing pump envelopes.

## What did the four pumps do?

[The 1911 machinery description](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) places sanitary, bilge, ballast and fresh-water pumps in the wings. Plate VIII identifies the after group only as auxiliary pumps. The paired circles and facing rectangular outlines support a duplex arrangement. [Joseph Bell’s report on Olympic](https://josephbellengineer.com/joseph-bell-engineers-report-rms-olympic-june-1911/) discusses sanitary pump valves and delivery to a Boat Deck tank. It gives no precise position for this group on Titanic.

[Scott R. Andrews, July 2004, post 10](https://www.encyclopedia-titanica.org/community/threads/steam-pumps.17538/) compared the group with an engine-room section and proposed sanitary service. [His October 2005 account, post 20](https://www.encyclopedia-titanica.org/community/threads/titanics-firefighting-equipment.17932/page-2) gives 12 in steam and pump bores and a 15 in stroke. Both posts are by the same researcher. The model uses those figures provisionally, with two cylinder stacks per bed. Each bed, valve chest, guide and local connection is reconstructed. The historical suction and discharge lines need a labelled piping plan.

The [British inquiry](https://titanicinquiry.org/BOTInq/BOTReport/botRepMach.php) records two ballast and two bilge pumps in this engine room. Matching the number four alone would assign the same positions two different duties. These four new sets remain separate from the [study 49](sprint49.md) inventory. Four further paired symbols, two on each side nearer the engines, warrant comparison with those older placeholders.

## Floor limits and verification

Three rings near columns 998, 724 and 449 continue the [round pillar](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) pattern. The fitted supports align with the port set, 18, 33 and 48 ft abaft K. The floor, tank top, web frames and wing casing continue 6.36 m farther aft. The floor still ends 0.44 m before L. The model leaves 1.44 m between facing bed limits and 0.81 m between the after bed limits and the navigation stop. A visitor with a 420 mm body can make the turn. Exact working clearances remain unknown.

The [geometry check](../viewer/check-590.mjs) tests plating and headroom every 20 mm or less on the level walks. It follows the stairs and both routes in both directions at three speeds and three frame rates. The two eye heights must see the intended machinery. These checks establish a route on the floor of Hold017. The engineers’ workshop above, the [refrigeration rooms](sprint573.md) to port and the shaft escape are separate access questions. No door or opening through L has been added.
