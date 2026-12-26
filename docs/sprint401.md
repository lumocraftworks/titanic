# 401 · Connecting the forward cross passage to the starboard alley

Walk starboard from the [E Deck cross passage](https://rmstitanic.app/explore/?start=ECROSS). At the foot of the two stairs from D, turn right and head aft through X1744. The passage continues past the [alternate cabins](https://rmstitanic.app/explore/?start=ECABINS) to the forward lift approach at X1137. The racquets landing remains behind a separate wall.

![Plan of the two descents from D, cross passage, fitted doorway and restored starboard alley](plan-401.svg)

## Evidence and placement

The [1912 inquiry report on E Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes main alleys running aft on both sides from the forward cross passage. Only the port connection worked here. The report's 9 ft at the sides and 15 ft at centre refer to the cross passage. Neither measurement gives a door width.

The [comparative E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) shows a swing mark at the head of the starboard alley beside the racquets stair. See the [publisher's notes on Olympic and Titanic](https://titanicverein.ch/titanic/bauplane-olympic-titanic/). With the page rendered 13,000 pixels wide, inspect a 1,510 × 913 crop starting at (8,990, 536) from the upper left. Bow is right on the sheet. Follow the passage left from about (1,225, 589) in the crop, between rows 560 and 618.

Registering the two D stair ends at columns 1,350 and 1,485 to stations 13.36 and 10.48 m gives 46.875 pixels/m. The mark then falls near station 16.03 m and, taking row 283 as centreline, 6.53 m to starboard. To meet the existing landing and alley axes the model places the opening **0.33 m forward and 0.32 m farther outboard**, at station 15.70 m and 6.85 m starboard. Stations run aft from the forecastle break.

## What changed

- The walk surface ended at station 15.00 m and resumed at 21.52 m. Extending it across that 6.52 m gap required 6.28 m of new inclined deck because the physical landing already reached 15.24 m. The wall lines follow the existing alley at 6.18 and 7.52 m starboard. The D deck above already supplies the overhead.
- A 0.90 m opening joins E010 to E016. Its 0.865 × 2.04 m leaf swings forward on the outboard hinge. An earlier inboard-hinged trial at station 15.24 obstructed all six cross-passage walks. The model fit leaves the approach usable. A numbered shipyard plan or door schedule could revise the centre, width and swing. Historical locking and passenger permissions remain open.
- The atlas drops the overlapping reservation at E088. The racquets landing keeps both of its own stairs, X102 and X103. Existing link IDs and cabin stations stay fixed.

## Verification

After exporting the model and atlas, run `node viewer/check-401.mjs` from the project root. Add `--write` to regenerate the diagram.

Four paths run in both directions at 1×, 3× and 6×. They cover the cross passage, the two approaches from D and the onward walk to the lift return at station 51.95 m. All 24 walks passed with automatic door operation. The check also targets the door from both sides, exercises collision and occupied-door protection, and casts 36 closed and open sight lines through the exported geometry.

Five tracks at 150 mm spacing cover the central 600 mm every 50 mm from stations 14.95 to 22.15 m. The 725 floor and overhead samples found a minimum of 2.003 m at the doorway. Farther out, a trial 360 mm off centre met the open leaf. The nominal aperture therefore overstates the usable width. These samples establish clearance along the tested tracks only.
