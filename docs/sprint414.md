# Where repeated geometry costs the most

[Search the shipwide register](https://rmstitanic.app/research/reuse.html) by fitting, mesh name or region. Try “Furnace”, “Bunk” or “Dining25”. Select the file comparison to see what the existing shared fittings save.

![Five groups ranked by potential savings inside individual files, with a second estimate allowing matches between files](plan-414.svg)

## What the viewer already saves

At the time of this survey, [29 complete files](spaces/savings414.csv) measured 17,982,249 bytes before and 13,781,806 after the [existing packing step](https://github.com/lumocraftworks/titanic/blob/135792f4cc48ac00e6462a2cead574281eeb8b04/viewer/pack-fixtures.mjs), using gzip level 6 in both cases. That saves 4,200,443 bytes if you fetch all 29 once. A walk loads a subset and server compression may differ. This survey adds no new compression to the viewer.

## How to read a candidate

The first [inventory](spaces/reuse414.csv) covered all 118 streamed geometry files, including the exterior and machinery. It counted 8,267,658 stored triangles in 1,746 name groups after existing fixture sharing. A single cabin group can contain several kinds of fittings. A single fitting can span multiple materials. These counts describe [mesh data](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#meshes), so they cannot establish how many washbasins Titanic carried.

The survey splits triangles only where the vertex ranges separate cleanly. It compares blocks of 12 to 19,999 triangles within a group and material. It checks translated positions, local triangle indices and normals. Candidate positions must agree within 0.03 mm. The trial saves the rounding differences and verifies every reconstructed coordinate bit for bit. Rotated, mirrored or differently ordered copies can escape detection.

For each group we gzip the position, normal and index streams together per file. We repeat with one template per match and a 32-byte record plus rounding corrections for each copy. One trial starts fresh in every file. The other can reuse earlier files in alphabetical order. Compare the two columns independently. Adding them would count the same copies twice. A negative result means the trial grew.

## Which change to try first

RoomLeaf has the largest local opportunity, but every moving door needs its own identity and pivot. Dining25 gives us a single-file trial without a new network dependency. Furnace92 lets us measure what crossing regions adds. The hull requires a separate comparison after its existing mesh compression.

These trials omit container and lookup costs. A remote template could require an extra download on a cold start. Before adopting any candidate, measure the final files and browser assembly time, memory and 6× walking on desktop and mobile. Check historical variants, motion, collision, visibility and feedback pick targets.

After each geometry batch, rebuild the inspection files and run `node viewer/reuse414.mjs --write414`. Run it again without the flag to check both registers. The live tables follow the newest export. This figure records the first survey.
