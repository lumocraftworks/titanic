# Sharing the bowls, taps and baths of C Deck

Look at the [washstand in C-20](https://rmstitanic.app/explore/?start=C20), then visit the [nearby bathroom](https://rmstitanic.app/explore/?start=CPORTBATHANDWC20). The basin on the stand shares its profile, drain and taps with the others in the same download. The cupboard, mirror, feet and slab can still differ.

![C Deck fixture register and delivery comparison for the rooms near C-20](plan-395.svg)

## What repeats

The [room register](spaces/fixtures395.csv) records 201 fittings. Coordinates are metres starboard and aft of the forecastle break. Negative transverse coordinates indicate port. Each row refers to the study that explains the type or arrangement. “Shared” records how geometry travels to the browser. It carries no claim that two historical rooms were identical.

| Model component | C Deck examples | Copies sharing a template within a download |
| --- | ---: | ---: |
| Bowl, plug and tap set | 176 | 176 |
| Bath, 1,540 × 710 mm | 9 | 8 |
| Bath, 1,550 × 730 mm | 14 | 13 |
| Bath, 1,650 × 710 mm | 2 | 2 |

A variant found only once in a section stays intact. Each of the ten sections can load independently. These numbers exclude separately modelled suites and fixtures outside the ordinary C Deck furniture schedule.

## Where the designs come from

The [1911 accommodation account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) and the [1935 Olympic sale catalogue](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=12) give comparisons for [study 67](sprint67.md). The later catalogue records equipment on a sister ship after refits. The basin profile, tap spacing and bath dimensions are working reconstructions. [The barber shop](sprint398.md) uses the common bowl as an estimate. Keep an evidenced exception separate when its shape differs.

## What changed for the viewer

Blender records the face ranges as it builds each fitting. The hosted GLB stores one copy per matching shape and material within the file. When that section arrives the viewer restores the room meshes once, before distance checks, reflection selection or picking. This keeps the original 294 mesh groups and 1,182,840 triangle addresses. Independent GPU instances in an earlier trial added eight draws in the C-20 section and could disappear before the rest of the fitting under separate distance checks.

Across all ten files, 59,401,268 bytes became 52,575,596 before network compression. The same local gzip settings saved 1,636,566 bytes. A visitor downloads only the sections they approach. The original costs still count against the streaming limits. The change saves transfer bytes and leaves the final geometry buffer sizes unchanged.

In a local Chromium comparison of C-20, the median parse and assembly time rose from 1.6 to 2.5 ms over 20 measured runs per version. Three rays struck the same bowl faces in both files. Across the full set, maximum displacement was 0.018 mm rounded up and normal deviation stayed under 0.17 degrees. These are coordinates in a digital model, not measurement accuracy aboard Titanic.

## Reproduction

Run `node viewer/check-395.mjs --published` after a static build. Compare all faces, material assignments, visibility boxes, normals, and the final published bytes. After a deliberate change to the fixture inventory, inspect the geometry and use `--write395` to refresh the register. Run `node viewer/test-fixtures395.mjs` for the browser timing and picking comparison. Preserve separate templates for unlike fittings. Study the packed B Deck normals, door motion, and mirror ownership before extending this method to other rooms and moving parts.
