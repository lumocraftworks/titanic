# Study 270 · The lift well, dining partitions and pantry on D Deck

Keep the four D Deck lights at station 107.55 m backed for now. A local fit can make space for both stacks and retain the walks. It shortens the pantry and conflicts with the spiral stair if we restore the recorded pantry and galley lengths. This study tests alternative coordinates in memory. It leaves the visible model unchanged.

## A second way to register the D plan

Use the [comparative D plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) at width 6,600 px. The bow points right. Inspect the centreline between rows 445 and 490. Read small frame marks beside the numbers. Some are blurred or partly obscured by rooms. These are visual estimates in pixels.

| Frames, aft to forward | Columns |
|---|---|
| 24A, 20A, 16A, 12A | 2887, 2973, 3065, 3154 |
| 12F, 16F, 20F, 24F, 28F, 32F | 3658, 3746, 3834, 3927, 4012, 4103 |
| 40F, 44F, 48F | 4279, 4366, 4455 |

[The Shipbuilder, June 1911](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) gives three feet between frames amidships. On [Read’s starboard sheet 1](https://titanic-cad-plans.website/titanic-plans/) at 144 dpi, inspect a 330 × 300 px crop from (5990,3570). The two frame 1 ticks near columns 6103 and 6139 are one 36-inch pitch apart. Use their midpoint at 6121 and the [existing datum](skin.md#registration) of 92.06 m. [Titanic Connections](https://www.titanicconnections.com/2022/05/) describes an unnumbered middle frame. Test both interpretations.

Fit column = centre + pitch × signed index by least squares, positive forward. Giving 1A and 1F indices −0.5 and +0.5 yields centre 3405.69, pitch 22.085 px and RMS residual 1.63 px. Using −1 and +1 gives 5.34 px RMS. For the first fit use station = 92.06 + (3405.69 − column) × 0.9144 / 22.08461. This avoids using the positions of the dining windows to predict the room ends. The residual measures the fit to our tick readings, not historical accuracy.

| Feature | D column | Trial station, m | Current model, m |
|---|---:|---:|---:|
| Entrance door divide | 4342 | 53.29 | 53.30 between shell door centres |
| Lift gate | 4334 | 53.62 | 49.14 |
| Outboard wing partition | 4232 | 57.85 | 59.75 |
| After edge of stair well | 4165 | 60.62 | 56.17 |
| No. 2 casing forward face including annex | 4034 | 66.05 | 65.15 |
| Dining front | 3834 | 74.33 | 73.30 |
| Dining end | 3000 | 108.86 | 107.44 |

The 12.42 m from gate to casing agrees with the 12.41 m from A columns 8379–7879 on [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) at the [study 267 scale](sprint267.md). The D projections of both ends are about 0.98 m farther aft. The D entrance wing and the A Grand after wall occupy different planes on the drawings despite sharing station 59.75 in the model. Do not move both to the same new station.

The D gate-to-well span is 7.00 m versus 7.03 modeled. Moving this assembly 4.48 m aft to the D gate estimate would put the full-width part of the well through the piano reservation. Their transverse overlap is 320 mm and the straight portion alone overlaps more than 700 mm longitudinally. The same shift crosses the existing A partition. Check the bank across all five stops before moving it.

## Two constraints at each end

The [inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives 112 ft for dining, 56 ft for the pantry and 45 ft for the galley. The plate fit gives 34.53 m for dining between the two lines, about 0.39 m longer than 112 ft. As a separate test repeat the [study 258 door registration](sprint258.md) using 53.198 m at column 4342. Scaling the 834 px room to 112 ft gives an after wall at 108.129 m.

* **Dining end.** The proposed 107.55 m screen needs a 760 mm pane with an 880 mm head. The wall axis must be aft of 108.04 m to clear it. Refitting the existing 106.65 m screen from 930 to 760 mm leaves 20 mm between heads. Keeping its present width would overlap by 65 mm. The outboard serving openings begin at 108.32 m, so the 100 mm wall needs its axis forward of 108.27 m. The door fit falls inside this interval. The frame fit does not. It leaves just 0.37 m and 0.13 m clear at the two shop returns.
* **Reception wing.** The existing folded gangway leaf ends at 58.083 m. Allow 50 mm to the next wall axis. A full screen head at 59.20 m would require that axis forward of 58.625 m. Test 58.32 m inside the interval. The 57.85 m estimate from the frames would cross the gangway opening. Applying the [1911 reception length](https://www.encyclopedia-titanica.org/passenger-accommodation.html) of 54 ft to the door fit gives 57.53 m. That would require moving the gangway opening forward about 0.65 m for clearance.

## What the walking trial proves

Run `node viewer/check-270.mjs` after export. It tests both sides from the entrance via the reception wing, the dining doors, both aisles and the two serving passages into the pantry returns. It checks 5,523 points on the existing routes and 5,495 in the local trial, with 210 mm walking clearance, four working pairs open and the shops closed. The sweep test samples 25 points along each moving leaf at 20 stages against the collision boxes with a 20 mm allowance. It identified [four old folded leaves at the hinges](sprint273.md).

The local trial moves 96 outer table groups and the bay dividers with both dining walls, leaving 17 central groups and the fixed machinery alone. The divider footprints then clear the window heads in longitudinal projection. Moving the entire schedule by the larger frame correction would put centre table C-01 inside the No. 3 casing. The trial uses navigation boxes, with no new exported walls, swept handle tests or proof of vertical clearance.

Keeping the next wall at 124.51 m leaves just 53.74 ft of pantry in the local trial. Restoring both inquiry lengths puts the galley end at 138.91 m inside the fixed stair footprint from 138.23 to 140.11 m. Establish where the lengths were measured relative to this landing before adopting either fit. [Figure 77](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/74-FirstClassReceptionRoom-500.jpg) shows arches beside a tapestry on the wall facing the staircase. Their presence alone cannot establish the outline of every side window. Leave the two narrow screens at 72.90 m for a separate reception study.
