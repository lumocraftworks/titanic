# Study 285 · Whose wardrobe?

From **B42** or **B43**, go forward between the beds and turn inboard to the small wardrobe door. The corresponding **BWARDP** and **BWARDS** viewpoints are inside. These rooms had been entered from the longitudinal alleys. The door symbols on the cabin walls make a stronger case for private access.

## Read the B Deck plate

Use [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) from [NARA 5722336](https://catalog.archives.gov/id/5722336). On the 13,249 px scan, port is above the centreline and the bow points right. Find B-42 above WARDROBE ROOM and B-43 below W.R.R. The nearby swings into two long narrow strips are separate marks. This distinction matters because the previous model gave the wardrobes the same type of alley entrance as those strips.

Take the after wall of B-36/37 as station 47.6666 m and the opposite wall of the narrow strip as 48.681 m, following [study 284](sprint284.md). Read distances in the scan, positive aft to the left, at the [working scale](sprint269.md) of 40.64 px/m. The strokes are several pixels wide. The table gives alignment choices for the model.

| Observation | Reading | Fit |
| --- | --- | --- |
| Length of each wardrobe to the baize line | About 80 px, 1.97 m | Stations 48.681–50.68 |
| Width across the wardrobe | About 52 px, 1.28 m | Between absolute x 4.36 and 5.65 |
| Centre of the wardrobe swing | About 20 px aft of the strip | Station 49.18 on the wall shared with B-42 or B-43 |
| Forward face of B-50 and ladies’ lavatory | About 130 px forward of the cross passage | Station 44.45 |
| Partition between B-50 and the lavatory | About 42 px to port of the centreline | x −1.04 |
| Ladies’ entrance | About 17 px to port | x −0.43 |

The two wardrobe symbols support swinging into the wardrobe. Aperture width 765 mm, hinge point, low shelves, hat board and hanging bar are estimates. The wall facing the alley stays solid. Relocate each basin beside the outboard bed, moving that bed inboard to leave the path to the wardrobe clear. This keeps the existing two lower beds and folded upper in each three-place cabin. The berth sides and basin positions are still conjectural.

The small single B-50 has a clear need for length once the lavatory partition is restored. Run its 1.97 m bed fore and aft. The three WC symbols sit to starboard across the centreline from B-50. They have open approach bays in this fit. The comparative [passenger accommodation account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) supplies general context only. The bathroom doors, screens, bed heading and equipment details are unconfirmed.

Fit the bath group opposite this bank, ending at the baize line. The plate appears to label two spaces BATH on port and one to starboard. One tub and one entry per side are modeled. Leave the innermost metre of each reservation clear pending a better reading of the extra port bath, the corresponding bay to starboard and the internal partitions. The fittings and access audit remain open there.

## Verify the return

The old [door survey](sprint277.md) could cross both wardrobe leaves but could neither turn nor continue 800 mm beyond them. The new test follows the plan through the bedroom, walks 800 mm inside the wardrobe and turns aft. From the alley it confirms a solid partition. Repeat with only the required leaves open, on both hands, both directions and at 1×, 3× and 6×. Include the approaches from the cross passage to B-50, the lavatory and both bath reservations.

Run `node viewer/check-285.mjs` for 36 directed walks. Repeat checks 40 and 41 for crossings, door targets and swing clearance, 67 for the sanitary fittings, and 186 for the adjoining walls and deckheads. Run `node viewer/door-check54.mjs` against the exported ship. A successful turn only describes local visitor clearance, independent of historical confidence in the fit.
