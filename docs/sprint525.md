# Study 525 · Can the fixed deck rails share their feet?

[Walk the forward deck](https://rmstitanic.app/explore/?start=3). Each fixed railing has short feet below the uprights. The model uses an 83 mm high iron base. We checked whether keeping a single copy of that shape across the ship would reduce downloads.

![Three files can save 1,127 bytes before the cost of a common 242-byte shape. Two keep their own copies.](plan-525.svg)

## Where the same part appears

The [rail generator](../exterior/rails.py) builds the bases separately from the sockets and bars. The survey found a matching set of 36 vertices and 20 triangles at 361 positions in four files. Bow geometry retains higher precision normals. None of its bases matched the encoded group. Portable rails and their moving parts stay separate.

Here are the compressed byte counts on the study export. Each row compares complete files, including other objects in the same download. Local means the smaller of the [column trial](sprint495.md) and a local control using the new decoder. The last two columns show savings against that local choice.

| Region | Matches | Local bytes | Common shape | Shape included in file |
| --- | ---: | ---: | ---: | ---: |
| Aft main | 161 | 399,572 | 685 | 496 |
| Amidships weather | 74 | 327,696 | 260 | 101 |
| Bridge weather | 48 | 350,448 | 182 | 17 |
| Stern main | 78 | 806,007 | 0 | 0 |
| Bow | 0 | 1,172,496 | 0 | 0 |

Using the common shape saves 1,127 bytes across the first three regions. Downloading the shape once costs 242 bytes, leaving **885 bytes saved**. For a visitor loading only the bridge file it would cost 60 extra bytes. Including a copy with each of the three files saves 614 bytes overall and keeps each region independent.

The difference between those strategies is 271 bytes before request headers, packaging and decoder code. The viewer keeps its existing delivery format. These savings apply only to this export. Changing the surrounding geometry can change the result substantially.

## Check the comparison

Run `node viewer/check-503.mjs --fixed525 --browser525` on the Blender export before the static build. [Download the measurements](fixed525.csv). Mask zero tests the local control. Mask one tries replacing the matching bases alone and alongside other repeated pieces in that file. The trial uses [mesh compression](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) and [Brotli](https://www.rfc-editor.org/rfc/rfc7932.html) at quality 7.

The decoder restored every byte, including the original positions, normals and indices. In Chromium at widths of 390 and 1,200 pixels, the three selected files needed 43,528 to 78,576 bytes of references apiece and an 840-byte shape. Restoration took at most 0.2 ms at the 95th percentile in 20 timed runs per case. The test excludes loading, scene creation and drawing.
