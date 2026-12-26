# Would sharing cabin parts actually make the ship smaller?

**The cabin experiment made downloads 38,486 bytes larger.** [Study 491](sprint491.md) had suggested a local saving of 14,067 bytes. That first screen compressed each family separately. A visitor loads whole regions containing neighbouring geometry, materials and metadata.

![Whole-file savings compared with estimates for seven groups](plan-495.svg)

The diagram and figures below use the [original measurements](https://github.com/lumocraftworks/titanic/blob/2deeb35944f6431231ae6a02dd26d9dc27076a4e/docs/spaces/whole495.csv). [Study 499](sprint499.md) separates the forward firing floors. The downloadable register tracks the current files.

## A furnace door and a cabin behave differently

[Visit boiler room 6](https://rmstitanic.app/explore/?start=BOILER6). Across seven files, ordinary records for repeated furnace components cost 12,979 bytes more than the original. Put the references in columns and encode successive differences instead, and the same experiment saves 11,154 bytes. Even then the bridge hold grows by 4,407 bytes. The six fire-room files alone save 15,561 bytes before any decoder cost.

Passenger tables save 14,060 bytes in the three files tested. Dressing tables save just 915 bytes across four. A repeated face can already be cheap after compression. Its address, translation and rounding corrections may cost more than sending that face again.

## What the comparison includes

Run `node viewer/reuse414.mjs --whole495` after the normal Blender export. The [seven groups](spaces/whole495.csv) were chosen by the local column of the [encoded ranking](spaces/compressed491.csv). Each of 32 trials changes one group in one file. Compare the complete compressed file with the same file after replacing matched ranges with zeroes and appending a trial record. Never total the groups as one release. Some share the same download.

* Preserve earlier fixture sharing, packed normals and the original order of mesh primitives. Exclude primitives that share attribute or index storage, since writing a placeholder there could destroy another copy’s template.
* Retain the first matching block in the same file. Require matching material, face sequence and normals. Store the ranges, a position anchor and the exact bit corrections for each translation. Both candidate layouts include an eight-byte version and count header.
* Verify the placeholder geometry through the [Meshopt codec](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression). Independently restore the original layout from the column record and require identical bytes, including every index used by feedback. Measure with [Brotli](https://www.rfc-editor.org/rfc/rfc7932.html) at quality 11 on the shell and 7 elsewhere.
* The trial assumes access to the decoded views in their original layout. The temporary trailer is an offline measurement. A shipping version would also need loader integration, layout mapping, version support and a memory budget. These costs are outside the figures.

## Decision

Keep the [current delivery files](https://rmstitanic.app/research/reuse.html). The largest potential gains here are small and mixed. Before enabling any decoder, compare its download, assembly time and peak memory against the current browser on desktop and mobile at 6×. Check the real handles, mirrors, collision bounds, culling and feedback targets after reconstruction. The cross-region cabin estimate in study 491 remains a separate open question.
