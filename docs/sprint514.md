# Study 514 · The forward pairs at the B Deck Grand Staircase

[Enter from the port boarding space](https://rmstitanic.app/explore/?start=BOARD514). Both doors open toward you. [Look out from the stair lobby](https://rmstitanic.app/explore/?start=GRANDB) to see the same two panels open away from you. Each panel now rotates about the visible hinge pins.

![Forward boarding pairs and enlarged section through the fitted hinge at the jamb](plan-514.svg)

## Read the plan

On the [court exhibit 14b scan](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [National Archives 5722336](https://catalog.archives.gov/id/5722336), locate the entrance in columns 7600–8600, rows 7470–8710. The bow points right and port lies above. Two pairs of swing marks point into each boarding space. The forward ones are the right-hand marks, nearest the B-48 and B-49 groups. The baize doors are at the other end of the lobby.

[Study 54](sprint54.md) placed the forward sets. [Study 510](sprint510.md) corrected the two aft sets. Both forward pairs already swung in the direction shown on the exhibit. The overlap was in the modelled joinery. A second set of uprights stood inside the jambs, an iron strip crossed each opening and the hinge pin centres travelled in a 105 mm arc around the working pivots.

## Preserve the openings

The two forward openings stay at station 56.67 m, 8.06 m to either side. X1177 connects the lobby to the port space and X1178 to starboard. Each opening remains 1.68 m wide. The two 777 mm leaves and 4 mm joint leave 61 mm on each side for the frame.

We retained the circular lights and both sets of grips. The new pivot passes through the three hinge barrels 65 mm outboard of the wall centreline. A bevel at the meeting edge removes about 2.7 mm across the 65 mm timber. The outer casing now reaches the bolt seats and the sill sits below the moving panel. The working leaf height is 2.065 m, 16 mm shorter than before. The glass follows that adjustment.

The plan supports the arrangement and opening direction. The panel sections, light height, hardware and clearances remain estimates. The separate Boat Deck entrance needs its own comparison.

## Test both sides

Run `node viewer/check-510.mjs` on the exported ship. Each of the eight leaves is compared with fixed geometry at 181 positions, including the casing, skirting, jamb and sill. The test allows for movement between half-degree samples and requires 5 mm of reserve against the structure. A separate bound on the reach of every vertex gives at least 3.99 mm between opposing leaves, even if one opens before the other.

Across the forward and aft pairs the test passed 1,448 positions and 72 walks. Walks cover both directions, three tracks through each opening and speeds of 1×, 3× and 6×. Seated and standing viewpoints both select the forward pair from the port boarding space.
