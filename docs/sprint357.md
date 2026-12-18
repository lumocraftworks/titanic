# Study 357 · First-class cabins D-38 and D-39

From **CROSS353S4** walk inboard to the two doors near the centreline. D-39 is on the starboard side of the partition and D-38 on port. Both doors open aft into the bedrooms. **D38** and **D39** look toward the two basins. Each room has two lower beds and a folded upper. Twelve other entrances along this passage remain closed for study.

![D-38 and D-39 fitted plan, folding upper positions and door swings, compared with ten printed centre marks](plan-357.svg)

## Reading the print

In the [Steamship Historical Society of America, Vincent M. Love Collection, L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), open [image 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg) at 6000 × 4000. The bow points right, port is up. The two cabins lie between columns 3078 and 3285 and rows 1831 and 2201. The deck key near columns 3910–5790 and rows 2520–3060 identifies number 2 as a folding Pullman upper. The index in [image 2](https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg), columns 602–1162 and rows 3140–3400, gives the fitting abbreviations.

* Berth 1 and upper 2 share the **outboard wall** of each room. Number 3 stands on the centreline side. Continuing the arrangement of [the nearby tandem rooms](sprint332.md) would reverse them.
* Both W.B. marks lie against the aft boundary adjoining the baths. Each D.T. sits beside the centre partition and each W against an outboard division at the entrance. The unidentified trapezoids near the two tables are left open for research.
* The photograph of C-9 on the same sheet informs the spindle ends, folded panel and mirror surround by analogy. The print provides the room-specific arrangement. The profiles, exact hardware, tap and shelf positions, pillow ends, door widths and swing remain fitted. The berth numbers do not establish occupancy.

## Registration

The [study 291 controls](spaces/d291.csv) place the forward edges at 20.325 m port and 20.459 m starboard. The aft limits are 23.770 m and 23.882 m respectively. The fitted rooms share the [forward crossway](sprint353.md) at 20.365 m and the [bath partition](sprint316.md) at 23.830 m. Wall centres are x −3.040, 0 and +3.020 m. The two 700 mm leaves retain the estimated printed centres at −1.9868 and +1.7474 m. Their unequal offsets reflect the trace. Room numbers printed over these openings make the jambs difficult to read. The assumed inboard hinges leave both wardrobes approachable.

[Ten furniture centre marks](spaces/d357.csv) use the same top-left origin as study 291. Interpolate u from the aft to the forward inside face of each room and v from the port to starboard inside face. This local test is independent of the full-ship station uncertainty. The greatest differences for each fitting were about 51 mm for the pair, 112 mm for berth 3, 49 mm for the table, 76 mm for the basin and 53 mm for W. Both lower beds retain their 1.974 m lengths.

D-38 keeps the previous D146 reservation, and D-39 follows the published crossway entries. The two existing entrance markers now refer to moving doors with physical stops. The register appends the study 346, 353 and 357 leaves in study order so earlier assembly numbers stay stable. The viewer identifies the printed arrangements and estimated joinery separately. No historical completion rating is awarded.

## Reproduction

Rebuild the geometry, atlas, door and opening registers, survey and route graph before running `node viewer/check-357.mjs`. This checks the forward doors from both sides, compares the ten centre marks, sweeps the leaves in one-degree increments including the projecting handles and tests the folded panels and mirror positions in the streamed cabin model. The first browser inspection showed two thin vertical lines behind the basins. The shared wall now spans all four bath fronts without interior end caps.

The fitted pair contributed 2,808 furnishing triangles. The scratch check covered 120 manual and guided traversals at 1×, 3× and 6×, with at least 43 mm sweep margin. It checked 479 floor and overhead pairs and 40 probes through the new centre partition. Both room starts join the same route graph as the racquets stair and the two ends of the crossway. These tests describe access in the model. They cannot establish the original hand of a door.
