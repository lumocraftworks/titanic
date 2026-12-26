# Which end of berth 3 gets the wardrobe?

[Step into E-4](https://rmstitanic.app/explore/?start=EBED416D), then compare [E-10](https://rmstitanic.app/explore/?start=EBED436). In E-4 the bed beside the ship’s side starts near the door. In E-10 the wardrobe occupies that corner. The pattern changes even between rooms served by the same short passage.

![Seven E Deck cabin diagrams, each viewed with its entrance to the left. Four have the wardrobe at the far end of bed 3 and three have it near the door.](plan-440.svg)

## Reading the plan

The [Steamship Historical Society’s Love collection](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) preserves White Star’s first-class accommodation plan. Its [key on photograph 002](https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg) identifies W as wardrobe and D as chest of drawers. On [photograph 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg), follow each cabin from its transverse passage to the partition separating it from the neighbour’s window recess. The W beside 3 falls at different ends of the bed. A D just beyond that partition belongs to the next space.

For repeatable inspection, use the 6,000 × 4,000 photograph with the bow to the right. Starting at pixel (3100, 3205), inspect a 720 × 300 rectangle for E-4, E-6 and E-8. The adjoining 750 × 300 rectangle starting at (2380, 3205) covers the other four. The diagram rotates the direction of travel into a common left-to-right reading, with the shell below. See [study 441](sprint441.md) for the full furniture arrangement.

## What changed in the model

In E-4, E-8, E-17 and E-19, berth 3 moved 660 mm toward the entrance. E-4’s frame also moved 22 mm outboard. Each lower frame retains its 1,974 × 741 mm footprint and previous pillow end. The longitudinal gap from the entrance wall axis to the nearer end of the frame is now 220 mm in those four rooms and 880 mm in the other three.

| Cabin | Threshold | Door centre from centreline | Shift inboard | Smallest moving leaf to bed gap |
| --- | --- | ---: | ---: | ---: |
| E-4 | X1756 | 10.813 m | 87 mm | 15 mm |
| E-6 | X1764 | 11.100 m | — | 206 mm |
| E-8 | X1766 | 11.035 m | 65 mm | 64 mm |
| E-10 | X1771 | 11.100 m | — | 206 mm |
| E-17 | X1773 | 11.035 m | 65 mm | 64 mm |
| E-19 | X1775 | 11.100 m | — | 46 mm |
| E-21 | X1777 | 11.100 m | — | 232 mm |

Three swinging doors would have struck the relocated bed if left on the [previous axes](../viewer/branch439-baseline.json). They move inboard with their jambs and approach lines. E-19 already clears. E-4 uses the shallower 108 mm sill depth also used at E-2, keeping the threshold clear of the adjacent bed foot. The existing hinge hands and leaf widths remain. The plan supports the order of furniture. The offsets, head direction, sill depth and precise door swings are estimates fitted to the model. E-4’s narrow clearances warrant a yard drawing check.

## Verification

Run `node viewer/check-440.mjs` after export. It compares all seven atlas gates and lower frames with the schedule, checks 28 corner shoes against the sloping deck and measures the moving leaves against the bed meshes at half-degree intervals. Those 1,267 samples give the rounded minima in the table. The closest fixed jamb to bed gap is 9 mm. Repeating the sweeps on the three former door axes reproduces all three collisions.

Studies [428](sprint428.md) and [436](sprint436.md) retain their contemporary diagrams. Their live tests still exercise all four passages, including 768 directed walks at three speeds. The wall and ceiling tests separate joinery from structural surfaces. [Study 442](sprint442.md) covers the alley-side fittings and [study 443](sprint443.md) checks the sightlines.
