# Study 570 · The cargo hold above the shaft tunnel

[Study 632](sprint632.md) revisits No. 6. The full body intersects three beams beneath X337. The trial at the forward end clears the beams, but the boards remain closed.

[Look across No. 6 hatch on G](https://rmstitanic.app/explore/?start=HATCH559), then [inspect the underside of the boards](https://rmstitanic.app/explore/?start=COVER6). The boards separate these viewpoints. The after third-class staircase and the shaft escape lead to other parts of the ship. Neither gives us a documented route into the cargo space.

![No. 6 on G and the Orlop with an enlarged section of the machinery gate and its closed recess](plan-570.svg)

## Which openings belong to the hold?

The [British inquiry table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) lists two doors in bulkhead O. One is in the machinery space. The other is [higher up on E](sprint551.md). The table gives no door between Orlop and G in O or P. This weighs against a crossing from refrigerated cargo or the after peak. [Wilding, questions 19924–28](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), identifies the steering gear house as the destination of the after tunnel escape. He does not locate an intermediate door. The [report on structure](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) requires a watertight Orlop over the tunnel.

Repeat the [study 559 crops](sprint559.md) of [Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) with the bow right. The G stair at columns 501–656 projects to stations 202.44–206.40 m. The fitted flights run from 203.78 to 206.75 m. A row of passenger rooms separates this stair from the hatch. Neither projection has a corresponding flight or landing in the Orlop drawing. All 2,556 upward probes under the two footprints hit the cargo ceiling.

On the Orlop the small rectangular mark on the port side of O sits **forward** of the dividing line near column 956. Compare [study 552](sprint552.md) on the escape from the tunnel forward of O. Near P the marks between columns 282 and 340 span about 1.50 m against 1.34 m for the possible [escape strip on the court exhibit](sprint335.md). This fits a narrow space behind the cargo lining. It does not identify any opening. Five pixels represent about 0.13 m before distortion.

## Testing the working hatch

[Dock working rules](sprint541.md) support provision for descent during loading. X337 is a [calculated point](sprint318.md) 320 mm inside the starboard edge of the cover. Try the same inset every 100 mm on all four sides, staying at least 450 mm from each corner. For each point, test a possible arrival 340 mm outside the corresponding edge on G.

All 132 lower positions admit the visitor centre. Only 42 have a corresponding walkable G position, 21 along each long side. Neither transverse end gives a paired position. Every vertical line still meets the closed boards. These tests do not establish a panel that could be removed, handholds, overhead clearance along a climb or availability at sea. Keep the proposed ladder unresolved.

## Closing the flat without trapping the door

The [working cargo lining](sprint338.md) stops inboard of the shell. Its floor formerly stopped with it. The added edge strips follow the hull triangles at height −18.45 m out to both sides and aft to the [P boundary](sprint561.md). They also bridge the 170 mm between the No. 5 and No. 6 linings, from station 194.00 to 194.17 m. No new walkable area follows from these surfaces. The historical rise of the flat toward the stern remains uncertain.

At station 194.0836 m the starboard machinery gate X178 rises into this gap. The [port casing](sprint571.md) at station 193.62 m is on the other side of the ship and forward of this joint. Its lining turns the cargo walk inboard before O. The former tunnel ceiling at −18.63 to −18.53 m intercepted the moving gate. Simply extending the Orlop across it would have blocked it again. A fitted recess now surrounds the travel of the gate and its guides. It ends under a solid cap. The front lintel moves 6 mm forward to clear the straps.

[Study 51](sprint51.md) uses the [tank-top door survey](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) for the 90½ inch offset to starboard and 33 inch opening. The model retains a 2.09 m lintel for upright inspection in place of the reported 66 inch height. The 2.17 m travel, 148 mm clear pocket depth, 8 mm cheeks and 15 mm cap are modelling choices. The raised leaf tops out at −17.14 m, 120 mm below the cap. The aft and forward straps clear the recess by 8 mm and the closest approach to the lintel is 4 mm.

## Verification

Run `node viewer/check-570.mjs` after export. The check measures 60,634 positions across the flat, including 413 under the cap, and 1,988 samples either side of the hull edge. It compares the complete axis-aligned swept envelope of the vertically sliding metalwork with fixed meshes, checks the four pocket sides at 564 positions, and repeats the staircase and hatch trials. Repeat checks 338, 340, 343, 549, 552, 557, 559 and 561. These are geometric checks of the reconstruction. They cannot establish the exact shipyard joint or simulate flooding.
