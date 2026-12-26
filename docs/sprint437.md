# 437 · Four inside cabins beside the forward uptake

[Stand inside E-11](https://rmstitanic.app/explore/?start=EINNER437) or [approach E-14 from the alley](https://rmstitanic.app/explore/?start=EALLEY437). The numbered rooms sit across the passage from the outer cabins. Each has its own door. A fifth entrance serves the space labelled for the stewardess. Its contents remain unknown.

![E-11 through E-15, the stewardess space, their five doors and a larger plan of E-11](plan-437.svg)

## Reading the drawings

On the [White Star passenger plan, Love Collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), open [photograph 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) at 6000 × 4000. Inspect 750 × 245 pixels from (2540, 3070). Forward is right. Read E-11, E-12, E-14 and E-15 in red. There is no E-13 in the sequence. The plan places a single black 1 beside the alley in each room. It shows a gap between the bed and a small W at the after corner. A separate stewardess label follows the last bedroom.

[Photograph 002](https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg), at 5085 × 3934, has an index at (602, 3140), 560 × 280. W means wardrobe, W.B. wash basin and D.T. dressing table. The washstand faces outboard from the after inboard corner, and the dressing table stands against the forward partition. The stipulated water supply on the index runs through D Deck. We left E Deck tap arrangements open. The repeated stippled rectangle is interpreted as a settee, following the comparable [D Deck inner rooms](sprint326.md).

The E Deck note on 004, at (3770, 3300), 2120 × 600, lists these four rooms among those equipped to take an upper Pullman berth on request. The reconstruction shows a single lower bed in each. Actual occupancy and installation of an upper on the voyage remain unresolved.

## Where each door belongs

Compare the [E Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) rendered at 26,000 pixels wide. Crop 2260 × 760 from (17120, 1590). Five entrance symbols face the same alley. The long uptake casing adjoins the inboard side. The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives class counts for the passage, without assigning these cabin numbers. See [study 438](sprint438.md) for the allocation question.

Use the [registration in study 424](sprint424.md) for the passenger sheet. For the comparison drawing, line up columns 19327 and 17720 with the branches at 28.10 and 44.55 m. Both sets of doorway estimates are approximate. Dimensions below are metres aft of the forecastle break.

| Room | White Star estimate | Comparison estimate | Model entrance | Model limits |
| --- | ---: | ---: | ---: | ---: |
| E-11 | 32.87 | 33.29 | 33.30 | 30.85–33.95 |
| E-12 | 36.01 | 36.55 | 36.40 | 33.95–37.05 |
| E-14 | 39.20 | 39.41 | 39.50 | 37.05–40.15 |
| E-15 | 42.37 | 42.59 | 42.60 | 40.15–43.25 |
| Stewardess | 45.46 | 45.33 | 45.48 | 43.25–46.10 |

The modeled rooms run from x = 3.65 to 6.18 m starboard. A trial placing the four 650 mm leaves 520 mm forward of each after partition put their swings into the wardrobe envelopes. Moving the centres another 150 mm forward let them clear both the 1.974 m bed and the shallow case. The walking check then caught the open E-11 handle at shoulder width. Keeping the hinge fixed and widening all five leaves to 690 mm moved their centre lines 20 mm aft, clearing the 420 mm walking envelope. The 210 mm wardrobe depth follows the provisional D Deck recess. Its section, the door hands, mirror, pillow ends and furniture profiles remain estimates. The old estimated passage at station 34.71 is now a solid wall beside E-12.

## Checks on the exported model

The [geometry](../exterior/inboard437.py) follows the passage grade under the existing D Deck slab. The ceiling measures about 2.62 m above the walking surface. The casing boundary remains closed. The four numbered rooms add twenty fittings and four washstand mirrors.

After export run `node viewer/check-437.mjs`. It tests 845 floor and overhead pairs, the five door openings and the solid casing side. Across 905 half-degree samples the moving assemblies stay over 18 mm from the furniture. Both approaches to every entrance passed. The 408 directed walks cover the two approach stations, both directions, three speeds and two door settings. The [mirror test](../viewer/check-220.mjs) checks the exported glass faces.
