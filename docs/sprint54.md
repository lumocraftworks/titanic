# Study 54 · Grand Staircase entrances and shipwide door audit

## Reading the plans

The eight unresolved Grand openings in [Study 53](sprint53.md) cover three different situations. The model uses metres, positive stations aft and positive transverse offsets to starboard. Dimensions below are adjustable fits in [entrances54.py](../exterior/entrances54.py). Width is the rough opening before frames. No yard dimensions for these doors have been established.

On [court exhibit 14b, NARA 5722336](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg), follow each side of the forward landing opposite the lifts on A Deck. At the after landing use the smoking room boundary and cabins A-36 and A-37. The swing marks suggest single leaves projecting onto the promenade. The forward opening had been aligned with the Boat Deck doors. The new fit moves it forward 3.88 m and moves the conflicting window. Small vestibules at the corners need independent study.

On the B strip, follow the lobby walls between the B-48/B-49 and B-52/B-51 groups. I read two sets of paired doors on each side. The additional forward pair uses an existing candidate connection on each side. The inboard lobby widens forward while the outer wall retains its return. The plan reservation simplifies this step. The baize passage doors and outboard boarding openings are separate.

For repeatable inspection on the 13249 × 11481 image, crop from the top left at (7620,6030) 940 × 900 for forward A, (4850,6020) 880 × 900 for after A and (7600,7470) 1000 × 1240 for B. Use the landmarks above for registration. Pixel positions locate the symbols only.

The [comparative E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) suggests a port door beside the working passage and an unobstructed connection on starboard. The [British inquiry](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) provides circulation context. The precise leaf, access restrictions and offsets remain uncertain. Retain the asymmetry pending an original joinery schedule or a clearer drawing.

| Access | Station | Transverse offset | Width | Model decision |
| --- | ---: | ---: | ---: | --- |
| A X784–785 | 54.35 | ±8.60 | 1.12 | One 0.99 m leaf per side |
| A X786–787 | 132.00 | ±9.05 | 1.12 | One 0.99 m leaf per side |
| B X1177–1178 | 54.95 | ±8.06 | 1.68 | Two 0.777 m leaves per side |
| B X792–793 | 58.23 | ±8.06 | 1.68 | Independent second pair per side |
| E X858 | 57.10 | −4.4846 | 1.22 | One 1.07 m leaf at working passage height |
| E X859 | 57.10 | +6.18 | 1.22 | Open edge, no confirmed leaf |

All 13 new leaves use a provisional 2.06 m height. Panel divisions, glazing, hinge hand, clearances and hardware require photographs or elevations. Plain panels indicate no glazing claim. Search GRANDA, GRANDB or GRANDE in the walkthrough and aim at the door to inspect the source.

## Shipwide review

The [opening register](spaces/openings53.csv) lists 827 doors and thresholds, excluding open edges. Of these, 593 link to moving assemblies. The other 234 comprise 98 estimated access reservations, 29 open circulation links, 10 floor transitions, four static displays with panels open (X359 and X367–369) and 93 requiring review. These categories describe the reconstruction. Before adding more leaves, check the public room screens X338–397 against local elevations and reconcile bridge and landing links to the [assembly register](spaces/doors32.csv). The 468 reflected records with matching families are consistency checks only.

## Verification

- Run node viewer/check-54.mjs for 60 walks across ten openings at three speeds. Closed pairs block travel, open together and leave the adjacent set closed. The starboard E connection stays clear.
- Run node viewer/check-29.mjs and node viewer/check-53.mjs for 1,274 exported moving leaves, 163 mirrored pairs, rails on both faces of 592 walkable joinery leaves and 19 round lights. The reverse rails repeat the front panel layout as a modelling convention.
- Run node viewer/door-check54.mjs for 899 walkable leaves. Target from both sides, release each assembly independently and cross 0.72 m in each direction. Check exported support and body clearance with doors open. The 1,798 short crossings exclude cupboards, shell doors and inspection fronts.
- Run node viewer/check-routes.mjs --survey for the larger network. After removing trim from the clear openings and correcting the E sill height by 0.46 m, 3,927 directed routes passed with 157,309 floor and headroom samples. Reachability describes the tested paths only.
- Regenerate with node viewer/door-audit.mjs --write then python3 plan/openings53.py --write. Run both without --write to verify the registers.
