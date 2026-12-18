# Study 313 · Testing the C Deck accommodation and screen together

![C Deck forward block with trial furniture, door centres and lights](plan-313.svg)

**The candidate keeps all 100 existing lower bed footprints and places the forward Grand screen at 50.505 m.** It is a two-dimensional trial. The ship still has the earlier screen. Moving just that wall would cut through C-34 and C-35.

## Reading the angled partitions

Use [NARA 5722336](https://catalog.archives.gov/id/5722336), [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg). On the 13,249 × 11,481 sheet take the [309 crop](sprint309.md) at (7690, 9070), 2240 × 1180 pixels. The bow is right in the source and left in the diagram. Retain the 0.9144 m frame pitch and 50 mm aft construction allowance tested against the sills. Keep the distinction between the **46F line at 50.4548 m** and the trial station **50.5048 m**. The allowance is much smaller than the uncertainty in the absolute datum.

The passage edges delimit groups seven frames long. At the last port group, columns roughly 804, 709, 690, 655 and 534 show the forward wall, the elbow, the shell end of the slant, the bath wall and the next passage. Relative to the 270-pixel group these correspond to offsets of 0, 2.46, 2.96, 3.86 and 7 frames. Try 0, 2½, 3, 4 and 7. This lets C-34 reach the shell past C-36. Repeat the arrangement on both hands as a working hypothesis, preserving the [tandem principle in Figure 109](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/94b-PlanOfStateroomsOnCDeck-ForwardOfGrandEntrance.jpg). Actual slopes and bay widths vary. The [Love Collection plan](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) provides the additional light controls discussed in 309.

Inspect the opposite side at full-image (7830, 9947), 860 × 295 pixels. Test these alternatives in the [101-opening schedule](spaces/thresholds313.csv).

* C-35 reaches the shell between C-37 and C-39. The swing near local (510, 61) favours X485 between C-35 and the bath. A second swing near (420, 112) suggests communication with C-39. That possible extra leaf remains unassigned.
* X487 faces aft towards a transverse branch. X494 opens on its inboard side. X349 moves between the offices, following the swing at approximately (236, 204). Treat the dashed line in front of Enquiry as unresolved. The public counter and any staff gate need another reading.
* C-38 and the port bath also move aft. The port bath faces the hall. The sitting rooms start at 29F and face side alleys. The trial keeps the connection to each bedroom, pending checks against the fireplaces and the partition at 21F.

## What fits

Run `python3 plan/layout313.py` after a normal ship export. The [solver](../plan/layout313.py) checks the tables and diagram. Use `--write` only to regenerate the trial. Its room outlines and furniture positions are separate from the live atlas.

1. The five passage centres are 20.7868, 28.1020, 35.4172, 42.7324 and 50.0476 m. All 61 [side lights](spaces/lights313.csv) between stations 18 and 73 have a candidate bay. The least longitudinal margin beyond a 50 mm half-wall and 84 mm sill projection is **11.1 mm**. That is a tight construction fit. It says nothing about curtains, heights or finish. The 65.60 m light falls in the unassigned port recess.
2. A nominal 860 mm doorway through a 914.4 mm crossing would leave only 27.2 mm to either wall centre. Test **780 mm** clear branch openings and a **1.14 m** opening at each Grand screen end. The least overlap reserve is 67.2 mm to the wall centre, only 17.2 mm past the lining. X448, X451, X468, X490 and X492 move sideways to clear adjacent corners. X430 shifts 50 mm inboard to keep the loose seat. None of these offsets proves a historic jamb width.
3. The packing pass permits quarter turns and retains the original plan sizes. It reserves door travel on both faces and checks a 520 mm square at each entrance. It places **317 of 319** footprints in 80 furnished areas. The two 800 mm shelves behind X464 and X488 do not fit those door allowances. Test an overhead shelf or alternate face. The method checks a point beside each of the 100 ground-level beds using 100 mm grid steps. It does not assess folded berths, wardrobe doors or a passenger's headroom.
4. All 101 openings meet two wall segments. Across 114 polygons the local graph reaches 104, leaving nine unassigned L marks and the C-46 recess. There are 469 clear pairs of approaches within rooms and passages using axis-aligned segments. These are local tests with doors open. The side strips beside the Grand reserve circulation only. The stair, lift bank and through routes across the entrance are outside the trial.

## Before applying the fit

Check actual door handing and adjacent swings, the central baths and fan casing, locker fronts and the stepped side lining at 34.25 and 59.75 m. The test holds the first uptake clear and uses a provisional equal pitch for the five inboard singles on each side. The forecastle-side face at 15.24 m remains unchanged. The 21F boundary still needs a return into the next sanitary group. Check every fitted wall against floor and deckhead, then test closed leaves and the existing aft routes before replacing the active geometry.
