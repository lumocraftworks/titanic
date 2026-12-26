# Study 496 · Two rows of rooms outside the F Deck alleys

[Stand at the forward port door](https://rmstitanic.app/explore/?start=FD496). Turn aft into the alley and take the first passage to port. It ends at a side light. The doorway on the after side leads to a [small cabin with a washstand](https://rmstitanic.app/explore/?start=PERM134). [Compare the starboard entrance](https://rmstitanic.app/explore/?start=FNECK496), which faces the passage.

![F Deck middle and outer ranges with model room numbers, handings, berths and lights](plan-496.svg)

## Why the passages moved

[Study 493](sprint493.md) compared seven ways to register the [F plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf). All put the three outer cross passages farther forward than the earlier equal bays. Use the upper returns in [study 310](sprint310.md) and the 36 in frame spacing in the [1911 hull description](https://www.encyclopedia-titanica.org/building-of-the-hulls.html). From the [D opening](sprint333.md) at 22.1764 m, count 1½, 6½ and 11½ pitches aft. This puts the centres at **23.548, 28.120 and 32.692 m**. The first connects to the passage ahead of the fans. The other two continue opposite the branches in [study 492](sprint492.md). [Study 497](sprint497.md) checks the 17 openings in the outer lining.

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) locates third-class accommodation here. The [plan collection](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) cautions about distinguishing the two ships. The detailed arrangement remains a comparison. In particular, read 4, 6 and 10 as printed marks until a separate cabin schedule or drawing resolves their significance.

## Doors and held spaces

The [room and door crosswalk](spaces/cabins496.csv) retains R36-258 through 281 and the existing assembly slots. The numbers identify parts of the model. They do not identify Titanic ticket assignments. Within each hand the second slot now serves a middle cabin. The fourth serves a longer outer room. The row boundaries are 6.07, 8.17 and 11.47 m from centre, stepping to 12.34 m in the outer range at 27.6628 m. The axial walks remain 5.35 m from centre. The new clear width between the alley linings is 1.046 m.

* **D end.** Render the comparison sheet 13,200 pixels wide. Crop 260 × 1300 pixels from (9950, 125), bow right. Between columns 90 and 194 the small cell has a swing toward the port alley near row 280. Across the ship the corresponding entry is near row 1027 on the branch side. The width depends on which edge of the stepped division is read. Fit only the 914 mm aft of D and hold both rooms empty. Do not add a door through D to the two unresolved outer ends.
* **E end.** The projected upper return at 37.7212 m lies one pitch forward of the model’s solid E boundary. Use that interval for a provisional fourth turn centred at 38.1784 m. This keeps access to the terminal rooms without piercing the [solid division](sprint329.md). The hatched port compartment R36-269 has an operable trial door. It has no beds or connecting stair. Its purpose and approach need further evidence.
* **Room fittings.** The [period account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) and [brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) support the tiered type. In the two-frame cells only 1.7548 m remains between the end linings. Turn the 1.95 m double stacks across the ship with their pillows inboard. The two long outer rooms also carry a fore-and-aft stack with its head forward. Keep the raised guards on the aisle faces. Fit twelve provisional tank washstands on the outboard walls of the middle cabins. The earlier trial placed one stand in every room. There is no proof of plumbing at those individual locations.

The 21 furnished spaces show **42 double stacks, or 84 places**. The [earlier trial](sprint134.md) showed 96. This is a model comparison. It leaves the historical capacity and bed distribution open.

## Recheck against the export

Run `node viewer/check-134.mjs` for 43,356 enclosure and hull probes in the 24 spaces. The first pass exposed missing transverse walls immediately ahead of the two long outer rooms at 24.0052 m. Both are now closed. The minimum sampled hull margin was 285 mm. At the short starboard entrance check the underside of the lintel and the ceiling on both sides.

Run `node viewer/check-496.mjs` to match every door to its assembly, recover the 84 tier fronts, guards and heads, test the bowls, taps and mirror sightlines, then return through each opening at 1×, 3× and 6×, both eye heights and 20, 30 and 60 Hz. The 432 returns exercise 1,728 target selections and 69,120 samples during door motion. Checks 36, 97 and 101 verify route connections. Check 474 compares the moving hardware with exported fittings. Check 492 now includes the fourth turn in its 324 returns.
