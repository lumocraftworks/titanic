# Study 32 · Behind the bridge

## Reading the plan

Use the top deck strip below the profile on [court exhibit 14b, NARA 5722336](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg). The bow points right and port is above the centreline. For repeatable inspection of the 13,249 × 11,481 scan, start at pixel (8470,4600) and read a 1,280 × 670 rectangle. The house occupies roughly columns 20–997 in the crop, around row 351. Fit the forward corners at station 27.04 m, the expansion end at 48 m and the outside faces at ±6.95 m. Approximate crop registration is s = 27.04 + (997 − column) × 20.96 / 977 and x = (row − 351) × 6.95 / 280. Use separate scales. Distortion, pen widths and the existing wheelhouse alignment prevent survey accuracy.

The strip places the chief and officers 1, 2, 3, 5 and 6 on the port side. The fourth officer lies between the captain’s lavatory and the starboard exit. The aft starboard public space in this house is labelled officers’ smoke room. [Titanic Pages](https://www.titanicpages.com/officersquarters) also describes this sequence, private bath, pantry, stewards and a link to first class. The earlier grouped compartments and central mess obscured the boiler casing. The model now keeps that casing and associated tanks and fan trunks closed. Boat025 is still a combined envelope. The small aft service divisions and store uses are estimates. The separate stewards’ bath allocation is uncertain.

The chart house is to port on this sheet, opposite the pilot. This agrees with [the bridge account](https://www.encyclopedia-titanica.org/on-titanics-bridge.html) and the prose in [Read’s window study](https://rms-titanic.fr/otb/glossaire/titanic_chart_room_windows.pdf). This supersedes the earlier interpretation of figure 1 in [study 16](sprint16.md). The three trunk lights remain blind. Wheelhouse side entrances are at 25.425 m. The chart and pilot doors remain parked open.

## Openings and passageways

[Read, sheet 6](https://titanic-cad-plans.website/titanic-plans/) supplies the existing side elevations. The code in exterior/quarters32.py shares their nineteen window positions with the wall cuts. The port exit at 42.69 and starboard exit at 41.80 agree with the cabin order. The two forward leaves at 27.55 have weaker support and are retained for inspection into the chief’s cabin and navigating room. Do not treat them as confirmed 1912 cabin access. Opening widths, door swings, the continuous passages beside the wheelhouse and the exact door into the Grand are inferred. The starboard link at x 3.55 follows the symbol beside the wireless sleeping room. The port end remains shut. No passenger right of access is implied.

The two 1.01 m side passages meet a 0.96 m cross passage ahead of the wireless rooms. [The Marconi installation study](https://www.encyclopedia-titanica.org/the-marconi-wireless-installation-in-rms-titanic.html) distinguishes transmitting machinery, operators’ work and sleeping accommodation. These three rooms follow the strip across the ship. The dimensions and door offsets are a fit to the remaining space. Moving the two internal openings aft allowed the entry door to swing clear. The 80 mm partitions and reduced handle projections are clearance assumptions.

Rebuild the outfit and atlas, then run `python3 plan/check.py`, `node viewer/check-32.mjs`, `node viewer/check-29.mjs`, `node viewer/window-audit.mjs` and `node viewer/check-routes.mjs --survey`. Boat012–033 and Boat079–094 now refer to the new divisions. Recheck older point IDs against the current [access register](spaces/access.csv).

## Furnished rooms

| Search | View | Evidence and limits |
| --- | --- | --- |
| CAPT · SMITH | [Sitting room](views/review32/CAPT.png) · [Bedroom](views/review32/SMITH.png) | Private rooms, a separate lavatory with bath, basin and WC, and navigation access follow the court plan and the officers’ account. Desk, settee, books, chairs and small objects are inferred. |
| CHIEF · NAV | [Chief officer](views/review32/CHIEF.png) · [Navigating room](views/review32/NAV.png) | Each of seven officer cabins has a bed, heater, writing desk, chair and shelves. The chief’s berth runs fore and aft for clearance. The others run across the ship. These are trial arrangements. |
| MESS32 | [Officers’ smoking room](views/review32/MESS32.png) | The adjacent pantry has a sink and shelving. The two stewards share stacked bunks in this trial. The placement of small service spaces is approximate. |
| RADIO | [Operating room](views/review32/RADIO.png) | [Browne’s photograph of Bride](https://commons.wikimedia.org/wiki/File:Titanic_Marconi_Wireless_Radio_Room.jpg) supports a seated working position. The chair is stowed forward so the two adjoining doors remain accessible. |
| SILENT · BUNKS | [Silent room](views/review32/SILENT.png) · [Operators’ cabin](views/review32/BUNKS.png) | The [equipment account](https://www.encyclopedia-titanica.org/the-marconi-wireless-installation-in-rms-titanic.html) informs the detector wheels, tuner, motor and generator. The switchboard, loose key, receiver stand, cable runs and bunks are simplified static representations. Electrical connections, equipment sizes and mounting positions are unverified. |

The repeated furniture is adapted from [study 29](sprint29.md). No personal possessions are attributed to a particular officer. The chart tools are geometric examples. The 75 recorded furniture footprints include groups such as bunks. Small items on tables and the receiving equipment share their supporting furniture’s footprint. Floor contact follows the model’s existing deck height at each origin.

All 28 moving passage doors were targeted from both sides, tested shut and sampled at 24 stages of opening against the fitted footprints. The bath entrance moved 0.30 m to port after the first sweep intersected the tub. A 10 cm grid walk from the wheelhouse reached the interiors of 36 divisions including passages and left both trunk envelopes inaccessible. Forty paths passed both ways at 1×, 3× and 6×. The whole-ship survey passed 1,702 directed routes, including 89,709 floor and headroom samples and 717,672 body samples. These tests cover selected centre lines. Run `node viewer/review-32.mjs` against port 4184 to reproduce the eight standing views.

## Door audit

Run `node viewer/door-audit.mjs` after the Blender export. Review changes with `node viewer/door-audit.mjs --write` and compare the [register](spaces/doors32.csv) with the previous version before committing. The Pages build checks for drift. Assembly numbers follow export order and can change. Use the family, label, coordinates and link to identify an opening.

| Status | Panels | Interpretation |
| --- | ---: | --- |
| Complete | 603 | Includes 310 cupboard and locker panels with shelves. The other 293 have a closed stop, five clear centre-line samples with doors open and a fitted adjoining space. |
| Partial | 7 | Open passage or lobby, with the destination furnishing check still inconclusive. |
| Reserved | 9 | A nearby plan envelope exists. The threshold needs inspection. |
| Unresolved | 68 | Hull and gangway closures, including coal and ash openings. These need individual purpose checks and may never be walking routes. |
| Incorrect | 1 | The C Deck lamp room is reserved to x −8.65. The existing 0.83 m leaf at x −7.99 misses that envelope. The model also retains a solid wall at its centre. Compare [study 11](sprint11.md) before moving the boundary or cutting the wall. |

The unit is a moving panel. One entrance may have two panels. Open arches, fixed doors and proposed plan markers are outside this register. C-74 through C-80 and their fittings use the separate [study 26](sprint26.md) inventory. Storage status uses the recorded assembly type. Complete describes this limited geometry check. It does not establish that a room is historically finished or every route is passable.
