# Fifteen F Deck sidelights beside No. 2 hatch and the court

[Stand by light 164](https://rmstitanic.app/explore/?start=FPORT465) and look out to port. Farther aft in the same row, light 194 gives a much narrower view. The hull curves away from the cabin lining. At 194 the glass sits 3.035 m beyond the inner face of the wall. Only 24 of 201 points on the test line were visible from standing height, all below the centre of the glass.

![Section at light 194 and standing and seated comparisons for all fifteen openings](plan-465.svg)

## Where the cuts belong

The [F Deck comparison plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) locates the accommodation groups, stair and court. The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the distribution of accommodation. The [joint brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) illustrates tiered berths and a washstand. None identifies the exact fittings behind each light.

We retained all fifteen exterior centres and nominal diameters of 220, 230 or 250 mm from the [registered profile](skin.md) based on [Bob Read’s modern drawings](https://titanic-cad-plans.website/titanic-plans/). The [room assignments](../viewer/marks465.mjs) follow the [working cabin layout](sprint139.md). The long straight sleeves joining the walls to the glass are provisional. An original transverse section could change the lining position, splay or even which compartment saw the glass.

| Location | Port lights | Starboard lights |
| --- | --- | --- |
| F005 and F006 beside No. 2 hatch | 164, 174, 190, 194 | 169, 177, 191, 196 |
| F009 and F010 cabins farther aft | 204, 281, 294 | 206, 222, 229 |
| F010 approach beside the mail stair | — | 239 |

Two partitions needed attention before cutting the lining. At 174 the [forward divider](sprint464.md) moved from station 1.760 to 1.710 m. Its nearest face now lies 153 mm from the light’s axis. At 281 the divider moved from 19.800 to 19.670 m, increasing clearance from 13 to 143 mm. Both changes retain the door centres. [The fitting study](sprint466.md) also moves the washstand at 204 onto the transverse wall, places the opposite stands clear of 206, 222 and 229, and changes the pillow end beside 294.

The four lights 122, 133, 143 and 152 now fall alongside F091 in the atlas. The plan suggests rooms between the landing and the skin. We left the lining intact there until those boundaries are resolved. The passage at 239 has a direct exterior wall and keeps its passage identity.

## How much can a visitor see?

The [sightline register](spaces/sightlines465.csv) records a standing eye at 1.65 m and the aim for every light. The seated eye at 1.15 m has clear paths at 204, 206, 222, 229 and 239. From the listed positions aim respectively 50, 46, 56, 56 and 60 mm above centre. The remaining ten seated scans found no clear samples along the tested lines. The shortest standing view, at 194, spans −88 to −65 mm relative to centre. These measurements describe the exported model.

* `node viewer/check-465.mjs` tests 1,110 rays in both directions, 540 rim and wall positions, 20 eye paths and 6,030 vertical samples. It checks body clearance with each of twelve nearby doors opened individually at each eye position. Use `--write465` to regenerate the register.
* `node viewer/check-139.mjs` checks the surrounding cabins and fittings. `node viewer/check-244.mjs` checks the full depth from the exterior through to the inner face.
* `node viewer/check-433.mjs` compares against the [original lining survey](spaces/lining433.csv). Ten old flags cleared, including the passage at 239. Lights 174, 190, 191, 194 and 196 lay beyond that survey’s 2.25 m limit. Of the 162 observations still open after this study, 31 on E, 41 on F and 37 on G coincided with room walls. Another 53 needed individual assessment. [Study 469](sprint469.md) follows the G Deck openings.
