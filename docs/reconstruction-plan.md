# RMS Titanic reconstruction plan

The unit of review is a named space, component or route. A sprint is a batch of work. Finishing the batch does not certify its rooms.

## What we can count

Open the [live register](https://rmstitanic.app/explore/?review) or use the [deck summary](spaces/decks230.csv) and [individual records](spaces/progress69.csv). The six [acceptance checks](sprint69.md) cover location, enclosure, access, furnishing, detail and verification. Count only explicit passes. Keep the atlas and fitted room groups separate because one can contain the other. Uninventoried closets and other subdivisions may still exist.

At study 230, 959 atlas reservations and 480 fitted entries had 136 location passes, 507 enclosure passes and no final sign-offs. A working route can still lack evidence for historical access. Progress on hardware does not certify the room.

## How we select work

1. Reproduce visitor reports first. Record the build, viewpoint, direction and whether the required models loaded.
2. Review the [access queue](spaces/queue230.csv) in adjoining groups. After [study 239](sprint239.md), the queue contains 40 reservations without recorded walking area, 12 without a clear sample, eight with a separate route sample and the pool basin. Test against current geometry before altering an opening. Some areas should remain closed. Use the [unmatched marker points](spaces/exceptions69.csv) as evidence leads, never as a count of missing doors.
3. Register adjacent spaces on the same sheet. Check each side independently. Record the plan or photograph, alignment controls, conflicting measurements and what could resolve them. Distinguish Titanic evidence, sister-ship comparisons and inference.
4. Inspect the built geometry at both eye heights and walk back from each entrance. Verify moving leaves, adjoining barriers and both directions on stairs and ladders. Keep a separate list of operational issues and historical questions.
5. Link the study and checks in the signed commit. Rebuild and check the existing performance limits. Verify the live revision, model responses and representative walks. Record formal decisions in [the review ledger](spaces/reviews69.csv) only when the evidence supports them.

## Current work and next checks

| Work | Delivered | Next decision and evidence needed |
| --- | --- | --- |
| [Movement](sprint229.md) | Checked machinery bases and screened collision boxes | Inspect offset approaches and obtain a height profile before relaxing another obstruction |
| [Access](sprint230.md) | Three-speed route replays, door approaches and automatic transition checks | Trace D007 from a confirmed landing, compare adjacent D Deck reservations against the plan and trace the two wardrobe door approaches on B Deck |
| [Cabins](sprint231.md) | Registered two bath layouts and fitted joinery | Fit C092, C094, C095, C134, C136 and C137 together and test bath access without moving a conflict into the next cabin |
| [Staircases](sprint232.md) | Compared forward widths and inspected both sets of railings | Find a dimensioned section identifying the ends of the 16 ft line at A033 before changing the span |

Run `python3 plan/check69.py` and `python3 plan/review230.py` to check the register and its summaries. Regenerate with `python3 plan/review230.py --write` after reviewing register changes. Prioritize the next group by visitor impact, continuous route coverage and availability of evidence. Carry unresolved measurements forward explicitly.

## Review after studies 233–236

| Area | Evidence now available | Open decision |
| --- | --- | --- |
| [Windows](sprint233.md) | [Grouped register](spaces/windows233.csv), two-sided profile and through-view checks | [Study 241](sprint241.md) tests the nine forward entrance arches. [Study 250](sprint250.md) and [study 251](sprint251.md) bring the total to 1,186 through ports. [Study 255](sprint255.md) brings this to 1,190 among 1,207 candidates after excluding two load lines and a filled symbol. [Study 259](sprint259.md) and [study 260](sprint260.md) bring the total to 1,199. [Study 263](sprint263.md) and [study 264](sprint264.md) bring this to 1,203. Resolve [four D Deck lining conflicts](spaces/ports237.csv). Review the ten B partitions separately. [Study 267](sprint267.md) and [study 268](sprint268.md) retire the four speculative A Deck service frames and reopen the port walk. |
| [Hull](sprint234.md) | Matched views and measured plate continuity across both wells | Inspect oblique views at other distances and retain deliberate plate seams and drain openings. |
| [Cabins](sprint235.md) | Two fits against a wider plan crop | [Study 253](sprint253.md) repositions the crossings through C-31. [Study 257](sprint257.md) tests the C-32 and C-33 crossing and locker returns. [Study 261](sprint261.md) reconnects C-34 through C-37. [Study 265](sprint265.md) refits the C-38 branch. |
| [Cafés and smoking room](sprint236.md) | Furniture, grate, doorway and return checks | Resolve exact seating positions, mantel carvings and revolving door motion. |

No complete-room sign-off follows from these component checks. The [access queue](spaces/queue230.csv) remains open.

## Next placement checks after study 283

1. The [forward Grand](sprint274.md) and [curved gallery](sprint281.md) now have connected return walks. Check the A Deck cabin approaches and the service bank forward of the lifts.
2. Keep the four disputed D Deck ports on hold. The [saloon furniture](sprint279.md) and [second-class dining study](sprint283.md) expose a separate conflict at the hatch trunks. Confirm the B and C Deck limits before revising the serving doors and spiral.
3. Resolve the last two B Deck conflicts at 49.10 m by tracing the entire forward cabin branch. The [after bank](sprint280.md) now has an opening on each side at 118.50 m. Check the two [wardrobe returns](spaces/turns230.csv) against adjoining cabin doors.
4. Check the 60 [access reviews](spaces/queue230.csv) against the actual compartment use. The [mess, pantry and chair store](sprint282.md) have tested entrances. Their contents still need study. Keep the [deck file limits](sprint272.md) in force.

## Placement checks after studies 284–288

* [B Deck](sprint284.md) has no remaining partition conflicts in the window register. Ten old B marks are retired. Keep the original IDs and check new work from both sides. The [wardrobe doors](sprint285.md) now open from the cabins. All 996 walkable leaves passed six approaches each. The two tight returns cleared, with 111 short straight approaches still worth checking.
* Start the next accommodation group with the [A Deck trace](sprint286.md). Keep room use, window assignment and furniture certainty separate. Verify jambs, adjacent deckheads, access to both alleys and the stair approaches before fitting the cabins.
* [D Deck](sprint288.md) has 81 clear lights in the 85-light hospital and service survey. Keep four openings near the hatch and pantry blocked until the trunk alignment is resolved. Check the forward passage against the Grand and the porthole rows.
* Both [F dining slides](sprint287.md) work. The outstanding fore-and-aft registration of H still needs a common datum. Trace the starboard service routes before changing any egress. The [access queue](spaces/queue230.csv) still has 60 reviews, including spaces without a confirmed walking area.

## Placement checks after studies 289–295

1. Begin at [the starboard E Deck lift approach](sprint294.md). Check X1137 at the front of the lift bank against the floor and decks above. Preserve the working aft bypass until a visitor can cross the new route in both directions. The upward arrow stays near the lift centre. Trace the separate port descent before fitting E-26 and E-27.
2. Test [the D Deck reception stair](sprint292.md) separately from the upper flights. Reconcile the long foot on the White Star plan with the frame-based estimate, overhead opening and piano. Correct the D forward floor and E passage ceiling together before adding [the 49 numbered rooms](sprint291.md). Resolve why the inquiry gives 50. Keep X1226 closed until the passage has a walkable floor.
3. The [A Deck cabin house](sprint289.md) contains 34 walkable volumes. Start furniture trials with [A-5, A-8, A-23 and A-27](sprint293.md). Resolve the length of A-1 and A-2 before fitting beds. Keep the 14 entry conflicts in view. The [port promenade](sprint295.md) now runs right up to the casing. Preserve the inside gallery to starboard.
4. Continue the [F Deck service route audit](sprint290.md). Trial replacement stairs before closing either disputed bulkhead route. Check the four D Deck hatch and pantry lights on the same longitudinal controls.
5. The survey reaches 848 of 960 broad records in the main route group. Another eight have separate samples and 57 are voids. The other 47 include the pool and a stair flight. A sample shows a reachable point, and does not certify every doorway or the historical fit. Keep [measured asset limits](sprint272.md) in force. Assess the shell's Linux gzip size before adding more fixed details.

## Delivery and forward access after studies 296–299

* [The hosted shell](sprint296.md) now uses 4.43 MiB of the 9 MiB Linux gzip allowance on the [first published build](https://github.com/lumocraftworks/titanic/actions/runs/50220963402). Its decoded size and triangles still count in full. Keep checking every export against both limits.
* Try **Forward Grand · D Deck lamps** and pass the lamp on either side. [Study 297](sprint297.md) fits the projected foot and both upper returns. From **Forward Grand · E Deck**, take the starboard passage forward to the lifts. [Study 298](sprint298.md) separates the straight ascent from the port descent. The lift approach is walkable. The cars do not operate.
* [The D Deck cross passage](sprint299.md) connects the two alleys and the racquets stair. The individual cabins still need partitions and doors. The shared floor and ceiling have been checked against both routes.
* The new survey places 850 of 961 broad records in the main group, eight in separate samples and 57 in voids. Of the remaining 46, 40 lack a walking area and four lack a clear sample. The pool basin and a flight account for the last two. The [priority list](spaces/queue230.csv) has 52 reviews. Of 1,942 access markers, 485 still lack a sample within 35 cm. A walk near a marker does not establish a doorway.
* Next test independent routes to the two port service compartments on F. Keep X151 and X153 until proving access with both crossings excluded. Check the registration of C and B relative to the Grand and distinguish second-class landings from the missing D passages aft.

## Which routes can we rely on after 300–303?

* [Two new port stairs](sprint300.md) keep the linen and staff areas reachable without X151 or X153. Both disputed crossings remain in the geometry pending reconciliation of the original bulkhead schedule. The [starboard study](sprint303.md) separates the pool entrance from the two watertight positions. Preserve the swimming and cooling room walks during any correction.
* [Aft D](sprint301.md) needs actual alley floors and two open returns. A nearby stair turn can create a misleading sample. On the [forward Grand](sprint302.md), resolve the wall heads and divided flights independently of the forward C wall’s position relative to cabin entrances.
* The main network still reaches 850 broad records. The two stairs make existing spaces independently accessible. The survey has 484 unmatched access markers and 52 priority reviews.

## Where to inspect after studies 304–312

1. Search for **Forward Grand** on B and C. [Divided stairs](sprint304.md) and the C wall heads are fitted. [The C registration study](sprint309.md) puts the forward screen near 50.455 m, about 2.45 m aft of the current line. Move the screen, cabin fronts, partitions and furniture as one group after testing the [101 affected access records](spaces/branches309.csv). Moving just the screen would break the cabin entrances.
2. Try **BATH305**. [The inner sliding plate and pool door](sprint305.md) operate independently. The outer watertight position remains blocked. [Study 310](sprint310.md) places the upper F division near 54.18 m, roughly 1.83 m forward of the fitted station. Test the stepped bulkhead and bath arrangement together. Check the shampoo slab and the slide’s parking space before opening the second route.
3. Use **AFTER306** to follow [the second-class alleys](sprint306.md) behind the stair and cross between hatches 5 and 6. The [six side passages](sprint307.md) now have [walkable floors and splayed window openings](sprint308.md). Eight accommodation areas remain closed. Reconcile the competing room counts, the position of No. 4 hatch and the possible closures at the forward pair.
4. Use **FOREPEAKD** at the C scuttle. [Study 311](sprint311.md) adds a D landing between the C and E stores. The exact ladder positions, space beyond the landing and descent to the tank top are unresolved.
5. [Trace the two tunnel escapes](sprint312.md) by compartment. Both existing proposals share an E Deck endpoint. The escape to the steering house from the aftermost tunnel needs its own survey with the door at O closed.

### Reading the survey

The main group reached **859 of 975** broad records. Eight more have separate samples and 57 are voids. Of the remaining 51, 45 lack a walking area and four lack a clear sample. The pool basin and a flight account for the last two.

The [priority queue](spaces/queue230.csv) grew from 52 to 57. D001, D049 and D050 joined the main group. D054 lost a misleading sample at a stair turn. D086 and D093–D098 now expose seven unwalked reservations that were previously grouped with other spaces. Ten newly reachable records and one corrected false positive give nine net additions to the main group. Of 1,957 markers, 483 remain unmatched within 35 cm.

## Where to inspect after studies 313–315

1. Compare [the C Deck trial](sprint313.md) to the current C017 entrance. The drawing moves the screen with adjoining walls and furniture. The viewer keeps the earlier registration until the shelves, returns and moving doors have been tested in three dimensions.
2. Enter **BATH305**. The [F Deck refit](sprint314.md) moves the upper starboard division and the inboard sliding gear. Use the pool door separately. The second outer crossing remains closed.
3. Start at **TAILEXIT**. [The after tunnel cutaway](sprint315.md) now arrives beside the steering machinery. **SHAFTEXIT** in the adjacent compartment still reaches E. Both are illustrative transfers. Neither establishes the precise physical route.

## Studies 316–321

Start at **DBATH316** to try the four forward bathrooms and adjacent lavatory. From **LANE320P1** check a side light and follow the passage back to the port alley. [Study 316](sprint316.md) and [study 320](sprint320.md) distinguish functioning doors from marks for future doors. The [bath control projection](sprint317.md) lands in an E Deck cabin bay. Its actual control position is unknown. The [C Deck furniture and screen trial](sprint319.md) remains a separate comparison.

[Hatch inspection](sprint318.md) establishes where a visitor can approach the coamings. It gives no permission to pass through a closed cover. See the [cold store study](sprint321.md) for the lower service approach.

The main group now includes 870 of 993 records. The [priority list](spaces/queue230.csv) has 64 entries. Of 1,993 markers, 500 lack a sample within 35 cm. New room divisions and tentative door marks can increase that total even when a route opens.

## Studies 322–330

* Try **ELECTRIC322** and **BATH327** on F Deck. The [side passage](sprint322.md) now continues through [the outer sliding door](sprint327.md) to the swimming bath entrance. On port, [two divisions remain solid](sprint329.md). Use the separate service stairs instead.
* Compare the [C Deck trial](sprint323.md) from the research archive. Switch locker heights and check the changing sight lines. The alternate cabins stay outside the main walk until their adjoining spaces and services can be reconciled.
* Try the [bath fittings](sprint324.md) at **DBATH316**, then visit [D-42 through D-50](sprint326.md) along the two inner alleys. **DROOM326** starts opposite D-46.
* Visit **PANTRY325** behind the A Deck lounge and approach [the stewards’ landing](sprint325.md). On B, compare [the tank and locker boundaries](sprint328.md) at **LOCKERS328** to [the side lockers](sprint330.md) at **PORT330**.

The main route group includes 887 of 1,013 records. The survey flags 61 priority spaces and 503 of 2,012 access marks without a sample within 35 cm. The 1,052 tested leaves include the two independent sliding doors at the baths. The separate C Deck trial adds no rooms or doors to these totals.

## Studies 331–335

The [six forward side passages](sprint331.md) now serve all 24 first-class cabins from D-14 to D-37. Try **D14** or **D37** and compare the [berths, washstands and short returns](sprint332.md). The four cabins against reception are shorter than the Love registration suggests. [Study 334](sprint334.md) tests a different end wall and records where support runs out.

From **DPORT333**, operate the [port slide through D bulkhead](sprint333.md) on F Deck. The proposed aft mounting clears the cabin return. Its hand and control location still need yard evidence.

Use **TAILEXIT** to inspect the after tunnel. The [section through the peak tank and cargo hold](sprint335.md) explains why the illustrative transfer to the steering flat cannot yet be replaced with a walk through the hull.

The survey now places 911 of 1,031 atlas records in the main group, with 55 priority reviews and 480 of 2,013 marks beyond 35 cm from a survey sample. The 24 newly accessible rooms retain the printed entry IDs. There are 1,076 tested walkable leaves. None of those counts alone establishes historical completeness.

## Study 336 · The C Deck comparison

Open [the extended trial](sprint336.md) from the archive. Check the forward Grand landing and the three lift gates, then trace the C-35 to C-39 communication. The trial can be loaded separately while the adjoining rooms and services are checked against the main ship.

## Studies 338 and 339

Visit **CARGO338** to check [the aft end of No. 6](sprint338.md) against the court profile. The flat above the possible escape stays closed. **TAILEXIT** still uses the cutaway. Use **W27** to compare [the optimized window jambs](sprint339.md) at seated and standing eye height. All 170 fitted cabin lights stay in the shell.

## D Deck reception, the tunnel and the C Deck suites

From **DARCH337**, walk the [entrance arches](sprint337.md) and inspect the fitted boundary behind D-34 to D-37. From **PEAK340**, walk [toward the sealed peak](sprint340.md). The survey's After sample now falls at 199.3 m. The ladder foot remains at 199.6 m. The [shaft crossing tests](sprint343.md) found no route that fits without altering the walkway. The last part of the climb still needs evidence.

In the [C Deck trial](sprint344.md), try both routes from a sitting room through a bedroom and bath lobby. Keep the comparison separate while fitting centres and existing room starts disagree. The [panel](sprint341.md) and [watch quarters](sprint342.md) checks cover permanent geometry and regional delivery independently.

## Comparing cabins and tracing the stairs

* Compare [the baths and branch passages](sprint348.md) and [cabins beside the casing](sprint352.md) in the C Deck research viewer. The two old gangway estimates at 57.1 m now carry review marks in the ship atlas.
* On D Deck, start at **LANE320S3** for [the third-berth lining fit](sprint345.md). From **D41**, check the [offset racquets stair](sprint346.md) down to E. From **AFTER349**, try both [after landing doors](sprint349.md). No door to the steering ladder is implied.
* Use [the atlas checks](sprint351.md) to distinguish separate reservations from breaks in the walking network. The [shell compression comparison](sprint347.md) accounts for the download separately from the decoded mesh.

Use [the paired cabin links](sprint350.md) to compare the [extended C Deck cross passage](sprint356.md) with the main ship. On D Deck, **CROSS353S4** faces along [the forward crossway](sprint353.md) near D-40. The fourteen adjacent entry marks still require interiors. At the stern, **STEER354** shows the [projecting steering enclosure](sprint354.md). The working door side is disputed.

Use [the C Deck transfer audit](sprint358.md) before moving room geometry into the explorer. In particular the C-39 light, upper berth and door cannot be transferred as one rigid group.

## Steering gear and the centre cabins

Use **RUDDER355** for the [stock, tiller and quadrant alignment](sprint355.md). The blade and its paint division stay in place. The published height still needs a datum check. **D38** opens one of the [paired centre cabins](sprint357.md) on the forward crossway. Twelve neighbouring door marks remain for review.

In the [comparison viewer](sprint359.md) inspect both sides of the two changes in lining width. All 83 trial lights now have an owner. That resolves the boundary gaps within the trial. It does not reconcile the 47 ownership changes relative to the main ship.

Open **D12** or **D9** for the [four three-berth cabins](sprint360.md) off the forward D Deck crossway. D-1 through D-8 across the passage still need door and room fits.

Open **D08** and **D01** for the [eight cabins forward of the crossway](sprint361.md). The two outer cabins have folded uppers. Check the forward boundary and the two lights at station 15.30 before extending this row.

Open **PORT362** or **STBD362** at the [covered promenade boundary](sprint362.md). Light ownership is inferred from the room sequence and plan registration. The wall separates the promenade from D-1 through D-8.

Use **DBATH363** or **LADIES363** for the [forward sanitary group](sprint363.md). The service entrance to the trunk and the function of the port recess remain open questions.

Start at **SC364P3** in the [first tandem bank](sprint364.md), then **P2B365** and **P3D365** in the [after cabins and baths](sprint365.md). Check the rear boundary and reconcile the room count before assigning cabin numbers.

Follow **HATCH366** to **RAILS366** on the [forward third-class promenade](sprint366.md). A section and an electrical plan are still needed to check the guard and fitting details.

## D Deck access review, studies 367–370

Walk from **SC367P2** beside [No. 4](sprint367.md) to **PF368** at the [inboard crossing](sprint368.md). The modeled count matches the inquiry’s 38 second-class rooms. Cabin identity, capacity and the inboard fit remain under review. The 1911 table and the 1912 inquiry differ.

Inspect **RETURN369** for the [doorway forward of D-43](sprint369.md). Keep the uptake sealed. Check the upper casing against C-49, C-51, C-56 and C-58 before extending it through C.

Use **PEAK370P** or **PEAK370S** for the [aft third-class cabins and deck survey](sprint370.md). The [point register](spaces/d370.csv) distinguishes route samples from door assemblies and historical evidence. Seek a stern section through the centre enclosure before considering a D ladder stop.

## D Deck occupancy and fittings, studies 371–374

* [Port 2C and the 1911 berth comparison](sprint371.md) brings the current fit to 38 rooms and 110 places. Resolve the 3F doors and the use of starboard 3D before changing the count again.
* [Emergency machinery and the peak ladder](sprint372.md) records all 33 remote markers. Seek the turbine casing ladder section and evidence of a D059 landing.
* [Second-class fittings](sprint373.md) applies the Olympic photographic comparisons. Verify service runs and the arrangements specific to Titanic.
* [Third-class pairs](sprint374.md) connects four rooms beside the ladder screen. Survey the two outboard banks, confirm the hull lining and trace the lavatory entrances.

## Aft streaming and D Deck evidence, studies 375–378

* [Streaming](sprint375.md) splits E, F and G Deck cabin fittings by station, with separate weather and service assets. Check the bridge peak before extending the method to the next region.
* [Second-class 3F entrances](sprint376.md) move inboard. Keep the 118-place alternative separate until the 3F capacity and starboard 3D use are documented.
* [Emergency generators](sprint377.md) follow the transverse machinery section. Seek a ladder section through the turbine casing and a plan of the enclosure beside the steering escape. The four dining and reception divisions are clear passages.
* [Third-class baths](sprint378.md) open into the sanitary passages. Reconcile hull width, the outboard rooms and the divided WC banks before furnishing the six-berth alternatives.

## Bridge streaming, D Deck and B Deck fittings, studies 379–382

* [Bridge streaming](sprint379.md) groups complete beds and other fittings by station. Recheck required geometry and reversals whenever the forward rooms change.
* [Third-class capacity](sprint380.md) separates the D Deck aft comparison from second-class counts. Resolve the outer partition lines, washstands and seventh six-berth room before adopting the trial.
* [Machinery and access](sprint381.md) records a beam conflict at the proposed turbine escape and adds auxiliary generator and exhaust details. D037 and D059 still need documented landings.
* [Single beds](sprint382.md) use the B Deck photograph as a type reference for 24 rooms. Room-specific joinery and spindle counts remain open.

## Amidships and the after accommodation, studies 383–386

* [Streaming](sprint383.md) puts all three regional peaks below 750,000 required triangles. Continue cold-cache testing as fittings are added. Open-room furniture needs a longer view than enclosed cabins.
* [D Deck Section O](sprint384.md) retains eleven rooms and 50 places across two schedules. Find a numbered drawing to assign the seventh six-berth room before shifting the stern partition.
* [Staggered escape](sprint385.md) separates the working alley testimony from the generating flat trial. Find a grating plan, casing exit and deck cuts before opening the route.
* [B Deck fittings](sprint386.md) link new furniture to the room axes. Check the four omitted racks, washstand clearances and cabin-specific joinery against additional photographs.

## Forward singles, Section O and the service stair, studies 387–390

* [B-7 to B-10](sprint387.md) now have comparative washstands. Find a room-specific furniture plan before settling pipe routes, wardrobe position or the dressing table.
* [B Deck panels](sprint388.md) follow the available bed walls. Check the three remaining wardrobe sites against working doors and approaches.
* [Section O](sprint389.md) tests how much area the eleven rooms could occupy. Seek a measured boundary and numbered schedule before moving the partitions.
* [Service stair](sprint390.md) connects the D landing to the starboard staff saloon on C. Resolve pantry and port-side boundaries separately.

## Working stairs and cabin fittings, studies 391–394

* [Port C Deck](sprint391.md) aligns eight cabin fronts and connects the alley to the pantry stair. Trace the adjoining starboard cabins against the same landmarks before moving more partitions.
* [B Deck singles](sprint392.md) tests six operable wardrobes and dressing tables. Check the eight narrower rooms for a documented alternative. Compare opportunities to share identical fixture geometry within the current streaming limits.
* [E Deck sixes](sprint393.md) keeps the working passage open. A numbered plan with a transverse control is needed to resolve the conflict with the linen and sanitary spaces.
* [Saloon entrance](sprint394.md) restores access at the aft Grand lobby. Check the table and sofa arrangement against period inventories and photographs. The doorway is better supported than the seating.

## Shared fixtures and working spaces, studies 395–398

* [Shared fixture register](sprint395.md) records the standard C Deck basin sets and three bath sizes. Next, test the packed B Deck variants. Preserve separately scribed feet, mirrored and low backs, exceptional suites, room visibility and comment face numbers. Evaluate beds, wardrobes and door hardware family by family, measuring compressed bytes and browser costs before extending reuse.
* [Mail clerks and wireless staff](sprint396.md) restores a recessed entrance and three cabin fronts. Keep the exact pantry divisions open for better drawings.
* [Dining stairs](sprint397.md) retains X321 and X322 as rejected ladder leads. Test further proposed routes against physical openings before adding them to the network.
* [Barber shop](sprint398.md) fits two chairs opposite a waiting bench. Seek a dated Titanic interior view or inventory to confirm the basin count, furniture and orientation.

### Studies 399–402

* [B Deck washstands and baths](sprint399.md) share matching components within each download. Measure savings before extending reuse to bedroom furniture.
* [C-123 to C-127](sprint400.md) realigns the cabin and steward doors. Resolve the bath face discrepancy of 1.01 m and recheck C-87 and C-89.
* [Forward starboard passage](sprint401.md) connects two D Deck descents with E Deck. Look for a detail drawing of the doorway at X1744 to settle its swing.
* [Staff dining](sprint402.md) replaces desks and berth-shaped seats in two saloons and revises the barber bench. Seek inventories or photographs for the actual seating arrangement.

### Studies 403–406

* [Shared bed ends](sprint403.md) preserve room positions and surface references. Test the cost of restoring other components in the browser before expanding the set.
* [C-87 and C-89](sprint404.md) move two entrances aft. Fit the paired baths and WC corners between C-89 and C-91, then revisit the interconnecting doors.
* [Forward E Deck gangways](sprint405.md) restore both approaches. The shell doors stay closed pending evidence for their construction and operating arrangements.
* [Narrow single rooms](sprint406.md) gain eight dressing tables. Test the longer B-36 and B-37 side walls for wardrobes before trying shorter rooms.

### Studies 407–410

* [Paired C Deck baths](sprint407.md) open privately from C-89 and C-91. Seek joinery evidence for the WC swings and compare the neighbouring pairs before fitting them.
* [Mirrored wardrobes](sprint408.md) fit B-36 and B-37. Six shorter rooms still need a layout that respects their furniture and door clearances.
* [E Deck gangway compartment](sprint409.md) opens to the starboard approach and has three light returns. Its purpose and the port division remain open.
* [Private cabin connection](sprint410.md) restores the swing between C-87 and C-89. Work back toward C-85 with the berth layouts and plan marks together.

* [C-83 and C-85](sprint411.md) regain paired private baths and a connection aft from C-85. Check the next forward boundary against the original arcs.
* [Six B Deck singles](sprint412.md) now have three fitted arrangements. Seek room-specific joinery and mirror evidence.
* [E-1 to E-4](sprint413.md) open off the starboard alley. Resolve the 1.912 m wall before placing berths.
* [Shipwide reuse](sprint414.md) tracks every streamed geometry file. Refresh both registers after geometry changes. Test Dining25 first, then moving leaves and cross-region machinery with independent interaction and streaming checks.

* [C-81 to C-83](sprint415.md) restores the inboard hinge and corrects the C-81 passage swing. Continue to the C-79 and C-81 baths.
* [E-1 through E-4](sprint416.md) adds the seven lower frames and three upper positions. Seek better evidence for E-1 and the construction of the folded berths.
* [B-9 and B-10](sprint417.md) adds two mirrored wardrobes. The shorter B-7 and B-8 need another layout. The cabin index now counts close-up wardrobes and dressing tables separately from desks.
* [Saloon and cabin downloads](sprint418.md) measures four complete files with lossless mesh compression. Compare any future template sharing against the encoded files, including its decode and memory costs. Lower decks and furnace rooms remain candidates.

* [C-79 and C-81](sprint419.md) have private bathrooms. The smaller sidelights now serve C-79’s bath and WC in that order. Check the next forward pair and seek calibrated opening dimensions.
* [E-3 and E-4 approaches](sprint420.md) clear the straight return test with the revised branch. The step around each bed remains.
* [B-7 and B-8](sprint421.md) have mirrored wardrobes. The open door occupies part of the aisle. Dressing tables remain unresolved.
* [Cabin mirror sightlines](sprint422.md) account for full-height forward and amidships B partitions. Test further decks against their own wall and door schedules before extending the screen.

* [Seven missing C Deck tubs](sprint423.md) fit the stepped sanitary partitions. C-75 and C-77 connect. Retain the distinction between drawn room divisions and working door swings.
* [Twenty E Deck marks](sprint424.md) place the first branch one opening farther aft. The revised layout follows in studies 427–430. Keep the disputed E-3 to E-5 boundary closed.
* [Pedestal dressing tables](sprint425.md) furnish B-9 and B-10. Depth and drawer arrangement remain estimates.
* [Lower-deck downloads](sprint426.md) cover 24 additional files. Keep these independent. Measure larger subassemblies against the compressed baseline before introducing new dependencies.
* [Forward E Deck routes](sprint427.md) replace one provisional reservation with a second open branch. The atlas traces all eight numbered cabins and three staggered extensions.
* [Fifteen lower beds and seven folded uppers](sprint428.md) follow White Star 004. Check the next run of paired marks before assigning E-9 onward.
* [Alternative cabin assignments](sprint429.md) remain open. Five provisional candidates survive and three of the eight assignments are unlocated.
* [Eleven sightlines](sprint430.md) keep the shell fixed. The opening at 16.25 m still needs an independent identification.
* [Six narrow B Deck wardrobes](sprint432.md) use the 24-inch case in Olympic lot 470 as a comparison. Placement and handing remain provisional.
* [C-69 through C-73](sprint431.md) retain three alley entrances and gain two private connecting doors.
* [Six starboard lights](sprint433.md) now clear the E Deck lining. Review 217 deeper sightline candidates individually.
* [B-14 and B-15](sprint434.md) use corner wardrobes with provisional placement based on Olympic comparisons.
* [Wardrobe delivery](sprint435.md) saves 68,241 gzip bytes across four files while retaining separate hinges and mirror targets.
* [Third and fourth E Deck passages](sprint436.md) give eight outer cabins individual entrances. Check W and D.T. marks before fitting the remaining joinery.
* [Inboard cabins and stewardess space](sprint437.md) face the main alley. The four cabins show the single setting. The stewardess inventory remains open.
* [Class assignments and access](sprint438.md) separate recorded passengers from interchangeable accommodation. Retire the obsolete service entrance beside E-12.
* [Ten E Deck sightlines](sprint439.md) keep the hull stations fixed. Four nearby seated views end at the sill.
* [Bed 3 and the outer wardrobe](sprint440.md) change ends in four rooms. The three adjusted entrance positions are estimates.
* [Seven outer rooms](sprint441.md) retain three wardrobe positions each. Two have a dressing table where the others have a washstand.
* [First pair and narrow returns](sprint442.md) keep the access to the lights clear. Recheck the seven paired basin marks with a narrower case.
* [Twenty views through the ship’s side](sprint443.md) provide a measured baseline at both eye heights for the next furniture changes.
* [Seven paired washstand positions](sprint444.md) give the narrow returns a walkable turn. E-20 loses a very narrow seated view.
* [Forepeak landing and collision bulkhead](sprint445.md) follow the forward step above the chain locker. Reconcile the watch rooms with the new boundary.
* [First branch fittings](sprint446.md) add the E-1 dressing table and E-2 washstand. Seven other candidates still obstruct door swings.
* [Machinery delivery](sprint447.md) saves 2,397,725 bytes across three independently loaded files. Compare the F Deck files next.
* [Trimmers’ approaches](sprint448.md) turn to port beside No. 1 hatch. Locate the remaining 48 places without blocking the doors or filling the hatch.
* [Twenty watch sidelights](sprint449.md) now give standing views. Reconcile the forward F Deck lining with the third watch next.
* [Wash places](sprint450.md) retain the paired spiral landing. Confirm sanitary fixtures and doors against a crew arrangement drawing.
* [G Deck assignments](sprint451.md) follow Hendrickson and the inquiry report. The two equal trial rooms still leave 33 places unresolved.
* [Third watch](sprint452.md) has 28 of 53 places. Check the starboard assignment separately before expanding into the annex.
* [Seventeen F Deck lights](sprint453.md) give 15 standing and two seated sightlines. Reconcile the G Deck openings with its crew quarters next.
* [Firemen’s WCs](sprint454.md) preserve both spiral approaches. Find an inventory for the number and type of closets.
* [F Deck delivery](sprint455.md) saves 1,384,215 bytes in twelve independent downloads. Compare larger exterior packs and their browser costs before further changes.
* [G Deck watch spaces](sprint456.md) now show 12 of 15 leading firemen’s places and 20 of 30 greasers’ places. Check the divider and tier spacing before inferring the last 13.
* [G Deck sightlines](sprint457.md) clear fourteen standing views. The narrow opening by the hinge needs special care if the adjacent fittings change.
* [Wash places by the G Deck stairs](sprint458.md) use an Olympic comparison. Verify the use on Titanic and the equipment separately.
* [Bow and well downloads](sprint459.md) remain independent. Test splitting the stern before adding the same compression there.
* [Seamen’s quarters](sprint460.md) fit the inquiry complement in trial pairs. Check against original berth plans.
* [Fourteen E Deck sidelights](sprint461.md) clear the lining. Resolve the room outside the stairs before cutting more.
* [Five sanitary rooms](sprint462.md) have working approaches. Confirm the five possible additional WC positions.
* [Stern streaming](sprint463.md) uses four independent height groups. Continue measuring the remaining files before adopting shared dependencies.
* [F Deck crossing](sprint464.md) connects the forward stair to the port alley. Reconcile G004 and verify the route across C bulkhead separately.
* [F Deck lights](sprint465.md) now have fifteen clear views. Resolve the room outside the stair before opening its lining.
* [Forward third-class furniture](sprint466.md) clears the new sightlines. Seek room-specific evidence for the arrangement of berths and basins.
* [Upper deck compression](sprint467.md) preserves seven independent downloads. Measure the remaining groups with shared fixtures and the separate fine-detail files.
* [G Deck third-class crossing](sprint468.md) connects both cabin aisles. Resolve the compartment total of 26 rooms and 106 places against the branching passage.
* [Cabin and baggage lights](sprint469.md) now clear the lining. Keep the starboard stair openings under review.
* [Starboard door clearance](sprint470.md) shows how to check full swings against berth fronts. Extend that test through third class.
* [Regional downloads](sprint471.md) retain independent loading. Check face picking and restored memory before compressing packs containing shared fixtures.
* [Eight central G cabins](sprint472.md) add a second transverse passage. Reconstruct the rest of the 26-room compartment from the paired plans.
* [Seven G lights](sprint473.md) include five that are clear only at an intermediate inspection height. Resolve the paired symbols before adapting the remaining openings.
* [Third-class door sweeps](sprint474.md) identify two older contacts in R36-248 and R36-249. Verify hinge axes and clearance through the whole arc.
* [Shared fittings and compression](sprint475.md) preserve feedback references. Measure the fine-detail downloads and their assembly cost separately.
* [G Deck cabins abaft B](sprint476.md) bring the current trial to 20 rooms and 64 places. Revisit the hatch-side branches and the 1.5 m disagreement before assigning the remaining 42.
* [Stern cabin lights](sprint477.md) have standing views. Preserve the ambiguous paired marks pending identification.
* [Door and berth clearance](sprint478.md) covers 128 third-class doors. Check the revised pull and hinge details against period hardware.
* [Fine-detail delivery](sprint479.md) keeps the large bridge and after packs on their existing parser. Test independent groups with smaller parse costs.
* [No. 2 hatch branches](sprint480.md) bring the trial to 22 rooms for 86 people. Investigate the remaining four rooms without forcing a count to match the inquiry.
* [Hatch-side openings](sprint481.md) retain eight shell axes. Resolve berth placement before changing the three restricted views.
* [Nineteen paired stacks](sprint482.md) include a provisional orientation on starboard. Check competing readings of the forward outer room.
* [Optional room downloads](sprint483.md) retain shared fixture identities. Next test splitting the two largest remaining fine-detail groups by deck height.
* [G Deck beside the stair](sprint484.md) places four berths outboard of the single flight. Three port-side rooms and 16 places remain unresolved. Reconcile their footprints before further subdivision.
* [After E Deck lights](sprint485.md) open 18 cabin sightlines and check three smaller G Deck openings at inspection height. Keep 151 closed until the paired marks are identified.
* [C Deck furniture clearance](sprint486.md) checks 282 room doors and 121 second-class doors. Extend the hardware tests to D Deck wardrobes.
* [Bridge and after loading](sprint487.md) preserves face order and bounds in smaller groups. Compare the remaining geometry reuse opportunities against cold fetch costs.
* [F Deck bulkhead C](sprint488.md) has one working port slide. Check the remaining low doorways against the inquiry and test the full route at both eye heights.
* [Forward F Deck lights](sprint489.md) reveal a discrepancy between the fitted side passages and the comparative plate. Register both sides alongside the berth counts before moving partitions.
* [D-42 grip clearance](sprint490.md) checks full door hardware against furniture. Extend the paired sweeps to cabinet doors in connected suites.
* [Compressed family rankings](sprint491.md) put furnace fittings first among local candidates. Trial complete files and restored face references before changing delivery.

* [Forward stair headroom, pilot door and A Deck beam ends](boat-deck-review.md) records the three viewer reports. A dimensioned longitudinal section is still needed to establish the historic ceiling heights.

* [Inboard third-class cabins](sprint492.md) restore ten entrances. Keep the two cells beside the fans closed until their access is established.
* [Cross-passage registration](sprint493.md) tests a six-light alignment. Resolve the middle range, terminal return and hatched port space together before replacing the fitted outer divisions.
* [Paired wardrobe motion](sprint494.md) checks fourteen rooms against their own entrances. Carry the same independent motion tests to adjoining cupboard and passage doors.
* [Complete file tests](sprint495.md) reverse the earlier cabin estimate. Compare shared downloads against actual visits across regions before adding new browser dependencies.

## Studies 496–499

* [Forward F Deck](sprint496.md) replaces equal room divisions with three registered cross passages. Keep the two forward cells and the port terminal unassigned pending a Titanic room schedule.
* [Seventeen side lights](sprint497.md) connect the new rooms to the existing shell. Check the seated obstruction at 363 against further evidence before moving the berth.
* [C Deck cupboard swings](sprint498.md) resolve 22 furniture contacts. Continue the physical sweep through the remaining full-size cabin doors.
* [Forward boiler rooms](sprint499.md) separate the firing equipment from the common hold download. Retain overlap at the ladders and price repeated parts across actual journeys.

## Studies 500–503

* [Bulkhead N](sprint500.md) connects the second-class stair landings through the port F Deck alley. Keep the opposite side closed. Check the reported doors at M and J independently.
* [Four starboard E Deck washstands](sprint501.md) now leave five straight sightlines. Continue with the F Deck working spaces, recording any uncertain room assignment separately.
* [C-80](sprint502.md) keeps its documented hinge side and clears the bed foot. Continue testing moving furniture against its neighbours in the open position.
* [Shared furnace parts](sprint503.md) do not recover the extra download against local repetition in any of the seven trials. Measure the local alternative in the browser before changing the viewer.

## Studies 504–507

* [Crossing at M](sprint504.md) gives 24 second-class rooms a route to the stair through one port opening. Reconcile the two reported doors at J against both the galley and passenger approaches.
* [Linen and mending rooms](sprint505.md) have six direct lights. Keep the ownership of light 609 open until the F partition and frame evidence agree.
* [Chart locker](sprint506.md) follows the fixed hinge hardware. Check the remaining moving cases against both the adjacent room structure and loose furniture.
* [After machinery](sprint507.md) now loads independently of the F Deck passages. Keep lengthwise visibility on the gallery and continue comparing actual download and assembly costs.

* [Bulkhead J](sprint508.md) has two working F Deck service crossings. Find a dimensioned plan to resolve the width between their centres and check the E Deck continuation separately.
* [Scotland Road](sprint509.md) has eleven clear port lights across five working compartments. Recheck the partitions and sightlines as furniture arrives.
* [Boarding lobby](sprint510.md) has two outward-swinging aft pairs. See study 514 for the forward pairs.
* [Fixture deliveries](sprint511.md) rank sharing by final compressed bytes. Recheck each exception after changes to the fittings or the encoder.

* [Provisions below G Deck](sprint516.md) have a port descent beside the ice plant. See study 519 for the return around the casing.
* [Machinery ladders](sprint517.md) cross seven upper spaces. Continue checking working platforms independently of through travel. Follow the original 34 reviews in the [lower-deck register](https://rmstitanic.app/research/lower.html).
* [Mail handling](sprint518.md) now connects to G by X182. Keep the specie room and transfer into No. 3 separate until their openings are identified.
* [Starboard cold stores](sprint519.md) return through X1857 and X1856 around the dynamo to the port stair. See study 520 for the separate refrigerator door through N.
* [L bulkhead](sprint512.md) now has two operating lateral doors on E. Resolve the conflicting third opening before adding it.
* [Five E Deck lights](sprint513.md) clear the starboard lining at standing height. Retain the partition conflict at 1907 and the seated viewing limits.
* [Forward boarding pairs](sprint514.md) have independent stops and hinge axes. Check the fittings against close photographs.
* [Dining table reuse](sprint515.md) favours separate files. Test local reconstruction alongside other parts before changing delivery.
* [No. 5 refrigerator access](sprint520.md) uses the low slide at N. Check its clearance and drive against a dimensioned yard section.
* [No. 3 reserve coal](sprint521.md) connects both aisles to the protected box. Retain the watertight tunnel and closed cargo covers. Confirm the side pocket doors independently.
* [The forepeak ladder](sprint523.md) stays forward of the chain locker. Trace the lower store approach to the roof of the trimming tank. Keep the two tank reservations separate from walkable rooms.
* [Fixed rail bases](sprint525.md) offer a small compressed saving. Compare decoder and transfer costs before changing any public downloads.
* [Forepeak store](sprint526.md) reaches the top of the sealed trimming tank. Verify the G scuttle against yard plans.
* [Port baggage stair](sprint529.md) descends to the baggage hold. Resolve the common floor height against the reported mail room datum and the No. 3 cargo roof.
* [Baggage and mail](sprint530.md) connect through a centreline door on the joint plan. Seek a Titanic-specific drawing of the hatch and specie room access.
* [Dressing tables](sprint533.md) have two reusable shapes. The measured saving depends on how many room files a visitor loads.
* [No. 1 hatch](sprint528.md) gives a view from C Deck to the G cover. Trace access for cargo work separately from the crew passage.
* [Boiler-room ladders](sprint531.md) pass the Orlop height. Look for intermediate grating details before adding stops.
* [Engine-room galleries](sprint532.md) include a reachable controls platform. Resolve the turbine route through the frame and E Deck boundary before allowing a through walk.
* [Coal storage](sprint535.md) needs the forward halves of paired bunkers and a verified layout of service doors and chutes.
* [Door and furniture trials](sprint537.md) extend the whole-file comparison to 19 families. [Room doors](sprint538.md) saved more with independent dictionaries. Test the remaining moving families and their shared geometry ranges before proposing delivery changes.
* [Port working passage](sprint543.md) now crosses N farther inboard. [Two plan readings](sprint542.md) point to another shift near No. 5 hatch. The [port slide at N](sprint544.md) now opens onto the [passage through O](sprint545.md). Resolve the starboard lane, shell breadth at O and the door pocket at O before moving more doors.
* [Port shaft escape](sprint540.md) still lacks a clear path to E. Resolve the brine bank and landing independently of the [turbine ascent](sprint539.md), where the upper spiral serves a different journey.
* [Cargo handling](sprint541.md) required safe access while loading. [No. 2 hatch](sprint546.md) now has side gratings and central boards. Identify a personnel opening and landing before connecting the enclosed holds at sea.
* [The shaft escape](sprint552.md) fits between several obstacles in a clearance trial. Resolve the F and G deck returns, the tunnel roof closure and the E lining before connecting the walks.
* [The specie room](sprint556.md) now has a probable door marker at the forward wall of No. 3 hatch. Confirm the hatch platform and register its centre with the adjacent bulkheads before adding a working leaf.
* [Forward sections](sprint554.md) favour a fuller shoulder. Check adjoining drafts and stations together before changing the hull.
* [Refrigerated hold](sprint549.md) now clears a trial escape casing. [Port door at O](sprint551.md) gives a working E Deck crossing, but the shaft below still lacks a proved exit. [Hull sections](sprint548.md) argue against widening E Deck to match the printed edge.
* [Starboard approach to N](sprint550.md) restores the transverse connection. The [second N door](sprint553.md) now operates. Reconcile the individual cabin partitions and berth counts.
* [Dining saloons](sprint555.md) repeat fittings locally. [Combining three table families](sprint560.md) saves more within a region than between regions. Keep the measurement offline.
* [Moving door trials](sprint547.md) check whether small repeated parts save bytes when each opening still needs its own working leaf. Continue pricing fittings within the complete files as delivered.
* [F and G around No. 5](sprint557.md) now meet a closed casing on the port side. Check the marks against a shaft-section drawing before opening an escape through either floor.
* [Eleven E Deck rooms](sprint558.md) replace six provisional bays on the starboard side. Verify the 36 places against a cabin list before assigning passenger class or numbering.
* [No. 6 hatch](sprint559.md) has a raised cover on G. Find the cargo access ladder independently of the route to the steering gear.
* The [afterpeak](sprint561.md) and [forepeak](sprint562.md) each occupy two survey heights. The four survey marks remain available for review. Look for inspection fittings at the tank tops. Do not count a route through the tanks.

## Studies 563–568

* [No. 1 hold](sprint563.md) has two covered openings below G and a tank top. The proposed ladder misses the tank top. Check the stair, shell and [crew passage height](sprint567.md) together.
* [No. 2 hold](sprint564.md) has a continuous plate over the crew passage. Find the cargo ladder and check the tunnel height before adding a crossing.
* [Turbine climb](sprint565.md) reaches the E Deck landing. Test the location of the working alley against the fan store. The model exit from the electrical store remains conjectural.
* [Forward door parts](sprint566.md) recur across three delivery files. A separate download would cost more than it saves in the tested combinations.
* [Baggage stair](sprint568.md) now has survey walks across each landing. Verify the No. 3 platform, hatch and door swings before opening the specie room.

## Studies 569–572

* [No. 6 cargo hold](sprint570.md) now has a floor above the shaft tunnel. The gate rises inside a closed pocket. Locate a crew access on a machinery or hatch detail before allowing a descent from G.
* [No. 5 refrigerated store](sprint571.md) has a closed casing beside the brine coils. Test its projection at E and look for a separate port tunnel escape.
* [Fan store](sprint569.md) opens onto the E Deck working passage. Resolve the passage offset and electrical store exit independently of this door.
* [Cabin doors and passage trim](sprint572.md) can share more geometry within each region. Include passenger tables before choosing an encoding for the aft cabin file.

## Studies 573–578

* [Port refrigeration rooms](sprint573.md) have separate inspection walks. Find the working entrances and check the platform against a yard section before linking them to the engine floor.
* [Coal bunkers](sprint574.md) now extend over the forward side of the divisions. Follow the [No. 2 pump room](sprint578.md) approach at J. Check each remaining pump room against its own door and equipment evidence.
* [Port tunnel](sprint575.md) still needs a documented exit. The overhead passage and side-wall tests do not establish a landing.
* [Mail hold](sprint577.md) now continues forward from the stair alongside No. 3. Keep the specie room separate pending a platform detail.
* [Doors, passage trim and tables](sprint576.md) can share geometry within one aft file. Check the joint cost of the rails and moving leaves before introducing any shared download.

## Studies 579–583

* Enter the [No. 6](sprint579.md) and [No. 3](sprint583.md) pump rooms from their respective firing floors. The bunker above each room is still under review. Confirm the other pump locations individually, especially the side of the passage in No. 4.
* Follow [both gallery stairs](sprint581.md) between the engine floor and the control platform. Resolve the refrigeration compartment entrances separately.
* Inspect the [No. 1 cover](sprint580.md) above the grating. Its four lights do not establish a cargo access route.
* Compare the [joint rail and door measurements](sprint582.md) against independent downloads before changing delivery.

## Studies 584–588

* Follow the [port compressor circuit](sprint584.md) on the engine floor. Compare the starboard operating platform separately. The gallery still lacks a confirmed passage to the refrigeration rooms.
* The [fresh water tank](sprint585.md) and the lower hatch now have separate footprints. Verify the tank height and the approaching threshold before opening the specie room.
* Enter the [No. 5 pump room](sprint586.md) beside F. Keep No. 4 under review. The [ash ejectors](sprint588.md) belong on opposing faces here, where the casing and pipes still require a transverse section.
* Use [whole-file machinery trials](sprint587.md) to compare the mounted equipment and account for the existing door and rail alternatives in the same files.

## Studies 589–595

* From G, follow the [port baggage stair to the forward turn](sprint589.md). Compare the [raised hatch cover](sprint594.md) from below. The specie room still lacks a confirmed approach.
* On the engine floor, trace the [starboard pump circuit](sprint590.md) and [return behind the ladder to L](sprint595.md). Keep the walk around the engines separate from the search for the refrigeration entrances above.
* Compare the [paired ash hoppers at three bulkheads](sprint591.md). Open the [starboard coal slide](sprint593.md) in No. 4 and return to the firing floor. Locate the upper ladder independently before connecting the bunker to the escape route.
* Compare [beds and washstands](sprint592.md) in the files that actually reach the viewer. Keep separate measurements for shared downloads, local savings and decoder memory.

## Studies 631–635

* Look up at the [framing around the forepeak scuttle](sprint631.md). Check the fitted trimmers against a section through 141F if one becomes available.
* Follow the [after cargo frames](sprint632.md) and inspect the [stiffeners at bulkhead C](sprint633.md). The open cargo hatch and the firemen’s tunnel still need separate access checks.
* [Operate the four C Deck landing doors](sprint634.md). Compare their hinges with the court plan and keep the ship’s side closed to foot traffic.
* Compare the cost of [sharing bunks between two cabin files](sprint635.md) with the cost of visiting just one compartment.

## Studies 626–630

* Walk [both sides of No. 2 hold](sprint626.md). The frame grid constrains the position of the side plates. Keep the cargo levels separate until a landing can be identified.
* Inspect [the dry forepeak store](sprint628.md) and follow the air pipe to the weather deck. The tank top remains a boundary.
* View the [eight forward cabin lights](sprint627.md) from the well. Climb the [port stair](sprint630.md) between C-2 and C-4. The second ladder shown on a later drawing still needs independent evidence.
* Compare [washstand backs and permanent berths](sprint629.md) after compression and check how many cabin files must load to offset a shared download.

## Studies 621–625

* Inspect [No. 1 hold from the Orlop](sprint622.md). The new walk reaches both sides of the hatch. Keep this sample separate until a ladder and its landing can be identified.
* On G Deck, follow [registered mail through the sorting office](sprint621.md). On C Deck, compare [eight promenade windows](sprint623.md) with the disputed position of the entrance wall.
* Try [the forward controls at bulkheads N and O](sprint624.md). The aft escape still needs evidence for a clear shaft through the deck above.
* Compare [E Deck portlights and lower door frames](sprint625.md) after compression, including the cost of sending shared shapes.

## Studies 616–620

* Walk [both returns past the mail stair](sprint617.md) and check the passage behind the registered sacks. Keep the doorway to the specie room under review until a landing can be identified.
* Trace [the C Deck crew approaches](sprint616.md) between the hatch and the recessed doors. At the other end of the house, follow [the hospital landing out to the promenade](sprint618.md). The turn is still about 1.07 m shorter than the drawings suggest.
* Inspect [ten ash ejectors](sprint620.md) at firing-plate height. The rungs in the section of boiler room No. 2 still lack a confirmed landing.
* Compare [wardrobe fronts and cabin doors](sprint619.md) in the files that actually carry them. Preserve independent operation and loading.

## Studies 611–615

* Inspect [the specie room](sprint612.md) below No. 3. Trace the landing outside its door before opening a route. The gap between Nos. 5 and 6 farther aft crosses a watertight division.
* Follow the [medical stair](sprint613.md) from D to C and enter the surgery. Check the aft exit against both C plans.
* Compare the [forward hatch spacing](sprint611.md) with the winches and hospital recesses. Look through [the No. 3 gratings](sprint615.md) to check the vertical alignment.
* Measure [promenade furniture](sprint614.md) across cabin files before changing what a visitor downloads.

## Studies 606–610

* Check the [port tunnel coupling and shaft seals](sprint609.md) from both eye heights. Preserve the separate port inspection until a watertight route is identified.
* Walk past [No. 2](sprint607.md) and the [bunker hatch](sprint610.md) on D. Resolve the common 1.78 m shift between plan and section before repositioning the shafts, winches and nearby stairs.
* Visit the [third-class surgery and waiting room](sprint608.md) from the after hall and through the connecting door. Their identities are better supported than the fitted furniture. Keep the cargo trunk closed to passengers.
* Compare [the repeated boiler fittings](sprint606.md) across firing aisles. Keep the original delivery while testing how many files a visitor must load to benefit.

## Studies 601–605

* [Inspect the motor-car space at No. 2](sprint601.md). The supported walk is separate from the crew stair and the cargo floor below it. Look for a contemporary access detail before linking the levels.
* Follow the after passages past No. 6 on [F](sprint602.md) and [E](sprint605.md). Check the covers against the long section and keep the loading opening distinct from an escape route.
* [Take the shorter path beside the oil stores](sprint603.md). The new turn replaces a detour to the brine-room door. It does not resolve the descent to the evaporator room.
* [Compare the lifeboat framing](sprint604.md) in both upper detail files. Keep the frame references local while a separate request costs more for a visitor seeing only the after group.

## Studies 596–600

* Inspect both [Lower Orlop returns at B](sprint596.md). The floor reaches the bulkhead beside the firemen’s stairs. A crew landing at this level still needs evidence.
* Compare the [two-faced order receivers](sprint597.md) against figure 69 and Cavell’s account. The signal he saw identifies the firing floor. It does not locate the upper end of his bunker ladder.
* [Cross under the brine lines](sprint598.md) on the Orlop and [walk beside both return tanks](sprint600.md) on G. Check each level independently while looking for a documented entry to the machinery flat.
* Check [bedstead and basin reuse](sprint599.md) against the best earlier result for each file. The shared template has a small benefit only on particular combinations of downloads.
