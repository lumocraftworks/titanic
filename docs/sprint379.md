# Streaming the bridge region by station

Start in the [forward B Deck passage](https://rmstitanic.app/explore/?start=BGRAND). Back up to station 33 m and walk aft. Open the two port baize doors at 50.68 m and 64.60 m, cross the 65 m boundary and return to the Grand Staircase. Open Stats to inspect the requested groups.

![Peak required bridge geometry and the spans of the five B Deck fitting groups](plan-379.svg)

## What changed

The [previous export](https://github.com/lumocraftworks/titanic/blob/0c16c42adff245431bd9f49c816ed442e1c8920c/exterior/build.py) selected bridge geometry by height alone. At a height of −5.40 m, the four overlapping groups cost 1,002,328 triangles. The new peak is 718,500, down 28.3%, including the [new B Deck beds](sprint382.md). The existing regional limit of 1,050,000 and individual file limit of 500,000 are unchanged.

This measures the maximum sum of required bridge triangles at one station and height. The shared hull, neighbouring regions, optional details and warm cache add to the scene. The [budget calculation](https://github.com/lumocraftworks/titanic/blob/0c16c42adff245431bd9f49c816ed442e1c8920c/viewer/stream-budget.mjs) samples all lower endpoints of the overlapping closed intervals. It does not predict frame rate.

## Keeping assemblies together

Sixteen groups cover Boat and B Deck furniture, lower bunks, washstands and bath fittings. Each belongs to the nine-metre interval containing its origin. Actual vertex bounds determine visibility with nine metres of longitudinal reach and two metres of vertical margin. The bed ends travel with their bases. The viewer queues upcoming groups by distance in either direction. Doors, glass and passage surfaces stay whole. The exposed weather group remains available down to −8 m, and the forward Grand Staircase canopy stays available below that.

## Reproduction

After the Blender export run `node viewer/check-77.mjs`. It compares the complete regional GLB with the partitions, including 433,810 bridge fitting triangles checked for vertex positions, winding, normals at delivery precision, material and multiplicity. It checks both sides of each station boundary. For a hosted build run `node viewer/test-228.mjs https://rmstitanic.app/explore/ --bridge --quick` and repeat with `--compact`. An initial uninterrupted walk stopped at the first closed leaf at 50.42 m. The revised test verifies that each door offers Close after the walker selects Open. These runs exercise the five B Deck groups at 6×, standing on desktop and seated in a phone-sized Chromium viewport.
