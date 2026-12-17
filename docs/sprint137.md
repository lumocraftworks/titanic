# Study 137 · Six alley crossings at the second-class stairs

## Evidence

The [British inquiry, accommodation and means of escape](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the 64 second-class rooms in three F Deck compartments and their direct stair communication. Its escape account identifies the after stair as the way up to B Deck from between N and O, including G Deck. Compare the [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and [G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) plates with the [study 23 stair axes](sprint23.md) and [study 36 lower passages](sprint36.md). The evidence establishes the route family. Side assignments, precise crossing stations and any leaves or screens remain uncertain.

## Locating the crossings

Six open edges in the [exception register](spaces/exceptions69.csv) had been placed halfway along their shared room boundaries. Each landed against solid lining. Before the correction, the [study 81 survey](sprint81.md) recorded crossings of the same boundaries in both directions farther forward. The exported mesh, collision map and existing approach walks agree on those offsets.

| IDs | Deck and stair | Alley and landing reservations | Old station | Fitted station |
| --- | --- | --- | ---: | ---: |
| X1095 and X1096 | F forward | F059, F060 to F063 | 168.0232 | 163.32 |
| X1102 and X1103 | F after | F064, F065 to F068 | 185.854 | 181.42 |
| X1104 and X1105 | G after | G058, G059 to G062 | 185.854 | 181.42 |

Stations are metres aft of the forecastle break. Keep the atlas boundary at ±2.95 m, 50 mm outboard of the model lining axes. Keep both approaches separate across bulkhead N at 177.6244 m. No new walkway through that bulkhead, hatch passage or additional door has been introduced.

## Reproduction

From STAIR137 on F start alongside the forward stair at offset +1.85 m, station 163.32 m and look to starboard. On the after landings turn at station 181.42 m. Walk from ±1.85 m to ±3.58 m on F and ±3.55 m on G. Run `node viewer/check-137.mjs` after the atlas and survey refresh. It checks both adjacent reservations, registered levels, door collisions and 1×, 3× and 6× transfers in both directions. Rays cross the linings at heights 0.12, 0.95, 1.62 and 1.94 m with 210 mm either side of each new route centre. Six attempts to continue along the alley through N must stop before the bulkhead. These samples do not establish an opening width.

All six revised markers match the refreshed survey. The unmatched count fell from 544 to 538. All 36 transfers, 24 old-centre wall hits, 72 clear rays and six bulkhead stops passed.

[Starboard alley from the F landing](views/review137/137-STAIR137.jpg)
