# Study 111 · The offset partition between C-122 and C-124

[Study 106](sprint106.md) left four failed approaches in C-124. The existing berth and wardrobe faced each other across just 50 mm. Shrinking those fittings would have hidden an error in the room outline.

## Registration

Read [US National Archives 5722336](https://catalog.archives.gov/id/5722336), [exhibit 14b scan](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) at original size, 13,249 × 11,481. Crop 420 × 434 pixels from (6500, 9330), bow right and port above. The outboard and inboard linings of this pair run near crop rows 48 and 210. Columns 103, 204 and 314 define the two rooms. The divider ends about 34 pixels forward of the division between C-120 and its bath. The old model continued the bath wall straight across both rows.

Keep the [existing crossing controls](sprint28.md) at stations 92.21 and 97.36 m on the inside edges of this block. The 5.15 m span over 211 pixels gives 24.4 mm per pixel. The 101-pixel C-124 bay spans about 2.46 m and C-122 takes the remaining 2.69 m. Set the common partition at station 94.90 m, 860 mm forward of the old wall. These are local fits within a few pixels, not yard dimensions. Leave the starboard linen press and the port bath intact.

| Cabin | Entrance reading | Model centre in metres |
| --- | --- | --- |
| C-122 | Forward transverse passage near crop (314, 123) | x −5.18, station 92.21 |
| C-124 | Port alley near crop (177, 48) | x −7.03, station 95.56 |

Retain the 860 mm model openings. Read the diagonal door strokes as opening inward, hinged at the inboard jamb of C-122 and aft jamb of C-124. These are interpretations of the drawn swings. The scan supports the entrance faces and approximate locations. It does not resolve the frame sections or clear widths.

## Furniture and checks

Keep both bed positions and dimensions. C-122 retains its longitudinal bed, head forward. C-124 retains its transverse bed, head to starboard. Both orientations remain provisional. The washstand evidence is separate. [Study 67](sprint67.md) supplies the comparative pattern. Neither basin can be located individually here from 14b. Keep C-124's basin beside the foot of the bed and rotate C-122's onto the aft wall. Keep all ten furniture footprints at full size. Moving the press, desk and seat with the forward wall leaves a 910 mm gap between press and bed in C-124.

Run `node viewer/check-106.mjs --write106` after rebuilding the shell, manifest and cabin ledger. The check requires the revised door faces, both thresholds in both directions, and standing approaches to all 111 fittings in the [22-room survey](spaces/returns106.csv). The two-room simulation reached all ten fittings. A clear walking path does not verify upholstery, individual inventories or historical access privileges.

## Integrated check

The revised export passed 24,597 enclosure rays and 138 threshold trials across the 22 rooms. All 111 fixture approaches passed. X599 connects to C031, the forward crossing. X600 still connects to C022, the port alley. Both leaf IDs are unchanged. The original starboard rooms do not form reflected pairs with these entrances. Their independent plan readings need review.

[Inside C-124](views/review113/113-CABIN111.jpg). The folded panel above the bed represents the earlier optional Pullman reading. The single-berth symbol is still uncertain. This study does not count a deployed upper berth.
