# Can you see past the new furniture?

[Stand beside bed 3 in E-4](https://rmstitanic.app/explore/?start=EWINDOW443). Look over the mattress toward the ship’s side. Compare this with the [light at the end of E-20](https://rmstitanic.app/explore/?start=ELIGHT439). Both have clear paths to the glass from standing height. Seated, the E-20 opening can look entirely dark.

![Paired standing and seated samples for twenty E Deck lights](plan-443.svg)

## Before and after furnishing

The [White Star passenger plan](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) and its [key](https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg) locate fittings relative to the beds. The [registered profile](sprint424.md) constrains the glass. We held those glass positions fixed when [moving four beds](sprint440.md) and fitting the [outer](sprint441.md) and [inner](sprint442.md) rooms.

At each of twenty stations we sampled the centre line of the pane every millimetre, from 150 mm below the centre to 150 mm above it. A ray must reach the correct glass without touching opaque geometry. The 1.65 m standing and 1.15 m seated eyes use the positions from [study 430](sprint430.md) and [study 439](sprint439.md). Their distances from the wall sometimes differ. The [sample register](spaces/visibility443.csv) records both positions, in metres from the centreline, and the first and last clear targets, in millimetres above the glass centre.

All 12,040 results agree with the [unfurnished test baseline for these fittings](https://github.com/lumocraftworks/titanic/tree/7ebe4beaccbee3f9eb27df68ec579ec8ebf5c6c5). Twenty standing positions and sixteen seated positions have at least one clear sample. E-10, E-17, E-19 and E-21 retain their seated sill obstruction. In E-20 only four seated samples clear the rim, from 131 through 134 mm. A screen pixel can easily miss this narrow strip.

The chart measures one vertical slice at each eye position. Off-axis views, the area visible through the pane and the ship’s actual sill heights remain separate questions. The light at 16.25 m still has no secure assignment.

## Recheck the exported rooms

The [washstand update](sprint444.md) moved some of the sample points. Run `node viewer/check-443.mjs` to verify the [revised observations](spaces/visibility444.csv) and compare every unchanged eye position with the original baseline. The test includes regional meshes and their streamed sections. The separate mirror check matches all six washstand mirrors to their basin footprints. Inspect the [washstand in E-8](https://rmstitanic.app/explore/?start=EBASIN441) and the [alley-side furniture in E-9](https://rmstitanic.app/explore/?start=ECASE442) at both eye heights.
