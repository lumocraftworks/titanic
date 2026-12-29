# No. 2 hatch · The gratings ran along the sides

[Study 607](sprint607.md) replaces the D slab and full-height enclosure below this grating. The standing view now reaches a raised cover on D.

At **GRATE546** on C Deck, look down through the port grating. From standing height the centre of the view reaches the floor on D. Sit down and the raised steel rim obscures much of that view. The middle of the hatch carries two rows of solid boards. Walk around the sides to see the reinforcing angle on the aft face.

![Plan of the two outside gratings and sixteen boards, with a section through the modeled casing to D](plan-546.svg)

## Reading the cover

[Bob Read’s cargo hatch study, pages 1 and 4–6](https://rms-titanic.fr/otb/armement/otb_ecoutilles.pdf#page=6) describes the weather deck fittings. The [second copy](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Hatches.pdf#page=6) is the same reconstruction. Read gives 20 ft across by 16 ft 6 in along the ship, three transverse beams, closely spaced cleats and reinforcement on the after face. Retain the [study 11](sprint11.md) nominal 30 in coaming and 12 in free corner radius. Show the boards and gratings exposed to explain how air could pass through. The canvas and bars used in heavy weather are omitted. The model does not fix their state on any particular day.

* **Plan.** Render page 6 at 4,900 pixels high. Crop figure 9 to 1,090 × 920 at (1340, 3090). Bow is up. The outside edges lie near columns 70 and 1032. The two edges of the board field lie near 171 and 931. Their span gives about 4.82 m from 6.096 × 760 / 962. Count eight boards across, divided at row 443 into forward and after banks. A grating on each side has six columns by 24 rows per half, with three centres lost at each rounded corner. That gives 564 openings. The earlier [generic cover](../exterior/hatches.py) had the solid and open portions reversed and left a cap under the openings.
* **Elevations.** Render the same page at 2,500 pixels high. Crop figure 8 to 968 × 796 at (482, 390). The approximately 835 px span and 12 px rise suggest an 88 mm crown. Use 85 mm. The after angle spans about 641 px, giving 4.68 m. Use 4.67 m. The projected fastenings suggest 19 cleats at each end and 17 on each long side. Interpret four additional marks on each side as securing eyes.
* **Fit choices.** The [new assembly](../exterior/hatch546.py) has a 603 mm board pitch, small seams and a 49 mm board thickness. Repeat the diagonal end marks as two lifting eyes per board, including where marks by the centreline are unclear. The centre beam supports the butt joint. The other two sit halfway along each bank. The attachment details, spacing of the beams, bar gauges and 33 mm casing thickness are estimates. The sleeve draws inward by 3 mm at its lower edge to avoid two visible faces occupying the same plane.

## Why the view stops on D

Keep the mouth centred 2.69 m aft of the forecastle break. Cut only the [C well slab](../exterior/recess.py) inside the rim. Replace the solid [D casing](../exterior/lower.py) with four walls and retain the whole obstacle on both decks. The floor below is a **model limit**. The [D comparison plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) and [joint 1911 Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) leave the lower alignment unresolved. On the lower arrangements No. 2 reaches bulkhead C. Extending the present weather opening vertically would miss it. The earlier G layout also differs from the [fitted stair approaches](sprint468.md). The evidence does not decide between a change in plan and an offset in the trunk.

[Symons’s testimony](https://www.titanicinquiry.org/BOTInq/BOTInq10Symons01.php) concerns [No. 1](sprint528.md). It cannot establish what a person would see below No. 2. Neither a historic watertight cover at D nor a ladder position is established. The separate walks in Hold003 remain separate.

## Check the exported model

Run `node viewer/check-546.mjs` and repeat with `--shell-only`. Both runs reach D through 564 of the 576 grating test positions. The other twelve hit the rounded corners. All sixteen board centres stop a ray. The three beams, inside faces and sleeve overlap pass from both sides. At the start and its starboard counterpart, 10 of 90 oblique rays seated and 72 standing pass at least 100 mm below the rim. These oblique counts measure visibility through the cover, independently of how far a ray travels below it.

The persistent assembly has 2,088 triangles. Streaming in the nearby fittings adds 5,416. The full check also probes the 32 lifting eyes, 72 cleats, eight side eyes and after angle. Along each side on C and D, walk between stations 1.06 and 5.06 m in both directions at 1×, 3× and 6×. All 24 passes clear the casing and attempts to walk into it stop.

Repeat `node viewer/check-541.mjs`. This supersedes the [study 541](sprint541.md) observation of C plating inside No. 2. No tested axis now hits the C slab. All 366 No. 2 approach pairs still meet D and the lower cover. Across both hatches, all 551 pairs still meet their lower covers. **No additional crew route opens.**
