# F Deck · Which lights served the cross passages?

**Historical layout.** [Study 497](sprint497.md) records the rebuilt rooms and the current views. The measurements below describe the earlier model.

**The three pairs of passages probably reached the hull farther forward than they do today.** A trial based on the upper bulkhead positions puts their centres within 42 mm of six exterior light centres. It also leaves space around all 17 rims without angling any of the recesses. The assignment to particular rooms still depends on a comparison drawing and our interpretation of the divisions.

The earlier middle passage looked through light 381. In the trial that passage would meet light 353 instead. The existing outer rooms and lights remain in the viewer. The [inboard rooms](sprint492.md) and the revised walking approaches are live.

![Comparison of today's three pairs of F Deck passages with the proposed positions and all 17 lights](plan-493.svg)

## How the controls were chosen

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) records compartment lengths. The upper returns do not always follow the lower positions. [Study 310](sprint310.md) compared [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) with [Halpern’s bath diagram, figure 4](https://www.titanicology.com/Titanica/LifeboatLaunchTimesList%26TrimPart1.pdf#page=9) and a separate run of lights in the bath compartment. Its [frame readings](spaces/frames310.csv) put the upper divisions at 77, 60 and 42 frames forward for D, E and F. The [1911 hull description](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) supports the 36-inch pitch used here. That places D at 22.1764 m, E at 37.7212 m and F at 54.1804 m in the trial.

To repeat the measurement, render the [comparative F plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) 6,600 pixels wide, bow right. Use columns 4,050–5,599 and number them from zero. The two strong strokes bounding the linen and bath compartment fall near 616 and 220. E to F spans 18 pitches on the upper reading, so each pitch occupies 22 pixels. At column *u*, the trial station is 37.7212 + (616 − *u*) × 0.9144 / 22 metres.

| Pair | Port edges in pixels | Starboard edges | Trial centre | Existing centre | New passage lights |
| --- | --- | --- | ---: | ---: | --- |
| Forward | 947–972 | 949–969 | 23.548 m | 24.9196 m | 318, 319 |
| Middle | 839–858 | 842–861 | 28.120 m | 30.4060 m | 353, 354 |
| Aft | 729–751 | 729–751 | 32.692 m | 35.8924 m | 398, 400 |

Rounding each edge to the nearest frame gives a one-pitch opening. Shifting the individual edge readings by three pixels in either direction leaves those frame choices unchanged with E and F fixed. Only then did we compare the candidate centres with [Read’s starboard profile](https://titanic-cad-plans.website/titanic-plans/) and [port profile](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) as registered in the [window survey](spaces/windows28.csv). The signed differences, positive aft, are +2, +2, −20, −20, −42 and +8 mm. This is agreement between reconstructed grids. It cannot establish millimetre accuracy aboard Titanic. The profile marks themselves follow the regular frame spacing.

## What changes with another registration

[Seven calculations](spaces/controls493.csv) retain the earlier [study 489](sprint489.md) readings and vary the controls. The two strokes near D at columns 994 and 1,020 are particularly consequential. The first agrees with the trial D station within 0.17 m. The second puts that line more than a metre forward. Using the second as an anchor shifts the inferred passage positions aft. Across all seven fits the forward passage still moves forward by 0.27–1.47 m, the middle by 1.30–2.41 m and the aft by 2.31–3.33 m. These are comparisons of assumptions, not statistical error bounds.

[The 17-light comparison](spaces/placement493.csv) tests straight openings against the proposed wall stations. The minimum longitudinal margin after allowing 37 mm for half the wall and the full rim radius is 247 mm. Lights 337, 338, 381, 382, 424 and 428 would move from passage ends into rooms. The test does not decide whether each proposed cabin gives a view past its berths.

## Walking the proposal before replacing the rooms

The temporary layout uses the new 5.35 m alley axes and the existing [D entrance](sprint333.md). Middle cells span 6.07–8.17 m from centreline. The outer wall steps from 11.47 to 12.34 m at station 27.6628. In a two-frame bay the clear length fore and aft is just 1.755 m. We turned the 1.95 m stacks across the ship in those bays. The wider forward room tests five pairs. The numbers on the plate and the [publisher’s limitations](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) leave the actual occupants, fittings and berth directions unsettled.

Run `node viewer/check-493.mjs` to repeat the registration and walking trial. A separate process replaces only the outer bank in its own copy of the route data. With 22 temporary doors and 42 stack footprints, it completed 396 returns at two eye heights, three speeds and three frame rates. It selected the doors 1,584 times and checked the visitor’s clearance during 63,360 swing steps. Of 2,380 hull samples, 14 fell within existing openings and used the glass position less the 32 mm projection. The smallest estimated hull margin was 216 mm.

The trial uses a temporary turn in the 914 mm between the projected E wall and the current bath boundary. The hatched port space next to it remains empty. That turn, the meaning of the hatching and the distinct room counts need evidence before a rebuild. A new fit would also have to preserve stair access, reconcile 22 proposed outer positions with 24 existing room identifiers, and test actual leaf hardware, fixtures and eye-level views in an export.

The [current sightline register](spaces/sightlines489.csv) retains all 17 standing and six seated views. At 424 and 428 the old eye positions at 5.10 m from centreline conflicted with the new inboard walls. Both now use the 5.35 m alley axis.
