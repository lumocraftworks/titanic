# Study 348 · Forward C Deck baths and open passages

In the [C Deck comparison](https://rmstitanic.app/research/c-deck-323/) choose **Three baths · crossing**. The corridor runs between both side alleys. Just to port of centre a short passage turns aft into the gentlemen’s lavatory. Use **Forward bath 1** and **Gentlemen’s lavatory** to inspect the two sides of this turn. The [344 suite study](sprint344.md) records the earlier layout.

[Study 352](sprint352.md) extends the comparison to the cabins along the second casing. The counts here describe the washroom stage.

## Reproduce the reading

Use the [Titanic inquiry exhibit 14b, NARA 5722336](https://catalog.archives.gov/id/5722336) and [13,249 × 11,481 page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg). The bow is right. Take 693 × 615 pixels at (9130,9340). Compare 826 × 555 at (2800,41) on the 6000 × 4000 C, D and E photo of the [White Star passenger print, Love Collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/).

- The transverse crossing runs from columns 449 to 408 in the exhibit crop. The bath row runs to approximately 324. Then the WC fronts are near 256 and the forward fan wall near 180. Apply the [309 frame fit](sprint309.md) at 75, 74, 72, 70 and 68F. With the same fitting allowance these stations are 23.9872, 24.9016, 26.7304, 28.5592 and 30.388 m aft.
- Both drawings show one bath to port and two to starboard of a short approach. Only one side of the apparent centreline is a wall here. Follow the uninterrupted opening past it into the gentlemen’s lavatory on the passenger print. Use the common WC row, the four bowls and three washbasins. Access to each WC, the three tub orientations and the row of basins follow the printed positions. The exact widths, hinges, screens, plumbing and fittings beside the tubs remain uncertain.
- The service room by C-45 stops about a frame before the end of C-50. The exhibit shows linen storage and a second narrow subdivision. The passenger print has a single blank area. Use one service room with a cupboard and shelf until the missing boundary and access can be traced. Keep the second subdivision unresolved.
- The forward edge of the reserved C166 casing in the main register is at 26.28 m. On both plans the wash fittings extend into that reservation. The comparison stops its central floor at 30.388 m and resumes it beyond the casing at 44.5612 m. This is a C Deck footprint. Check engineering and the adjacent levels separately before altering the live casing.

## Four open crossings

Open boundaries between named areas do not add joinery. X1234 crosses the new wash passage at 24.4444 m. X1140 moves from the trial bath wall to the branch mouth at 57.3628 m, still 6.45 m to starboard. X338 and X339 move 249.6 mm aft with the suite returns. Test all four centre lines in both directions. Keep the previous locations in the main explorer until their rooms move.

## The two former gangway estimates

For X980 and X1014 compare four crops in the same sources.

| Side | Exhibit 14b | White Star passenger print |
| --- | --- | --- |
| Port | 478 × 264 at (8010,9098) | 473 × 238 at (3110,1740), 5085 × 3934 photo |
| Starboard | 482 × 285 at (8010,9971) | 405 × 254 at (1830,647), 6000 × 4000 photo |

Both former points are at 57.1 m, between the 56.9056 and 57.82 m partitions in the comparison. The exhibit places an L compartment at each outboard end. The passenger plan shows the short passages ending against the ship’s side. Neither gives a passenger gangway at those points. The two corresponding model lights are at 57.35 and 57.40 m. The [323 locker study](sprint323.md) explains why the L interpretation and height remain provisional.

Retain both IDs, old coordinates and current space references in the main register as **review positions only**. This removes the unsupported assignment at these two points. It leaves open the possibility of other exterior openings and makes no change to the shell.

## Checks

Run the [323 build and browser checks](sprint323.md#reproduce), then `node viewer/register344.mjs`. In this stage the comparison carries 119 reused X positions and 21 trial openings. The migration report identifies 17 additional C records in the interval, including nine doors along the second casing. The four open crossings clear the 520 mm walker.

The comparison passes 840 directed walks, 1,260 threshold support checks and 3,570 continuous floor and headroom samples. All 135 traversable areas connect to one starting point. All 104 lower beds and 373 fittings pass the approach limits. The nine locker fronts remain excluded. Check 114 leaves through 46 poses, with 137,540 comparisons for 65 neighbouring pairs. All 69 lights retain seated and standing views with the low locker option. The nine high fronts still interrupt fixed views.
