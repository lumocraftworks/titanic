# Study 298 · Up to D or down to the baths

At **BATH277** face forward from the after entrance on E. Take the straight centre stair up and turn either way to D. To reach F, descend the flight on its port side, turn to starboard at the landing and continue to the lobby. From **LOBBY277** climb to port, turn aft and climb to E. The starboard alley also reaches the lift lobby directly at station 51.95 m.

## Why two stairs

[White Star Line's first-class plan, c. 1912](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), [detail 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg), shows the forked UP arrow in line with the middle lift. The parallel run on the port side has its own arrow. Compare the [E plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) with the transverse treads beside the fans on the [F plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf). [Study 294](sprint294.md) records the crop origins and [measurements](spaces/return294.csv). [Lester Mitcham's discussion](https://www.encyclopedia-titanica.org/community/threads/stairs-to-fdeck.17882/) supports the two stages as a secondary reading. The [inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) locates the baths on F and ends the forward lifts at E.

| Control | Model decision | Limit |
| --- | --- | --- |
| Rising lane | 2.00 m wide, centred, straight bottom at 60.30 m. Both return flights meet its sides at x ±1.00 m. | The two plan fits give 1.98–2.00 m and 60.30–60.32 m. They share model anchors. |
| Port descent | x −2.03 m forward to 57.57 m. Turn on a 1.34 m square landing centred at 56.90 m, then continue to x +1.55 m. | The E axes fit −2.03 and −2.08 m. The F axis and width follow [study 277](sprint277.md) pending resolution of the station discrepancy. |
| E to F drop | Nine plus seven equal rises of about 162 mm. The upper tread finishes flush with its landing. | Modelled counts and linings. The fan enclosure below the forward run still needs a section. |
| Starboard lift approach X1137 | 1.22 m opening centred at 51.95 m, with continuous floor through the two former walls. | The opening projects to 51.98 and 51.79 m. The width follows the after entrance. No leaf is established. |

The old bath stair now forms the transverse part of X101. The new run has a separate navigation index so the existing indices stay stable. Both flights share the intermediate landing. The entry in the access register links the two deck endpoints.

X1117 and X1136 stay closed. Keep the after connections X858 and X859 and the internal bypass beside the lifts while the E-26 and E-27 arrangement is tested. Those two cabins are still absent. The printed labels are distinct from the crew reservations E026 and E027 on port.

## Verification

Run `node viewer/check-298.mjs` with fresh assets. It exercises 108 directed walks, including all three lift approaches, both D returns and the complete descent. It samples 60 Grand treads, checks the new threshold with 20 rays, tests 165 floor and headroom pairs and keeps 15 solid pier checks. Repeat checks 15, 16, 33, 141, 215, 227, 232, 269, 277, 281, 292 and 294 plus the route survey. The updated 277 checks the actual two-stage treads and both entrances. The shoulder probes in 281 include the turn. The original 294 clearance estimate used a first tread one rise down. The revised check uses the exported flush tread instead.

The production export passed 108 directed walks, 20 crossing rays, 165 floor and overhead pairs, 15 pier probes, 60 ascent tread samples and 48 descent samples. The minimum measured overhead distance on the transverse section was 3.078 m. The retained after approach remains available.
