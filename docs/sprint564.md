# Study 564 · The cargo deck over the firemen’s passage

[Study 626](sprint626.md) revises the No. 2 frame grid, fits two pairs of side webs on each level and checks six approaches to the hatch. The earlier counts below describe the previous fit.

[Study 601](sprint601.md) fits the enclosure above this floor and adds a separate [tween deck inspection](https://rmstitanic.app/explore/?start=MOTOR601). Both lower bays and the crew passage remain separate.

[Stand on the port side of No. 2 hold](https://rmstitanic.app/explore/?start=HOLD2). Look up toward the ship’s centre. The view now crosses above the roof of the firemen’s passage. The lower route is still sealed off from the cargo. [Look up from starboard](https://rmstitanic.app/explore/?start=COVER2) to see the underside of the closed Orlop hatch.

![No. 2 hatch on the Orlop plan compared with the model position, and a transverse section above the protected crew passage](plan-564.svg)

## How far up did the passage go?

In the [limitations deposition on exhibit 4-a](https://titanicinquiry.org/lol/depositions/wilding04.php), Edward Wilding identifies the firemen’s passage under hatches 2 and 3. He puts its height at about 10 ft 6 in from the tank top, only partway to the deck above. He describes watertight sides and a protected trunk around the forward spiral stairs. On the model these sides used to continue to the Orlop ceiling. A 1.52 m wide strip of the ceiling was absent between the two sides outside the hatch. Across the hatch itself the model placed a second ceiling above the side portions of the cover.

The [official deck description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) confines Lower Orlop to the forepeak and No. 1 hold. Here the next deck above the tunnel is the Orlop. The [structural account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) distinguishes the watertight Orlop at the ends from the general cargo decks with large openings. The covered hatch here is a model of a closed working surface. Its watertightness is not established.

## Reading the drawings

On [Plate V, June 1911](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up), use 10,940 × 5,600 pixels, bow right. Scale each crop using [51 ft between B and C](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php), equal to 15.5448 m.

* **Orlop.** Crop 1,260 × 760 from (8420, 3220). B and C are near columns 868 and 265. The space is labelled for cargo or motor cars. The rectangle from columns 265–465 and rows 238–473 gives about 5.16 m along the ship and 6.06 m across. The enclosed spirals beside B are distinct from the hatch. No ladder side or separate crew door is clear.
* **Tank top.** Crop 1,200 × 860 from (8390, 4520). B and C lie near columns 823 and 229. The passage runs between the cargo spaces under the dashed hatch outline. There is no side opening here comparable to [the bunker doors at D](sprint521.md).
* **Profile.** On [Plate III](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n316/mode/1up) at 11,019 × 5,600 pixels, crop 1,610 × 990 from (8720, 1920). Lower B and C are near 927 and 340. Around column 600, the lines near rows 650, 759 and 875 are consistent with Orlop, passage crown and tank top. The crown to Orlop interval would be roughly 2.89 m if the two scales agree. The neighbouring step at B and differences in the positions of the spiral stairs require a separate fit. These plates are a comparative pair from the same publication.

Five pixels represent roughly 0.13 m. Taking C at station 6.6316 m gives a projected Orlop hatch centre of 4.05 m. That is **1.36 m aft of the model**. Keep the current 5.0292 × 6.096 m projection at station 2.69 m until the [C and D casing](sprint546.md), [G berths](sprint482.md) and lower deck drawings can be registered together. The upper gratings remain separate.

## What changed below

The panel runs from station −8.84 to 6.55 m inside the cargo lining. The transverse beams now span the centre outside the hatch. The aperture has one persistent closure, visible even with local detail unloaded. A [secondary account citing Beveridge and colleagues, volume 1, pp. 193–194](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/) describes No. 2 at Orlop as an exception without a raised coaming to ease moving motor cars. The flush fit is provisional pending direct confirmation. The cover’s thickness, four supports and six cross pieces are model choices.

| Fitted surface | Model height in metres |
|---|---:|
| Orlop deck and closed hatch top, level with the [mail floor](sprint518.md) | −16.300 |
| Deck underside | −16.390 |
| Hatch underside | −16.432 |
| Top of protected passage | −18.0796 |
| Passage ceiling | −18.1496 |
| Shared inspection height for Cargo and Pipe | −21.350 |

The 1.648 m between the passage crown and the cover is much less than the profile suggests. The shared inspection plane is about 3.07 m above the model keel. The report describes the inner bottom at roughly 5 ft above the top of the keel. Its datum and the height of any working platform need resolving together with the machinery spaces. The model’s G reference above the hatch centre is also about 2.95 m above the Orlop, against the report’s approximate 8 ft spacing. Do not infer the original usable clearance from this section.

X122 and X128 mark cargo handling. [X332](sprint318.md) remains a ladder proposal. The [cargo regulations](sprint541.md) support a means of entry during loading without locating a permanent descent. The two inspection walks below remain separate. No access through the tunnel roof, landing on the tunnel or walk across the Orlop has been added.

## Verification

Run `node viewer/check-564.mjs` after export. It checks 13,366 vertical pairs including 472 samples across the hatch edges, 590 end joints, 3,684 passage side positions, 1,228 roof pairs and 310 bearing positions. The narrowest sampled horizontal inset of the plate from the hull is about 275 mm. The 24 beam probes under the opening remain clear and 40 outside it meet the restored steel. At 307 stations, four lateral tests each cross the space above the protected passage. Repeat checks 37, 204, 318, 521, 541 and 546. All 366 tested No. 2 approach pairs still meet the fitted cover and D Deck plating.
