# Walking the motor-car space in No. 2

[Study 626](sprint626.md) revises the No. 2 frame grid, fits two pairs of side webs on each level and checks six approaches to the hatch. The earlier counts below describe the previous fit.

[Study 607](sprint607.md) follows up the D reading below. The new closed boards stand 305 mm above local D. Neither lower inspection gains a route.

[Stand on the Orlop between bulkheads B and C](https://rmstitanic.app/explore/?start=MOTOR601). Walk aft from the forward end, cross the flat hatch boards and look up. The next set of boards sits on a raised rim. Walk around the outside under the frames, then return along the other side. Use **Viewpoints** to leave.

The inspection adds one separate walk in Orlop003. It does **not** connect to the main route. [Stand in Hold003](https://rmstitanic.app/explore/?start=HOLD2) to see the underside of this same deck. The crew passage below remains enclosed.

![No. 2 tween deck with the inspection circuit, competing hatch positions and a section through the closed cargo covers](plan-601.svg)

## How far did the hold extend?

The [inquiry compartment schedule](https://titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives B–C as 51 ft, or 15.5448 m. It records no door at B or C between Orlop and G. C has a single opening between F and E, represented by the [low port slide on F](sprint488.md). Neither the slide nor the [G Deck crossing](sprint468.md) provides a way into the cargo space below.

On [the joint 1911 Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up), crop 1260 × 760 from (8420,3220) in the 10940 × 5600 scan. The bow points right. Columns 868 and 265 mark B and C. The plan labels the tween deck for cargo or motor cars. The [court profile](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) agrees. This confirms the space’s intended use. It does not locate a particular car, crate or lashing.

The [earlier plate](sprint564.md) provided a continuous floor at −16.30 m and a flush closure at the hatch. The space above had no complete transverse walls at B and C. At the hatch centre the view extended upwards past G, F and E to the bottom of D, a distance of about 10.61 m.

## Reading the hatch in section

Use the 13249 × 11481 court image, exhibit 14b page 2. Crop 1120 × 910 at (10020,3000). Across the hold below G, B lies near column 938 and C near 309. That gives 24.71 mm per pixel along the ship. Compare rows near columns 480 and 530, on either side of the forward hatch edge near 514. Read from the top. The line rises at the hatch on the passenger decks and runs straight through at Orlop level.

| Deck | Approximate rows at hatch / outside | Apparent step | Working rise above local deck |
| --- | --- | ---: | ---: |
| D | 212 / 225 near column 500 | 0.32 m | Existing D slab retained |
| E | 324 / 335 | 0.27 m | 0.254 m |
| F | 426 / 441 | 0.37 m | 0.381 m |
| G | 522 / 536 | 0.35 m | 0.305 m |
| Orlop | 670 / 669 | Within line weight | Flush |

The D line is easier to trace just inside the edge at column 500, row 212, and just outside at column 530, row 225. The [existing C–D casing](sprint546.md) is retained for separate review. The readings assume equal drawing scales. Allow roughly ±4 pixels, about ±0.10 m, for line weight, local sheer and picking the two points. They establish relative height more strongly than exact dimensions.

The [secondary account citing Beveridge and colleagues, volume 1 pp. 193–194](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/) distinguishes the flush motor-car opening from the usual raised edges and describes portable transverse supports and covers in passenger spaces. The [inquiry description of deck openings](https://titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) cautions against interpreting the closed display as watertight. Board position during the voyage, thickness, number of supports and locking arrangements remain uncertain.

## Two unresolved positions

* **Aft hatch edge.** The plan puts the opening at columns 265–465, the profile at 309–514. Both touch C. Their projected centres fall near stations +4.05 and +4.10 m. The [fitted weather opening](sprint546.md) is at +2.69 m. Its 6.096 × 5.0292 m projection stops 1.427 m short of C. Moving only the lower opening would offset the hoisting path. The [alternative origin](sprint528.md) would reduce the discrepancy substantially. Keep the existing clearances until the bulkheads, hatch and stair positions can be reconciled together.
* **Forward spiral casing.** On Plate V it spans columns 803–868, putting its aft edge near −7.24 m. The fitted crew casing ends near −9.15 m. [Study 567](sprint567.md) documents the hull conflict with moving the stair foot. The inspection starts at −6.60 m and all its surveyed paths are aft of both estimates. We have preserved the present casing and left the precise footprint unresolved.

## What changed in the model

The [new enclosure](../exterior/motor601.py) follows the footprint of the existing plate at stations −8.84 to +6.55 m. The 73 mm and 82 mm differences from B and C allow for fitted linings. The floor occupies about 205.5 m² before framing and other deductions. The inspection envelope stays 550 mm inside the narrower floor edge in each bay. Above it a flat transverse lining follows G’s longitudinal slope with a fitted allowance of 180 mm below the deck at the hatch side.

Sixteen stations continue [the trial frame grid](sprint204.md) at 36 in intervals. Transverse channels stop at the hatch. The shell retains the floor, boundary walls, overhead and closed boards. Nearby detail adds framing, knees, joints and three transverse bearers at each new cover. The 55 mm boards and 180 mm bearers are fit choices. The G, F and E covers have independent heights. Their positions follow the vertical projection of the current hatch. No upper walkway has been added.

[Wilding on exhibit 4-a](https://titanicinquiry.org/lol/depositions/wilding04.php) describes the protected firemen’s passage underneath Nos. 2 and 3. The arrangement at the reserve bunker aft is a separate case. [Dock practice](sprint541.md) supports working access to holds during loading, without identifying a permanent ladder here. X122 and X128 remain cargo positions. X332 stays a proposal. The two lower walks in Hold003 remain separate from one another and from the Orlop inspection.

## Verification

Run [check 601](../viewer/check-601.mjs) with `node viewer/check-601.mjs` after export and registration. The `--geometry601` option skips the graph check during export. It tests the mapped floor, hull inset, closures and supporting ledges, compares the G opening with the frame grid and walks the centre, perimeter and transverse paths both ways at 1×, 3× and 6×. Each graph edge must stay within the isolated inspection. Repeat checks 37, 204, 318, 468, 480, 482, 484, 488, 541, 546, 564, 567, 585 and 596.

On the Blender export, the inspection spans 205.51 m² of gross plating. The least sampled headroom on the walk is 2.418 m. The nearest sampled lining stays 273 mm inside the shell. The checks compare 1,800 vertical pairs, 2,700 side readings and 2,349 cover pairs. The 54 walks take 14,778 timed steps. The fitted covers keep the cargo decks separate.
