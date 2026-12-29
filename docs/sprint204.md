# Study 204 · Closing the cargo linings and fitting channel frames

[Study 626](sprint626.md) revises the No. 2 frame grid, fits two pairs of side webs on each level and checks six approaches to the hatch. The earlier counts below describe the previous fit.

## Enclosure audit

In the [study 37 cargo spaces](sprint37.md) each side changed direction at 47% of its height. Each end face ran straight from deck to overhead. At that intermediate elevation the two surfaces often missed each other. Measure breadth on the [existing hull control curves](form.md) with the 280 mm lining allowance. Subtract the chord formed by 53% of the floor breadth and 47% of the overhead breadth. Positive values indicate uncovered side edges. Negative values indicate projecting end panels.

| Space | Forward mismatch | After mismatch | Trial frame pitch | Frame stations |
| --- | ---: | ---: | ---: | ---: |
| Lower002, No. 1 | 30 mm | 33 mm | 24 in | 17 |
| Hold003, No. 2 | 240 mm | 361 mm | 36 in | 16 |
| Hold004, No. 3 | 361 mm | 283 mm | 36 in | 16 |
| Orlop022 and 024, No. 4 | 16 mm | 24 mm | 36 in | 20 |
| Orlop025, No. 5 | 23 mm | −1 mm | 36 in | 17 |
| Orlop026, No. 6 | −1 mm | −7 mm | 27 in | 24 |

Carry each intermediate waterline across the corresponding end panel. Add intermediate sections at 24%, 47% and 73% of lining height. Fit the longitudinal rails to the same stations as the sides, including the hatch ends. Keep the [refrigeration trial](sprint165.md) clear of the last frame in No. 5.

## Framing evidence

[The Shipbuilder, Building of the Hulls, June 1911](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) describes 10-inch channel framing, transverse beams joined by bracket knees, a 36-inch main pitch and closer forward and after spacing. It distinguishes special built sections near the ends and the deeper machinery frames. The previous cargo model distributed rectangular bars at roughly six-foot intervals. Six feet is the reported web-frame spacing in the reciprocating engine room.

Use the [inquiry compartment lengths](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) and [project station datum](../plan/access.py). Start the trial grids at A, B, C, M, N and O respectively. Leave at least 260 mm to the fitted end surfaces. The 51-foot B–C and C–D intervals, 63-foot M–N interval and 54-foot N–O interval all contain whole 36-inch spaces. This arithmetic does not establish the exact stations where frame spacing changed. Applying the shorter pitches throughout Nos. 1 and 6, using channel profiles throughout, and using 254 mm deep beams away from amidships remain comparative choices. The extreme-end reverse bars, flange widths, thicknesses and bracket shapes need a framing plan.

Retain the [1911 working arrangements](https://www.encyclopedia-titanica.org/working-arrangements-of-the-ships.html) distinction between five centreline hatch positions and the pair offset to either side of No. 4. Trim the channel beams to the working coamings and retain short inboard spans beside the paired openings. The panels remain closed. The fitted plates, end walls and lining stations do not certify watertightness or confirm the limits of the entire hold.

## Inspection and route limits

Use level Cargo, x 1.63 m, station 9.14 m, yaw 1.03 and pitch 0.18 to inspect the forward starboard corner of No. 3. Leave 510 mm between the calculated floor edge and the limit of the visitor centre to accommodate the inward frame projection. Keep the existing longitudinal tracks, working levels and inspection loops. No hatch, pipe-passage opening or unlocated ladder has been converted into a crew transfer. The separate route flags remain appropriate.

Run `node viewer/check-204.mjs` against the shell, bow, well, after and stern exports. Check the side-to-end joints from each direction, the transverse channel depths, both frame flanges, the trimmed openings and the lining clearance to the hull. Walk each longitudinal track out and back at 1×, 3× and 6×. Repeat checks 37, 64 and 165 for the crew passage, machinery boundary and insulated panel.

The rebuilt export passed 7,490 ray probes, including 1,400 end-seam samples and both flanges on 220 frame sides. The minimum sampled lining-to-hull clearance was 217 mm. All 36 return walks passed. Use indirect BVH indexing for this test. Reordering a shared GLB triangle index buffer while indexing another hold caused false misses in the first check.

![No. 3 cargo hold frames](views/review205/205-FRAME204.jpg)
