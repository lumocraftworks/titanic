# Study 539 · The turbine escape and the spiral above the kitchen

[Inspect the turbine room](https://rmstitanic.app/explore/?start=TUR) or [try the cutaway](https://rmstitanic.app/explore/?start=TURBINEEXIT). The witnesses describe a climb from this room. A promising spiral in the plans stops at the kitchen level. This diagram records the earlier model. [Study 565](sprint565.md) fits a separate ladder below it and a door to the electrical store. The exit onto the working passage remains uncertain.

![The printed E plan beside the fitted arrangement, with a section separating the upper spiral from the missing lower climb](plan-539.svg)

## Two journeys through the casing

[Edward Wilding, questions 19919–22](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), distinguishes boiler-room air trunks, the engine skylight and the turbine ladders at the base of the fourth funnel. [The examination of Thomas Ranger, 3989–91 and 4170–71](https://www.titanicinquiry.org/BOTInq/BOTInq05Ranger01.php), identifies the electrical store aft of the casing and a ladder up the after funnel. [Frederick Scott, 5718–21](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php), travelled from the turbine room along the working alley to the [shaft escape](sprint540.md). His [station near the forward starboard door](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott01.php) does not locate the ladder.

Open [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [National Archives 5722336](https://catalog.archives.gov/id/5722336) at 13,249 × 11,481 pixels. Bow right. Crop 995 × 1,240 from (4040,2550). In profile the broken zigzag is just aft of L. L and M near local columns 827 and 114 give about 41 px/m for the [57 ft interval](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php). Columns 760–826 suggest stations 141.05–142.7 m aft of the forecastle break. **The lowest turn at row 713 aligns with the D floor above the electrical store.** The E floor is another 110 pixels lower.

On the same sheet look for a spiral at the forward port corner of the casing. Full-image centres are approximately (4841,4845) on Boat, (4843,6394) on A, (4823,7988) on B and (4822,9565) on C. Boat shows a swing out to port. On B it meets the galley. On C it adjoins C-146. On [1911 Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) crop 760 × 495 from (3530,3160) on the 11,120 px scan. The symbol opens into the kitchen beside the bakehouse on D.

The [culinary account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) supports the restaurant service spiral between D and B. The [plan registrations](sprint275.md) place it near 140.53–140.74 m. The [fitted X499](sprint24.md#restaurant-spiral) uses 139.17 m. The profile registration differs again. Check final kitchen revisions and the possibility that the same stair continued above B before adding another spiral. None of these symbols establishes where the turbine crew emerged on E.

## A door into a store

On Plate IV crop 1,050 × 794 from (2820,4240). Port above. With L and M at columns 924 and 248, use station 141.0484 + (924 − column) × 17.3736 / 676. Take row 578 as centreline with the same pitch across the ship. The casing spans roughly stations 142.08–146.39 m. A swing near (716,495) opens into the electrical store about 2.13 m to port. No onward swing is clear on the port side of that store. The small door at column 585 belongs to the fan store.

On the [comparative E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) rendered 13,000 px wide, crop 1,240 × 510 from (3230,320). A possible double swing near (744,327) lies about 3.2 m to port at station 145.8 m using the [K–L scale](sprint151.md). This mark is unclear on Plate IV. The plans may have a common origin. The cooks and wash spaces appear outboard of the alley. In the [current fit](sprint180.md) they intervene between casing and alley. A door here would enter the wash bay. The [wider casing on F](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) and [transverse machinery section](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/51-SectionThroughTurbineRoom.jpg) also constrain any landing below.

## Four lower flight trials before the refit

Coordinates are in metres, x positive to starboard. Each 700 × 800 mm rectangle uses 255 points at 50 mm spacing. Rays start 230 mm above the engine walk. In the study 539 export, every trial ended against the model plate at −10.874 m or encountered machinery first. None had a walkable E point.

| Trial centre x, station | Clear engine-floor positions | Rays reaching plate first |
|---|---:|---:|
| 0, 142.55 · shared projection | 255 | 255 |
| −1, 142.05 · [earlier flight](sprint385.md) | 255 | 255 |
| −2.10, 141.90 · spiral projection | 255 | 102 |
| −2.10, 145.77 · possible side door | 0 | 192 |

* All 9,718 columns between stations 142.10 and 146.35 m within 2.8 m of centre hit the plate. Only 3,864 reached it first. Across the profile projection all 3,729 columns also met B and A deck geometry and two higher bands.
* All 642 lateral rays at 250, 1,150 and 1,650 mm above the E approach hit walls. Of these, 624 first hit the lining at 3.283 m from centre.
* Aft toward the store, 435 rays across a 700 mm strip hit both the wall at station 146.803 m and shelves beginning at 146.940 m. From inside the store only the X1213 leaf intervenes on the tested line toward the alley. Its fitted position cannot verify a through route.

## Rechecking the same points after study 565

Run `node viewer/check-539.mjs` against the new export. The four original engine-floor trials still give the table above. The E landing now covers all 255 samples above the possible side door trial. The wash bay wall remains intact.

The new aperture at station 143.23 m removes the plate from 374 of the 9,718 columns. Of the remaining 9,344, exactly 3,490 reach the plate first. The upper deck bands still cross the full 3,729-point projection. All 642 lateral rays still meet lining, including 624 at 3.283 m off centre. The 435 rays toward the store now meet the closed X1862 leaf without hitting the wall or shelving. [Check 565](sprint565.md) tests the return walk.

Keep the [X314 cutaway](sprint532.md) separate from walking geometry. Seek a Titanic revision showing the port doorway and a grating section through L. Refit the working alley and adjacent crew rooms together before trying the exit again.
