# Study 82 · Return paths in the forward C cabins

The [study 78 baseline](spaces/baseline82.csv) preserves the original 14 missed front samples before the fit changed. The [current open-door sample](spaces/approaches78.csv) still uses the old method. The [return ledger](spaces/returns82.csv) records individual fixture approaches including both beds where applicable, with the prior result in the last column.

## What changed

Ten of the original 14 misses cleared with a closed entrance and a finer search. C-12 and C-18 still had a wardrobe across the washstand approach. Move the wardrobe inboard along the aft partition. In C-14 and C-15, the ends of perpendicular beds cut off a chair or washstand. Bring chairs into the room against the transverse bed facing forward, keep each washstand on the inboard partition and place wardrobes forward. Carry that fit to C-20 and C-21. In C-24 through C-27 move chairs forward out of the washstand approach.

The [registered exhibit](https://catalog.archives.gov/id/5722336) and [comparative accommodation examples](https://www.encyclopedia-titanica.org/passenger-accommodation.html) constrain envelopes and berth types as in [study 78](sprint78.md). Collision tests support these placements as functional reconstructions only. No new room-specific photographs establish them. Preserve berth lengths, entrances and the uncertain C-19 number. C-28 through C-32 have only two floor beds and a washstand each in this test. No furnishing completeness or historical access signoff.

## Reproduction

After Blender export run node viewer/check-82.mjs. Starting from the same-side forward Grand with the target entrance open, follow a 100 mm four-neighbour path to an interior point beyond the leaf sweep. Target the entrance, close it over 24 frames, and check collision throughout. Search at 50 mm within the room for points 240–650 mm from the front face and at least 40 mm inside its lateral edges. Require a viewer target for the wardrobe. Coordinates are metres starboard and aft. The two path lengths are one way. Reverse the stationary paths to return via the same point and reopen the entrance there. This is a grid connectivity test. It does not simulate sitting, operating taps, deploying upper berths or opening the wardrobe from every sample.

[C-12 washstand and wardrobe](views/review85/85-CABIN82.jpg) after the clearance adjustments.
