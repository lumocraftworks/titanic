# Inside the specie room beside No. 3 hatch

[Inspect the specie room](https://rmstitanic.app/explore/?start=SPECIE612). This small store for valuables sits between the port baggage bay and the starboard mail room on the Orlop. The view faces an empty trial rack. Turn around to see two narrow strips that mark a possible entrance facing the hatch. Use **Viewpoints** to leave.

The room has its own walkable floor. **The route in from the ship remains unresolved.** This inspection changes Orlop006 from “No walking area” to “Separate route sample” and keeps the access review open.

![Plan and section of the specie room. The inspection loop ends inside the room. The raised cover next to it leaves less than 1.80 m below the projected ceiling.](plan-612.svg)

## What locates the room

The [British inquiry’s description of C Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) connects the bunker hatch to the mail, baggage, specie and parcel spaces and the hold below. The [joint Olympic and Titanic plan, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) places a named specie room forward of that hatch, on its starboard half. The [port baggage bay](sprint589.md) and [mail room](sprint577.md) already have solid partitions facing that space. The model reuses both of them.

To reproduce the fit, crop 690 × 526 pixels from (8060, 3338) in the 10,940 × 5,600 scan. The bow points right. C and D at columns 625 and 30 are [51 ft apart](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php), giving 26.1 mm per pixel along the ship.

| Control | Plan reading | Model choice |
|---|---|---|
| C to forward hatch wall | Columns 625 to 519, about 2.77 m | Station 6.6316 to 9.40 m. Start the plate at 6.72 m, matching the adjacent linings. |
| Centreline to starboard partition | Rows 242 to 355, about 2.95 m using the same scale | Keep the 3.048 m half-width of the hatch and the existing mail partition. |
| Possible entrance | Rows 293.5 to 326.5 on the hatch face | Mark a span of 0.86 m centred 1.78 m to starboard. No sill height is known. |

The width discrepancy is roughly four pixels. Allow at least five pixels (130 mm) when locating these boundaries on the joint plan. The 3.048 × 2.68 m fitted plate gives **8.17 m² gross**. The forward and aft linings reduce this to 7.80 m² before furniture. The floor at −16.30 m and the 2.20 m overhead continue the adjoining room fit. The new plate stops 20 mm above the [tank and hold lining](sprint585.md). These are model clearances.

## Why the entrance stays under review

The [single swing on Plate V](sprint556.md) points into the hatch. A [later discussion of the hatch arrangements](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/) also describes a single door and mentions gratings. It gives no secure location or size for a grille. The [earlier swing trials](sprint568.md) found a possible conflict with the adjacent pair of doors. The strips in the viewer mark the estimated span for comparison. They make no claim about historical trim, locks or hinge positions.

The [court profile, exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) supports a [raised cover](sprint594.md). Project the fitted ceiling over its 406 mm rise and only 1.794 m remains before allowing for a door head. That figure applies to a hypothetical crossing under the room lining. The open trunk above the lid has different clearances. Two risers would be needed under the model’s 207 mm limit. No drawing reviewed locates either tread or proves how the entrance worked with the boards in place. X292 remains a proposed door. A Titanic section through the hatch wall showing the sill, underside of the head, cover supports and any landing would resolve this better than a plan alone.

## What the rack represents

[“Guarding Gold at Sea,” *The Railway Conductor*, September 1912, pp. 650–651](https://www.ggarchives.com/OT/InterestingFacts/1912-09-GuardingGoldAtSea-SteamshipsPreciousCargo.html) describes shelving in a small strong room near the captain’s office on an unnamed British liner. Titanic’s Orlop room occupies a different location. The [trial rack](../exterior/specie612.py) borrows only the idea of shelving. Its two bays, three ledges, retaining edges, braces and position are estimates. The source cannot identify Titanic’s linings or fittings. No valuables or shipment are assumed.

## Verification

After export, run `node viewer/check-612.mjs --geometry612`. Repeat without the option after route and register generation. The [probe](../viewer/check-612.mjs) checks the supporting plate, overhead and existing partitions, the view of the rack at both eye heights, all four blocked approaches and two paths in both directions at 1×, 3× and 6×. It tests a 420 mm square body to 1.82 m above the floor and checks support at all four corners. The route graph must stay entirely within the separate inspection. Repeat checks 556, 568, 577, 585, 589 and 594 for adjacent spaces.
