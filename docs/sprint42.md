# Sprint 42 · Between the Grand Staircases on B Deck

Start at **BPORT** facing aft. Press **E** or tap **Open** at the forward baize door. Continue straight past the private suites and the cross passages. Open the second door to enter the after Grand Staircase hall. The broad centre flight leads up to A Deck. The side flights descend to C Deck. To return by the opposite passage, start at **BSTBD** looking forward. **BMID** looks across the ship between the four inboard cabins.

## Evidence and scale

The [B Deck strip of court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) shows port above the centreline and the bow to the right. Follow the passages from the forward stair hall along the inboard walls of the B-51 and B-52 sitting rooms. Both continue past the private promenades toward the baize doors beside the engine casing. Each hall can be reached with all cabin doors shut.

| Landmark | Model registration in metres | Confidence |
| --- | --- | --- |
| Forward hall and private suites | The [suite study](sprint30.md) sets the forward entrance at station 64.60 and the aft promenade end at 79.84. | Existing controls. The new leaves use the existing 1.14 m rough openings. |
| B022 and B023 | Continue the suite passage centrelines at x ±3.96 between the 3.30 m casing and 4.62 m partition. The old register estimated ±5.80. | Two passages documented. The 1.32 m nominal width, continuous alignment and exact hinge locations are inferred. |
| B-99 through B-102 | Three cross passages at stations 83.10, 88.40 and 93.70. | The plan shows the four three-berth rooms, with doors facing the middle crossing. End bath and service partitions are simplified. |
| Stewards’ stair | Cross behind the existing flight at 116.90. The horizontal run stays clear of the stair opening. | Stair anchor from the existing service study. Connection and rail returns inferred. This is a service route. |
| After hall | Two 1.14 m openings at 129.00 beside the engine casing, leading to the stair foot at 135.41. | Hall connection documented. Exact station and door hardware inferred. |

The previous model filled the 49.16 m between the promenades and after hall with solids around the separate service stair. The two new passages span **64.40 m between the baize doors**. The transverse positions of the two ends are constrained by existing geometry. These distances come from the model.

## Rooms and uncertainty

The repeated arrangement in the strip gives six groups per side. Each has two outboard bedrooms, an inner bedroom and a shared approach beside the bath. The model uses adjustable bank limits in [mid42.py](../exterior/mid42.py). It includes B-57 through B-92 and B-99 through B-102, plus 12 baths. Search for **B58**, **B100** or **BT58**. The last group is stretched to the current after hall anchor and needs a frame-by-frame comparison.

The [B Deck berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) informs the folded upper berths. The [period illustrations](https://www.encyclopedia-titanica.org/passenger-accommodation.html) guide the bed and washstand shapes. Furniture locations, fixture types, shared bath access and door swings are inferred. Existing window stations are retained with opaque inner panes. The small wardrobe partitions, service rooms at the casings and the B-93 through B-98 branches beside the after reception room remain unfinished. No textures were added.

X680, X684, X1224 and X1225 retain the entrance IDs. X1044 marks a closed boundary at the third uptake. The proposed B stop of X185 and X186 lies inside the revised engine casing envelope at x +2.95. It remains unconfirmed and has no walkable opening.

## Reproduce the checks

1. Rebuild the [viewer and Blender assets](../README.md). Run `node viewer/check-routes.mjs --survey`, then `python3 plan/paths37.py` and `python3 plan/check.py`.
2. Run `node viewer/check-42.mjs`. Both halls and the A–B–C journeys are tested in both directions at 1×, 3× and 6× with only the two doors on the selected side open. Additional tests visit each fitted room, target each door from both sides, sample swings against fixture footprints and check atlas connectivity.
3. Run `node viewer/check-29.mjs`, `node viewer/check-30.mjs` and `node viewer/door-audit.mjs` to verify rigid motion, independent deck collision, prior suite walks and the generated schedule.
