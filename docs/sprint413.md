# 413 · E-1 through E-4 on the starboard alley

**Alignment under review.** The four marks used below are part of a longer run. Across twenty marks in [White Star 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg), four close pairs line up when the first mark is placed at station 18.05 m. Starting at 16.25 m misses those pairs. This suggests that the first branch belongs roughly one porthole farther aft. The current geometry retains the earlier fit pending a coordinated check of the neighbouring rooms. See [study 424 and the twenty-light comparison](sprint424.md).

[Stand at the branch entrance](https://rmstitanic.app/explore/?start=EBRANCH413) and look toward the middle porthole. The near doors lead to E-1 on the left and E-3 on the right. Farther along, E-2 and E-4 have their own side lights. All four doors open into the cabins.

![Four cabins with a single approach from the alley and a sloping partition between E-3 and E-4](plan-413.svg)

## Why the entrance moved

The [Steamship Historical Society’s White Star Line plan, c. 1912, L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) shows four numbered cabins in a space previously assigned to third class. In [Love collection photograph 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg), crop 930 × 460 from (2900, 3100) at the original 6000 × 4000. For the doors, crop 370 × 295 from (3420, 3204). Bow is right. A single branch separates two pairs of rooms. The forward wall is continuous.

The [comparative E drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) also shows four doorway marks. Render at 26,000 pixels wide and crop 1600 × 1120 from (19200, 1880). Follow columns 1228, 962, 884 and 520. The forward pair carry the figure 2 and the after pair 3. Both plans show the turn in the E-3/E-4 partition. The [publisher’s note](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) gives context for differences. The [inquiry’s description of E Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) distinguishes first-class, alternative and second-class rooms on the starboard passage. Neither its counts nor a sales drawing establishes who occupied the four rooms on the voyage.

The atlas retains X1068 at its old position behind the gangway as a review point. The actual approach is X1752 into E090, then X1753–X1756 into E091–E094. R36-320–323 record the fitted cabins. X1757 registers the existing entrance of R36-128. This earlier placeholder still has a provisional layout and third-class fittings. Its identity and the possible E-3 connection to E-5 need the next section of the plan.

## Fitting the branch between two existing walls

[Study 416](sprint416.md) supersedes the initial fit below. The diagram and route checks now use the [study 420 entrance](sprint420.md).

The four side marks near columns 815, 730, 653 and 557 in the larger Love crop correspond provisionally to model stations 16.25, 18.05, 19.90 and 21.70 m. A straight-line fit gives station = 18.975 − 0.02134356 × (column − 688.75). The largest residual is 162 mm. Column 724 gives a branch centre of 18.22 m. The comparative drawing’s stair ends at columns 1480 and 1750 project its branch at column 923 to 19.30 m. Even the 180 ft bow annotation would put the forward wall at 16.76 m if read against our 38.10 m origin, nearly a metre aft of the [gangway wall](sprint405.md).

Keep the walls at 15.7656 and 21.583 m, with the passage centred at **18.15 m** to keep the 18.05 light clear of the partition. The short line at the end of the branch might indicate a recess. Its treatment is unresolved. All three original lights retain their shell positions. The next light at 21.70 m retains its [study 259](sprint259.md) offset. The passage measures 796 mm between wall faces before door furniture. Openings are 820 mm with 785 mm leaves. Those values and the swing directions are estimates. The atlas strips follow the sloping divider. The fitted schedule uses rectangular bounds at the entrances.

## Furnishing evidence

The White Star caption at (1540, 3550), crop 1750 × 170, describes two bedsteads and a Pullman upper numbered 2 in rooms marked 1, 2 and 3. E-3 and E-4 have that pattern. E-1 shows one bed symbol numbered 1 and 2. E-2 shows separate 1 and 3 marks. The beds run fore and aft. The ten printed positions do not confirm installed capacity.

The forward rooms have only 1.912 m clear length in the current fit. Before adding furniture, test full-length frames against the lining, door swings and the drawing's washstand and table positions. Both the berth length and the end wall position warrant checking. These four rooms remain unfurnished.

## Verification

Run `node viewer/check-413.mjs` after the exports. Use `--write` to regenerate the plan. The test approaches each cabin from the cross passage, outer D stair, adjacent cabin approach and forward lifts, with one cabin door open and all four open. Both directions at 1×, 3× and 6× gave 192 successful walks. It also tests targeting and closing protection, 837 floor and overhead sections, 87 wall probes and 30 two-way sight lines through the panes. Checks 36, 150, 259, 401, 405 and 409 cover the adjoining rooms, lights and earlier routes.
