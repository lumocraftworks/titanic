# Study 161 · The port shaft tunnel and the centreline at N

[Study 609](sprint609.md) replaces the former 686 mm centre shaft with the published line and tail diameters. The earlier measurements below are retained for comparison. The port and starboard walks remain separate.

## Why the separate walk remains separate

Hold020 is the port inspection area. The [inquiry compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) counts one machinery opening each at N and O. The [door study](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) places both to starboard. Those positions account for the through walk in Hold021. They leave no evidence for a second door on the port side. They cannot establish how a person reached the opposite side of the shaft.

Both X325 samples at x = 0, stations 177.3744 and 177.8744 m, lie along the centre shaft, 250 mm either side of N. Keep that proposal blocked. Moving the samples onto the starboard door would duplicate a known route. X317 and X318 now have nearby walk samples on E as well as in the hold. Both upper markers occupy the **same** point. Proximity supplies no ladder, vertical clearance, or proof of two separate landings. Resolve the arrangement against an as-built tunnel section showing platforms, steps or trunks before joining the networks.

From SHAFT122 walk forward at x = −1.4 m to 178.3 m, turn outboard to x = −3 m and return aft to 184 m, then turn inboard. This completes a surveyed loop of 14.6 m inside the previous [study 122](sprint122.md) walk. The forward turn gives a view of the centre shaft at N. The two transverse divisions remain solid on this side.

## What passes through the partition

[The Shipbuilder](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) describes the three shafts. With the [existing shaft axes](sprint128.md), all three intersect N inside the lining. At O only the centreline remains in the modeled corridor. The new covers indicate the need for a water seal at each intersection. The collision wall remains intact behind the annular covers.

[A US propeller-shaft stuffing box patent](https://patents.google.com/patent/US1075080A/en) filed in September 1912 illustrates the sealing principle only. It postdates Titanic. The paired covers, twelve fasteners per face, 503 mm flange radius and 226 mm working extent from the partition centre are reconstruction choices, pending yard details. No change to shaft diameter or bulkhead openings.

After export and route regeneration, run `node viewer/check-161.mjs` for the port return, exclusion of X325, N/O door sides and the eight flange faces. Run `node viewer/check-48.mjs` for two-way machinery movement with the gates opened, and `node viewer/check-122.mjs` for the separation of the original networks.

The first export missed the keel datum at the shaft covers. After correcting the elevations, the eight faces and 96 fasteners passed the geometry checks. The isolated return passed without crossing X325. The 14 separate route samples remain separate.

[Centre shaft at N from the port inspection walk](views/review161/161-SEAL161.jpg)
