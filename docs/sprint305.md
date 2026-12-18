# Study 305 · A separate entrance for the swimming bath

Search **BATH305**. Open the ribbed sliding plate just forward of the stair landing. Turn to starboard and follow the passage across the ship. Open the hinged door on the forward side to enter the pool. The steel wall opposite that door remains solid in this model.

![F Deck bath approach after the inboard correction](plan-305.svg)

**Registration remains provisional.** This fit tests the order of entrances at the current atlas bulkhead, s 56.0092 m. Study 310 is checking a step in the division above the coal bunkers. A fit to the side lights would move the crossing and approach about 1.83 m forward. The clearance at light 600, the machinery samples and the shower and bench clearances below apply only to the present registration. Check those again before moving the lobby. No remote operating plate has been placed on E Deck.

## How the plan changed

[Study 303](sprint303.md) found one physical opening carrying two markers. The two entrances now work independently. The former gap at x +5.98 m has been closed. Coordinates are metres to starboard of centre and aft of the forecastle break.

| Opening | x | Station | Evidence and limits |
| --- | ---: | ---: | --- |
| X154 inboard crossing | 2.8702 | 56.0092 | [Wheat, questions 10923–34](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat01.php) establishes the inner position of the pair. The [lateral door table](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) supplies a trial centre and 0.9144 × 1.9812 m size. The hand-worked arrangement follows [study 287](sprint287.md). The aft face, stowage direction, travel and fittings are provisional. |
| X726 swimming bath | 9.4869 | 54.34 | A distinct hinged entrance opposite the outer crossing appears in [Halpern, figure 4](https://www.titanicology.com/Titanica/LifeboatLaunchTimesList%26TrimPart1.pdf#page=9). Reuse the 0.88 m opening and align its centre with the published outer offset. Exact width and swing are inferred. |
| Outer watertight position | 9.4869 | 56.0092 | **Unbuilt.** The outer closure belongs between this passage and a second passage beside cooling. The current shampoo slab blocks that return. Retain the disputed port X153 pending a complete replacement and accessibility checks. |

With the [303 registration](sprint303.md), the forward passage wall in figure 4 is around 54.07 m. The first trial at the old service return, 54.47 m, would bury 31 mm of the brass lip of F light 600 at 54.65. Put the new wall on the last shower divider at 54.34 m, removing the duplicate panel. The forward face aligns with the end of the 1 m shower entrance. The aft face leaves 99 mm to the lip. The clear depth to the bulkhead lining is about 1.58 m. The bench is 2.40 m long at station 53.07 to clear the partition and the turn around the pool. Its exact size and location are conjectural.

Reserve F023 across the aft end of the bath service strip. Its inboard limit of +2.05 m gives space for the door and jamb clear of the stair. Reduce the F022 reservation at F Deck only. Check the machinery directly below. Neither the G Deck casing nor the engine-room routes change. The forward part of F023 still needs a service layout. X1075 remains a review point against the closed cubicle wall. The source does not locate a door there.

## Why the outboard room still needs work

[Parks Stephenson’s account of the 2005 survey, post 19](https://www.encyclopedia-titanica.org/community/threads/the-watertight-door-control-as-seen-by-mrharder.17592/page-2) distinguishes the steelwork by the stair from the outer crossing opposite the pool. It supports an inboard cooling room screened from the hull by a passage and other rooms. [James Cameron’s account](https://www.nationalgeographic.com/magazine/article/titanic-shipwreck-underwater-exploration-james-cameron) records entry to the tiled room. The imagery does not supply station measurements.

Trace the electric bath, two shampooing rooms, access to cooling and the internal screens together before opening the outer position. The [secondary dimensions in post 8](https://www.encyclopedia-titanica.org/community/threads/turkish-baths-size.55065/) suggest testing a passage 1.0668 m wide and 10.82 m long. They cannot establish the wall lines independently. Revisit the hull-side screens in [264](sprint264.md) with this trial. Preserve the side lights.

## Checks

Run `node viewer/check-305.mjs` on the regenerated model. It checks both sides of the moving plate, closure with a visitor in the way, independent operation of the two doors, the solid outer position, 18 directed passage walks at 1×, 3× and 6×, 633 support and headroom pairs and 315 samples below the added floor. Repeat 29, 33, 36, 52, 246, 277, 281, 287, 290, 298 and 303, the door audit and the full route survey. The updated 303 follows the longer way through both entrances. Its earlier diagram records the pre-correction state.

## Results on the integrated model

The slide is added after the existing numbered assemblies. X158 and X159 still control the two dining slides. The bath passage passed 18 traversals, 633 support pairs and 315 checks below the new floor. The minimum measured headroom is 2.445 m on the current station. See the [independent frame check](sprint310.md) before transferring this result to another station.

The [approach register](spaces/approaches216.csv) keeps X1075 as a closed review point. It leaves 24 proposed doors in that study’s sample of 191. The [regression check](../viewer/check-216.mjs) verifies the change against the access and opening lists.
