# Keeping each wardrobe door operable while sharing its shape

[Open the mirror in B-18](https://rmstitanic.app/explore/?start=BCASE432). Its neighbour can use the same geometry and still have a separate hinge, reflection target and feedback record. The viewer restores each copy before it attaches the moving parts.

![Four B Deck files compared before and after sharing](plan-435.svg)

## What can be shared

The [original cases](sprint392.md) and [narrow cases](sprint432.md) keep separate 26 and 24 inch patterns. Each of four files carries its own examples. Matching 22 fixed cases and 18 leaves within those files avoids an extra request when someone jumps straight into a room. Four straight leaves lack a suitable local match. The two [corner wardrobes](sprint434.md) retain their own cases and doors. The source model keeps every part.

## What changed in delivery

At gzip level 6, the four complete files totalled 462,000 bytes. Sharing the cases brought that to 400,036 bytes. Sharing matching leaves saved another 6,277 bytes. The combined saving of 68,241 bytes is 14.8% of these files. The [file measurements](spaces/wardrobes435.csv) isolate this change on the same geometry. Actual transfer sizes depend on server compression and which rooms load.

In Chromium at widths of 390 and 1,200 pixels, the slowest per-file 95th percentile for parsing and restoration was 1.1 ms over 20 measured runs after four warmups. Median restoration took 0.1–0.4 ms per file. Restored geometry arrays retained their original size. These viewport tests leave physical phone performance and peak memory unmeasured.

## Recheck

Run `node viewer/check-435.mjs --published` after the static build. Compare 24 mirrors over 13 hinge positions each. All 312 probes must hit the same faces within 0.03 mm. The companion check in `viewer/check-395.mjs` compares restored geometry with the original. See the [earlier packer](https://github.com/lumocraftworks/titanic/blob/481e0fe86fd3d1e459c08a575edffe6b96c7d5e0/viewer/pack-fixtures.mjs) and [delivery register](spaces/savings414.csv).
