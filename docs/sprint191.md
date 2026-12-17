# Study 191 · The second place in C-113 and C-120

## Match the crossing before reading the cabin number

On [court exhibit 14b](https://catalog.archives.gov/id/5722336) each room carries a **2**. Crop 640 × 600 pixels at (6450, 9360) from the [13,249 × 11,481 scan](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg). Bow is right, port is up. Find the transverse passage between columns 363 and 407. The two centreline rooms immediately aft of it have a bath bank beyond them, then the passage in front of the gentlemen’s lavatory and stewards’ pantry. The rooms forward of the crossing have their own bath bank toward the bow.

Compare [The Shipbuilder, midsummer 1911, p. 86, figure 92](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/86-PlanOfSuiteRoomsOnCDeck.jpg). Use the 1000 × 607 reproduction. The analogous crossing falls between columns 500 and 520. Follow the same two bath banks, gentlemen’s lavatory and pantry. In the centre rooms the longitudinal rectangles marked **1** and **3** occupy opposite sides of the aisle. In the same drawing an upper is indicated elsewhere by **2** sharing the lower footprint, for example in the outer row of inner rooms above the baths.

| Position relative to crossing | Exhibit 14b | Figure 92 | Change |
| --- | --- | --- | --- |
| Aft, port | C-120 | C-114 | Two lower beds |
| Aft, starboard | C-113 | C-115 | Two lower beds |
| Forward, port | C-118 | C-112 | Comparison only |
| Forward, starboard | C-111 | C-113 | Comparison only |

The numbers changed between drawings. In particular, the printed C-120 in figure 92 lies in a different row. The period drawing supports the paired lower arrangement by position. The exhibit supports the capacity. They do not establish an exact as-fitted furniture plan for Titanic. The [deck-plan key](https://www.encyclopedia-titanica.org/deck-plan-key.html) treats extra Pullmans separately. Neither room is in its optional list. Do not count a third berth. Retain the existing fittings in C-111 and C-118 until their separate upper provision and footprint have been checked.

## Trial fit and evidence limits

Replace the two sofas from [study 187](sprint187.md) with 1.97 × 0.79 m lower beds. The inner beds remain 1.97 × 0.84 m. The clear width between footprints is 1.22 m. The new centre lines are 2.555 m to either side, leaving 50 mm to the wall face. Move each chair aft 110 mm to clear the new frame by 40 mm. The [heater positions](sprint187.md) remain unchanged.

* **Longitudinal position.** The corresponding 1911 beds lie close to the after partition and the dressing table is between them. Preserve the two estimated [bath doors](sprint120.md) and their sweeps pending better evidence. The model beds start 100 mm from the forward partition centreline and leave the after strip for the return to the bath. This displacement and the absence of a separate dressing table remain unresolved.
* **Pillows and fittings.** The numerals do not determine pillow direction. The centreline heads remain aft in C-113 and forward in C-120. Reverse the two outboard heads so each new [reading group](sprint117.md) faces the occupied side of its frame. The widened 880 mm head field clears the basket straps and button. The lamp, bell, wire basket and mouldings are comparative. No source locates these four pillows individually.
* **Basins.** Keep the two [comparative washstands](sprint67.md), outboard in C-113 and inboard in C-120. The 1911 drawing provides no basis for assigning a second basin to either room. The neighbouring baths and the dressing-table symbols do not prove private plumbing or these specific basin positions.

## Why the four optional sofas need a new registration

The [C Deck key](https://www.encyclopedia-titanica.org/deck-plan-key.html) allows an extra sofa berth in C-40, C-42, C-44 and C-46. [Figures 107 and 108](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html) illustrate upholstered seating opposite single beds on A and B. [Figure 106](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/94b-PlanOfStateroomsOnCDeck-ForwardOfGrandEntrance.jpg) shows a quite different port frontage around the entrance. Its cabin numbers cannot locate these four sofas.

On exhibit 14b crop 650 × 1100 pixels at (7730, 9070). The fore entrances of C-40 and C-42 are at column 457 opposite C-38 and the bath, facing a short passage ending at the L mark. C-44 and C-46 open at column 275 to the other short passage. The model currently assigns all four to the second passage. The inner rooms extend aft beyond their outboard neighbours by approximately 35 and 32 pixels respectively. The two passage ends and these setbacks require a new trace.

As a diagnostic, use the model lining reference of 13.24 m at row 30 and the centreline at row 598. The partition at row 158 would then lie 10.26 m off centre and the inner return at row 262 about 7.83 m. The corresponding model divisions are 11.31 and 9.38 m. Do not transfer that scale directly to stations. Between C-62 at column 130 and the forward wall of C-38 near column 615 the current 8.26 m interval gives about 17 mm per pixel, versus 23 mm across the beam. Reconcile the Grand, adjacent bathrooms and hull lights before shifting either corridor.

With the present beds and a 50 mm stand-off from the opposite lining, a repeated 1.78 × 0.66 m sofa would leave 337 mm in C-40/42 and 380 mm in C-44/46. Both are below the 420 mm walking diameter even before the basin and door sweep. The longest available end gaps are 410 and 60 mm. No sofa or alternate entrance was added to these four rooms. The calculation excludes this particular repeated fit only.

## Inspection

Run `node viewer/check-191.mjs` after refreshing the cabin schedules and return ledgers. On the new export 56 mesh probes checked the four bed frames, pillows, reading groups and two washstands. Sampling 1,416 exported leaf and hardware vertices on each entrance at one-degree intervals through the opening arc gave a minimum 38 mm projected clearance to the new bed footprint. All 30 fixture returns passed at 1×, 3× and 6×. Repeat check 187 for the passage, outer panel fields, heater access, wardrobes and bath returns.

Open PAIR191 at the bath end to compare both beds. In C-113 look toward the forward starboard head from x 1.49 m at station 93.57 m. In C-120 face aft to port from x −1.49 m at station 93.14 m.

![C-113 paired bed trial](views/review193/193-PAIR191.jpg)
