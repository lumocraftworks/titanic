# Which repeated parts still save bytes?

[Compare the rankings](https://rmstitanic.app/research/reuse.html) in the object register. Select **Meshopt + Brotli** to see the new trial. Switch to **Gzip before encoding** to see how the same parts ranked with the earlier method.

![Trial savings for selected object groups, including two cases where sharing would increase size](plan-491.svg)

## What changed

Of 1,778 object groups, 925 showed some potential to shrink within their own file. Another 484 that looked promising under gzip now grew. The other 369 were neutral. These measurements are estimates for selecting work. The change to the register adds no geometry dependencies to the viewer.

* **Furnace92** led the within-file trials. Reusing matching parts saved 20,076 bytes across seven files. Allowing references to other files improved that by only 3,569 bytes. Next compare a complete furnace file and include the cost of restoring all 2,970 local matches.
* **Cabin** led the combined trials at 59,680 bytes, including 14,067 bytes available locally. The remaining 45,613 bytes assume earlier files are available. Fetching a remote group to complete a single room can erase that gain.
* **RoomLeaf** grew by 13,292 bytes locally. The older gzip trial suggested a saving of 958,686 bytes. Keep the existing door geometry, motion and feedback references.
* **CabinBunk63** grew by 65,529 bytes locally. A common bed shape can still require a separate position correction for every copy.

## How to reproduce the comparison

Run `node viewer/reuse414.mjs` after exporting in Blender. The [original inventory](spaces/reuse414.csv) and [encoded estimates](spaces/compressed491.csv) use the same mesh groups, partitions and matching rules. Join on family name. The second file ranks within-file results first. Run `node viewer/check-491.mjs` to check coverage and ordering.

In each streamed file, the trial measures each family separately after applying the existing fixture sharing. Matching requires the same material, relative indices and normal bytes. For each copy the trial charges a 32-byte reference and the bit corrections required to restore the original floating-point positions. The reference keeps the original face order. We encode positions and indices with [Meshopt](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) at the same 1,024-byte threshold used for delivery. We then compress those streams, normals and references together at Brotli quality 7.

The comparison excludes file headers, a new decoder and browser assembly time. Compressing each family separately also misses interactions between families in a complete file. Do not sum the two columns or add them to the [verified file measurements](spaces/codec418.csv). Adoption requires a complete transfer comparison, memory and timing checks, restored face picking, independent eviction and 6× walks on both browser profiles.
