# Study 15 · From the wells to the dining rooms

[Walk map](views/routes15.svg) · [Blender scene](../exterior/Outfit.blend) · [Model dimensions](../exterior/controls.json) · [Viewer controls](walkthrough.md)

## A short walk

Choose **E Deck · dining descent** in Viewpoints. Walk straight down the port flight, turn right at the bottom and continue past the stair. The open space leads to the port tables of the after room. To see the other dining room, go back upstairs, cross the landing and use the starboard pair from the opposite end. The transverse partition on F prevents a shortcut between the rooms.

The map marks the four flights **84–87**. Violet diamonds on E show nine thresholds. Green lines follow tested walks. The doors are set for inspection. An open route here says nothing about which doors were open during the sinking or where passengers could ordinarily go.

| Start | Look for | Standing | Seated |
| --- | --- | --- | --- |
| E1 | Port door into the forward Grand Staircase. Turn left inside to climb. | [View](views/E1-standing15.png) | [View](views/E1-seated15.png) |
| E2 | Link from the working passage to the after third-class landing | [View](views/E2-standing15.png) | [View](views/E2-seated15.png) |
| E3 | Two opposed pairs of stairs from E to F | [View](views/E3-standing15.png) | [View](views/E3-seated15.png) |
| E4 | Forward dining room, looking across the port tables toward the stairs | [View](views/E4-standing15.png) | [View](views/E4-seated15.png) |
| E5 | After dining room, looking forward along the starboard side | [View](views/E5-standing15.png) | [View](views/E5-seated15.png) |
| E6 | Cross passage through the forward second-class stair hall. The hull doors stay closed. | [View](views/E6-standing15.png) | [View](views/E6-seated15.png) |

## Evidence and limits

The [1912 inquiry on accommodation and escape routes](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the port working passage, the starboard alley, emergency communication with the forward first-class stair and both second-class stairs, and the link to after third class. It also describes the class division in the cross passage. The viewer treats the division as open and does not simulate gate operation or access rules.

The [E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) and [F plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) guide the bends around machinery, opposing stairs, partitions and casings. They are comparative plans. No original yard dimension chain establishes the exact door stations or stair run used here.

One model unit is one metre. Measure aft from the forecastle break, with port negative across the centreline. The table gives construction inputs. Decimal places used for alignment do not imply survey accuracy.

| Feature | Evidence | Adjustable interpretation |
| --- | --- | --- |
| Working passage | About 8½ ft wide in the inquiry | 2.5908 m nominal, jog at 122.5–146.8 m, narrowing to 1.84 m aft of 165.1 m. Starboard width 1.34 m is estimated. |
| Cross passage | About 9 ft across, gangways at both ends | 2.7432 m wide centred at 163.32 m. Inner door faces follow the existing hull register at 163.70 m. |
| Stair halls | Connections described in the inquiry | Forward Grand at 57.10 m, second class at 163.32 and 181.42 m, after third class at 203.04 m. Leaf sizes, hinges, handles and parked angles are estimates. |
| Dining descent | 20 ft overall | 6.096 m at station 94.50 m, divided into four equal lanes with 3.11 m horizontal runs. Port descends aft and starboard forward. |
| Deck levels | [Inquiry dimensions](https://titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) give 9 ft from E to D, 8½ ft from F to E and about 8 ft from G to F | The E profile interpolates between changes in the D deck height. Sheer and camber are applied separately. |

### Dining-room furniture

[The Shipbuilder, midsummer 1911, passenger accommodation and figure 118](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html) provides a period comparison for two compartments over about 100 ft, long tables and spindle-backed chairs. The [period description](https://www.encyclopedia-titanica.org/passenger-accommodation.html) gives 473 places. The model has **432 provisional places**, 18 at each of 24 tables. The 41-place difference remains unresolved. A Titanic-specific seating plan could change the aisles, casings or table lengths. The model keeps both approaches open.

The chair has a curved top rail, five spindles, a seat and braced legs. The frame spacing, pillar positions, table supports and furniture proportions are estimates. The 14 port and 15 starboard sidelight faces follow the model’s [opening register](../exterior/openings.json). Galley, pantry, cabins, machinery access and emergency ladders from the engine spaces remain outside this study. The starboard walk covers the linked stair halls only.

## Reproduce the checks

Build with Blender 4.5 LTS from the repository root. The script saves and reopens the outfit file. The browser build validates the GLBs.

```sh
/Applications/Blender.app/Contents/MacOS/Blender -b blockout/forecastle.blend --python-exit-code 1 -P exterior/build.py
npm run build
node viewer/check-routes.mjs --map
node viewer/check-15.mjs
node viewer/test-outfit.mjs E1 E2 E3 E4 E5 E6
```

All 16 assets total 93,428,404 bytes and 1,975,262 stored mesh triangles. A single 368-triangle chair is shared across the 432 placements and drawn as one instanced batch near the rooms. The count of stored triangles excludes repeated instances. The streaming check covers visibility and eviction.

The route suite sampled 59,388 distinct floor and headroom positions and 475,104 body offsets. It traverses the port working passage in both directions, the cross passage, both sides of the forward Grand and second-class approach, and all four dining lanes. The dedicated test checks threshold heights, parked leaves, the F partition, 12 walks at three speeds and the position and orientation of every chair. Desktop Chromium 160 and touch-emulated Chromium passed the browser suites on the LAN viewer. No physical phone was tested. These tests establish that the modeled walks work. They cannot establish historical accuracy.
