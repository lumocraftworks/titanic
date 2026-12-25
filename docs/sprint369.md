# D Deck · A starboard doorway and a sealed boiler casing

Start [inside the recess forward of D-43](https://rmstitanic.app/explore/?start=RETURN369). Open the door to the starboard alley. Turn left for the racquets stair and the transverse passage. Turn right for the forward Grand Staircase.

![D104 opens into the starboard alley. D011 contains the boiler uptake with banks of ventilation shafts.](plan-369.svg)

## Relocating X1644

The [White Star passenger plan](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) has an unnumbered rectangle beside the gentlemen’s lavatory. In [Love sheet 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg), inspect columns 2570–2990 at rows 2200–2365 in the 6000 × 4000 image. The bow points right and starboard is down. The line of the cross passage runs all the way to the corner. There is a break in the **alley wall**, near columns 2853–2880 at row 2344. A door symbol on the [comparison D drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) also faces the alley. The passenger sheet has no readable room name and the comparative label is too indistinct to assign a use.

Apply the [starboard fit](sprint346.md), with station 74.77324 − 0.01653399 × column and starboard offset (row − 2015) / 60.66, in metres. All positions are local to this reconstruction.

| Control | Reading | Fitted position |
| --- | --- | --- |
| Forward partition | Column 2894 gives 26.92 m | 26.88 m at the transverse passage |
| D-43 partition | Column 2781 gives 28.79 m | 28.792 m |
| Sides | Rows 2201 and 2344 give 3.07 and 5.42 m | 3.02 and 5.42 m off centre |
| Alley opening | Approximate midpoint 2866 gives 27.39 m | 27.40 m |

The visible gap scales to roughly 0.45 m. The line ends give a useful station but no reliable clear width. The model uses a **provisional 0.70 m leaf**, hinged forward and swinging into D104, as in the nearby fitted returns. The old review mark at station 26.88 m, offset 4.52 m, is now tested as a solid partition. The new door interrupts both the alley rail and skirting. Interior trim follows the walls. Leave the recess unfurnished until a better service plan establishes its use. A narrow locker front remains possible.

## What passes through D011

The [earlier bath study](sprint363.md) separated the printed rooms from the blank central compartment. The comparison [C](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf), [D](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) and [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) plates all show the boiler uptake casing and ventilation trunks in this area. Use a 13,200 pixel render at original aspect ratio. Compare the D crop at (8860,460), size 1270 × 860, with C and E crops at (8970,600), size 1160 × 650. Follow the casing and trunk labels relative to the stair and lavatories. The sheets differ in registration and [may represent different ships or dates](https://titanicverein.ch/titanic/bauplane-olympic-titanic/).

* Retain D casing stations 32.39–41.78 from the [frame fit](sprint270.md). The two end banks extend to 30.41 and 45.25. In the D crop the casing spans about 290 pixels across the ship. The two broader central trunks each occupy about 87 pixels. Applied to the 6.06 m breadth, this gives the revised web offsets of approximately ±1.82 m. The earlier four equal divisions are superseded.
* The 1911 [Shipbuilder account of the propulsion plant](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) describes connected boiler uptakes, elliptical funnels and forced ventilation supplied through shafts. It puts the boiler fans at middle deck level. The D cells therefore carry estimated duct frames without fan motors.
* The internal elliptical envelope projects the model’s first funnel axis at the existing 1 in 6 rake. It uses the published funnel dimensions of 24 ft 6 in by 19 ft as a **fit trial**. No D section establishes that exact profile. Collar locations, stiffeners and joints are inferred. The section stops inside the D storey and does not cut through the adjoining decks.

D011 is recorded as a structural void, matching the ship’s other uptake casings D018 and D063. No passenger floor or opening appears in the compared plans. X1654 remains a maintenance question. A yard section showing a platform, inspection panel or ladder could change this interpretation.

## Check before extending vertically

The full ellipse at the top of the D section would overlap the registered inner boundaries of **C-49 and C-56 by 89 mm and C-51 and C-58 by 96 mm** if continued unchanged into the C accommodation. These are plan projections across a deck, not existing mesh intersections. No sampled walking point inside that ellipse is available on C, D or E. The next check needs a yard section through the first funnel and better transverse locations for the C linings. Keep both decks intact until the change from uptake to funnel is understood.

## Checks

After generating the Blender export, atlas and route graph, run `python3 plan/diagram369.py` and `node viewer/check-369.mjs`. The latter checks access from the starboard alley with all other doors closed, both targeting directions, the solid cross passage wall, the revised web positions and the ellipse at two heights. Six guided walks at 1×, 3× and 6× passed. The 117 floor and overhead pairs yielded a minimum 2.765 m headroom. Run the [bath](sprint363.md) and [alley](sprint291.md) tests as well.
