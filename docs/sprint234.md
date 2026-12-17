# Study 234 · Continuous plating at the two wells

The 17 December report shows a darker rectangle under the forward well stripe. The [old plates](https://github.com/lumocraftworks/titanic/blob/e7a22e8/exterior/edges.py) shared the hull material but used the linear deck width less 74 mm. The adjoining side used the curved beam. At station 5 m the exported upper panel sat 108 mm inside the adjacent surface, with its starboard normal facing inward. Camera, sunlight and shadow settings affect the contrast. These views reproduce the joint, not the exact lighting of the report.

## Geometry

* Carry the hull curve through both bulwarks and use the same station breaks at every freeing port jamb. Wind both sides outward. Fit the inboard brackets to the local chord, keep their outer ends 14 mm inboard and trim the ends of three transverse linings by 16 mm. These are fitted clearances. Retain all collision boundaries.
* Match the upper row of shading normals to the derivative of the beam curve from station −12 to 203 m. Leave the stem and counter rake, submerged geometry, seam hardware, drains and paint colors unchanged. Both the homepage and explorer use the exported shell.
* Preserve the measured stripe and name controls in [the hull study](hull-markings.md), [Read’s sheets](https://titanic-cad-plans.website/titanic-plans/) and [the lettering study](https://rms-titanic.fr/otb/glossaire/titanic_name.pdf). The break depth is 1.735 m to the top of a 127 mm stripe. This work found no new historical basis for moving the name, local paint boundaries or portlights. These dimensions remain reconstruction choices.

## Repeat

Open [ForeSheer](https://rmstitanic.app/explore/?view=ForeSheer) and [AftSheer](https://rmstitanic.app/explore/?view=AftSheer). Compare the hard vertical lines, well sill and intervening supports. Some fine lines remain where real parts overlap in projection. The side below the well still curves toward the waterline.

| Camera | Before | Revised |
| --- | --- | --- |
| Forward starboard | ![Before](views/review234/beforeForeSheer.jpg) | ![After](views/review234/finalForeSheer.jpg) |
| Aft port | ![Before](views/review234/beforeAftSheer.jpg) | ![After](views/review234/finalAftSheer.jpg) |

Run `node viewer/check-234.mjs` and `node viewer/check-skin.mjs`. At 320 sampled sections the difference between upper and lower half-beams was under 0.01 mm in the export. All 18 drain slots passed centre and flank tests. The stripe faces outward at 3,924 samples. The three upper plate meshes contained 6,264 distinct triangles with no exact duplicates. These checks do not rule out every possible near-coincident surface elsewhere on the ship.
