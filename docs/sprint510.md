# 510 · The two aft pairs in the forward B Deck entrance

[Stand on the port side of the boarding lobby](https://rmstitanic.app/explore/?start=BOARD510) and open the pair in front of you. Both leaves now turn toward you. Walk through the opening toward the lifts and continue across to the starboard pair. The leaves there turn away from you.

![Forward B Deck entrance in plan, showing doors opening toward both sides of the ship and an enlarged view of the meeting edges](plan-510.svg)

## Reading the swing marks

On the [B Deck strip of court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [National Archives 5722336](https://catalog.archives.gov/id/5722336), inspect columns 7600–8600 and rows 7470–8710 of the 13,249 × 11,481 scan. The bow points right and port is above. Find the first-class entrance between the B-52 and B-48 groups. Two pairs of swing marks project upward into the port boarding space. The corresponding two pairs project downward into the starboard space. The baize doors and the outer boarding openings serve different thresholds.

The original [B016 report](sprint49.md) led to mirrored hardware. [Study 54](sprint54.md) added the forward pairs. The aft pairs at station 61.86 m still opened into the central entrance. We turned these two pairs outboard to match the marks on the exhibit. The pair centres and 1.75 m openings at X248 and X261 stay in place.

The plan supports the arrangement and opening direction. The exact panel sections, hinge axes, glass, handles and clearances remain provisional.

## Why the edges caught

The earlier 872 mm leaves had a 4 mm joint when shut. With the old pivots and the front corners projecting 67.5 mm, the gap narrowed to 0.35 mm at 2°. By 2.5° the corners overlapped by 0.23 mm. In the streamed model, a strip of skirting and its rounded bead also ran across the forward half of each opening.

Each revised front is 820 mm wide. The model allows 53 mm at each jamb and retains the 4 mm centre joint. The nominal opening now contains fitted uprights, a narrow stop, sill and head. Each pivot passes through three hinge barrels 65 mm outboard of the opening plane. The inboard edge at the joint is eased by 1 part in 24 across the 65 mm timber. The glass remains a single pane in a circular cutout. Both runs of skirting end clear of the opening.

## Checks and limits

Run `node viewer/check-510.mjs` after export. For each vertex the check calculates how far it can project toward the centre of the pair at any angle from shut to fully open. The two leaves retain more than 3.9 mm between them even if they move independently. The check also compares the four leaves with the nearby fixed geometry at half-degree intervals. Each test includes enough allowance for the farthest vertex to travel another quarter degree, leaving at least 5 mm between samples.

The walker tests all four pairs, forward and aft, in both directions along the centre and 300 mm to either side. At 1×, 3× and 6× this gives 72 crossings. The matching Boat Deck entrance needs its own layout review. Its corner vestibules and swing marks differ from the B Deck lobby.
