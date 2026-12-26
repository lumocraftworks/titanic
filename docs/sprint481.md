# Eight G Deck lights beside No. 2 hatch

[Look through light 184 from the port passage](https://rmstitanic.app/explore/?start=GSPUR481). For the seated view, look up slightly toward the upper half of the glass. [Light 165 in the port cabin](https://rmstitanic.app/explore/?start=GPORT469) gives a narrower standing view over the upper berth.

All eight hull openings remain transparent. In the [new layout](sprint480.md), five have verified standing views from the floor. A berth runs across each of the other three. They still admit light, though a visitor standing in the aisle cannot line up with them in the floor samples we tested.

![Plan comparing both spurs, cabin berths and the previous lining position](plan-481.svg)

## Why the inner ends moved

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) counts 26 rooms for 106 third-class passengers in this compartment. The [comparative plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) shows open berths. The Titanic panel in [Paul Lee’s comparison](https://paullee.com/titanic/g_deck_comp.jpg) shows partitions and cross passages. We used that last source for the arrangement, with [the registration limits recorded in 480](sprint480.md). The exact lining positions and [bed orientations](sprint482.md) remain estimates.

We kept the exterior centres, glass and nominal diameters from the [window survey](spaces/windows28.csv). The model uses 220 mm on the port side and 230 mm on starboard here. The plans do not establish this small difference, the extent of each recess or the individual fitting details.

| Lights | Current location | Inner face from centreline | Verified view |
| --- | --- | ---: | --- |
| 165, 175 | Forward port room | 8.013 m | Standing |
| 168, 176 | Forward starboard room | 8.013 m | Standing at 176 only |
| 184, 185 | Ends of the transverse passages | 8.563 m | Standing and seated |
| 195, 198 | Aft rooms | 8.563 m | Opening behind transverse berth |

The straight lining in [study 469](sprint469.md) stood 7.643 m from centreline. The two new faces shorten those recesses by 370 and 920 mm. The four aft inner mouths retain the trial’s 10 mm rise, a model clearance allowance. The old seated views at 165 and 168 no longer apply. The two new seated views are at the ends of the passages. The old standing claims at 168, 195 and 198 have been withdrawn.

## Room to stand

The first export exposed a clash between the end post and the fastener at 175. Moving just the port outer stack 23 mm inboard cleared the fitting. A triangle intersection test checks all the new frames and trim against the G Deck port hardware. Both viewer starts also have a direct ray through the glass.

For the three transverse stacks the test tries every clear point on a 20 mm grid in the room with doors closed. It projects the possible range of horizontal sightlines through both ends of the recess. All 1,547 points at 168 and 2,474 each at 195 and 198 miss even with a generous opening radius. This test covers the sampled floor positions only. Someone on a berth would have a different view.

[The measured register](spaces/sightlines481.csv) keeps the aim offsets and 1 mm vertical samples at standing and seated height. Blank eye fields mark openings with no verified visitor position. At 175 only 22 of 201 standing samples reached the glass. At 184 the count was 121, with another 67 at seated height.

Run `node viewer/check-481.mjs` after export. It checks 592 rays in both directions combined, 288 rim and wall locations, 40 door clearance cases and 90 walks at three speeds and frame rates. The cabin walks use an open door. The eye positions also clear each leaf opened separately and all leaves closed. `node viewer/check-469.mjs` preserves the old measurement record and retests the three unchanged baggage lights.
