# No. 6 hold · Where could a ladder have stood?

[Look aft at the starboard web under the hatch](https://rmstitanic.app/explore/?start=WEB632). Walk toward the centre, then aft past the projecting steel. Compare the [G passage](https://rmstitanic.app/explore/?start=HATCH559) with the [view up from the hold](https://rmstitanic.app/explore/?start=COVER6).

**The hold remains an isolated walk.** The proposed starboard ladder would hit three beams in the passenger arrangement. A ladder against the forward end would miss those beams, but all three decks still have closed boards. No source here identifies a permanent opening.

![No. 6 Orlop plan with four pairs of side plates and an enlarged hatch showing the trial ladder positions](plan-632.svg)

## Which frames line up with the hatch?

On [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), take the [study 335 crop](sprint335.md) of 2400 × 1010 at (1390, 3000). With the bow right, row 899 shows 22 intervals from O at column 1321.5 to P at 610.5. The numbers beneath the keel put those divisions at 111 and 133 aft. At the [study 611 scale](sprint611.md) of 850 ft over 10530 pixels this interval measures 17.493 m. The [inquiry table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives 57 ft or 17.3736 m.

Try the pitches in [Bob Read’s sheet 9](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic9-website.pdf), a modern reconstruction. From O at station 194.0836 m, count ten spaces of 33 in to frame 121 aft, then twelve of 30 in to 133. The maximum difference from the keel marks is 122 mm. The trial reaches 152 mm beyond the fitted P. Preserve the bulkheads and the [cargo end](sprint338.md) at 210.11 m. Frame 131 at 210.0856 m is within 25 mm of this end. Treat the return as its boundary and fit **19 intermediate frames** from 112 to 130. This replaces the 22 equally spaced frames in the shorter cargo space.

Frame 115 projects to 197.4364 m, coincident to drawing precision with the existing hatch centre of 197.436 m. The differing readings on [G](sprint559.md), [F](sprint602.md) and [E](sprint605.md) still allow a small shift. Preserve the common axis.

## Four pairs of marks

Use [The Shipbuilder, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up). In the 10940 × 5600 image crop 1220 × 900 from (570, 3153). Scale columns and rows by 17.3736 m divided by 674 pixels between P and O. Subtract each distance right of column 282 from P at 211.4572 m. The short strokes occur on opposite sides of the same space.

| Frame aft | Stroke columns | Stations, m | Inside rows | Fitted gap, m |
|---|---|---|---|---:|
| 115 | 824, 831 | 197.49, 197.31 | 321–587 | 6.86 |
| 121 | 618, 627 | 202.80, 202.59 | 353–576 | 5.74 |
| 125 | 509, 514 | 205.61, 205.48 | 397–532 | 3.48 |
| 127 | 451, 453 | 207.10, 207.05 | 372–553 | 4.66 |

Five pixels are roughly 0.13 m. The port stroke at 121 is about 0.33 m aft of the trial. The cargo lettering obscures the tip near 125. The [inquiry structural account](https://titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) describes transverse framing reinforced by webs. The recurring pairs support a trial of deep side frames. Their identity and depth remain uncertain. The 12 mm plate and 90 mm edge flat use the [same fitted profile as No. 2](sprint626.md). The last pair meets the sloping side about 0.66 m above the inspection floor. The plan alone cannot give that height.

## Test a forward descent separately

[Study 608](sprint608.md) flagged a [discussion of a forward ladder](https://www.reddit.com/r/titanic/comments/1dp8g4c/). The underlying drawing remains unverified. [Carlisle’s account](https://titanicinquiry.org/lol/depositions/carlisle1.php) and the [dock rules](sprint541.md) support access during cargo work. [Roches’ summary](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/) supports removable beams beneath the boards. The fitted beams at E, F and G are estimates.

Repeat the 132 lines from [study 570](sprint570.md), 320 mm inside each edge at 100 mm intervals and at least 450 mm from each corner. Test a 420 mm square section from 50 mm above the Orlop floor to elevation −4.50 m, below the independent weather cover. Probe the underside of each deck separately to distinguish beams from board joints.

* Every line encounters all three sets of boards. Five lines on each long side also hit all three beams. They include the calculated [X337](sprint318.md) position and its mirror.
* All 45 lines at the forward end miss the beams. None has a directly adjoining G landing beyond the forward rim. The G passage lies to the side. In a working arrangement a ladder might pass that deck without an intermediate landing.
* Even if equipment were removed, a working drawing or photograph would still be needed to identify the ladder, foot, handholds and the state of the hatch. The test leaves all boards in place.

The wider survey now brings the [nearest sampled points](sprint613.md) to 1.20 m apart across O. Both linings and the refrigeration equipment still obstruct that line. The [rejected diagonal](sprint335.md) from the tunnel now misses a frame at its centre. It still pierces the watertight floor and the hold ceiling. Its aft edge, 210 mm behind the centre, strikes frame 124. Keep the machinery escape and cargo access separate.

## Checks

Run `node viewer/check-632.mjs` after export and registration. Both eye heights must see the starboard web. The check probes 24 web sections and 396 cover contacts. Five paths run both ways at 1×, 3× and 6× at 20, 30 and 60 updates per second. The 90 trials keep a 420 mm wide body clear to 1.82 m, with at least 2.36 m sampled overhead along the walking lines. Repeat checks 204, 318, 335, 338, 559, 570, 602, 605, 608, 613 and 626. The extra paths stay within Orlop026.
