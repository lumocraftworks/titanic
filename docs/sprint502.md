# 502 · A grille at the foot of the bed

[Stand in the port alley at C-80](https://rmstitanic.app/explore/?start=GRILLE502). Open the door and walk straight into the room. Turn toward the bow and look down at the gap between the grille and the inboard bedpost. The model now leaves about **11.5 mm** there with the door fully open.

![C-80 door swing beside the bed, with enlarged sections comparing the two grille depths](plan-502.svg)

## Which part should move?

The [Titanic court plan, exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [National Archives 5722336](https://catalog.archives.gov/id/5722336) shows C-80 next to the bathing and wardrobe spaces. On the 13,249 × 11,481 sheet look at columns 5990–6380 and rows 9010–9350, bow to the right. The door symbol on the alley wall puts the hinge at its right end, forward. We retained that hand and the existing opening. [Study 26](sprint26.md) explains the uncertainty in absolute position.

[Figure 103 of The Shipbuilder, June 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) and the [reproduced photograph](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/93a-SpecialStateroomC-80-500.jpg) support the relationship between bed heads, window wall and settee. This is a comparative view from the joint account of the liners. The bed dimensions, grille depth, precise forward placement and 90° endpoint remain estimates.

[Study 110](sprint110.md) tested a 35 mm margin around the door centreline against furniture footprints. The ventilator slats extended 49 mm from that centreline. At 90° they intersected the rounded bedpost by about 0.45 mm in the exported mesh. Moving the bed forward by 12 mm in a trial left only 7.5 mm to the wall trim behind its head.

We kept both beds and changed the applied joinery on both faces of the C-80 door. The panels now reach 27 mm from the centre plane, the rails 36 mm and the eight slats 37 mm. This keeps the 40 mm core, both grips and the forward hinge. The dimensions describe a workable model fit. No joinery drawing in this study settles the original profile.

## What the checks cover

Run `node viewer/check-502.mjs` on the exported model. It puts the earlier projection back on the slats in memory and checks that they clear the bed at 89.5° and touch it at 90°. It checks the revised door against the actual bed mesh, then tests the 15 nearby C Deck room leaves against the C-74 through C-80 furniture, thresholds, C-76 joinery and C-80 wall panels. The visitor crosses in both directions at 1×, 3× and 6× with the production obstacles enabled and operates the door from each side.

The independent swing check extends [study 494](sprint494.md) to thirteen families of doors and cupboard fronts. Each pair may move through two independent 0–90° arcs. Vertical separation and maximum hinge radius exclude pairs that cannot approach within 10.1 mm. The remaining pairs use an adaptive angular check. At the midpoint of an angle interval the farthest vertex can move at most the chord of its remaining rotation. If the two chord lengths plus 10.1 mm exceed the midpoint clearance, the test subdivides both intervals and repeats. An unresolved interval at depth twelve fails the check.

The export had 1,343 hinged leaves in these families, yielding 901,153 possible pairs. Of those, 411 needed the angular check. All cleared in 3,971 midpoint evaluations, reaching depth eight.

The tests use the same room and suite bounds as the viewer. Omitting the suite bounds reverses the modelled directions of the bath passage and wardrobe leaves by C-76 and creates two false alarms. The check covers selected hinged families. Sliding panels, latches, walls outside the pilot rooms and passage rights require separate evidence.
