# 478 · G Deck bunks abaft B and the two court doors

[Inspect the port court doorway](https://rmstitanic.app/explore/?start=GCLEAR478) or [visit the forward cabins](https://rmstitanic.app/explore/?start=GCAB476). The two aft doors beside the court now open without hitting a berth. Farther forward we fitted 24 places in [six cabins immediately abaft bulkhead B](sprint476.md). These are separate compartments.

![Six forward cabins with their berth tiers and a close view of the port court doorway](plan-478.svg)

## Sleeping places abaft B

In [Paul Lee’s comparison](https://paullee.com/titanic/g_deck_comp.jpg), use the Titanic panel, bow right, port above. Across the six bays near columns 708–749 in the 750 × 370 image, the small marks appear to group as 3, 2, 1, 1, 2 and 3 stacks. The [plan key](https://www.encyclopedia-titanica.org/deck-plan-key.html) identifies 2B as two berths. [Lee’s discussion](https://paullee.com/titanic/switch.php) helps distinguish the two ships. The [comparative G plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) shows open accommodation while the [British inquiry report, G Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes rooms. The fitted subdivision follows the Titanic comparison, with the registration uncertainty detailed in study 476.

The [joint brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) supports opposing tiers with raised fronts. We used the [earlier G Deck frames](sprint474.md) at 1.95 × 0.59 m. Each longitudinal frame centre is 347 mm from its partition centre, leaving 15 mm to the lining. A transverse stack closes the forward end of each outer room with 80 mm between frames. Pillow direction, the exact U arrangement, upper-berth access and hardware remain provisional. [Study 477](sprint477.md) checks the nearby side lights. The end post narrows the view at light 120.

With the [six side rooms](sprint470.md) and [eight central rooms](sprint472.md), this compartment has **20 rooms and 64 places** in the model. The inquiry gives 26 and 106. We have no basis to divide the remaining 42 places evenly among six rooms. Existing bay counts may need revision.

## Two aft court doors

[Study 474](sprint474.md) found first contact at 81.5° in R36-248 and R36-249. The earlier hinge barrels were 105 mm from the viewer pivot. Moving the pivot to those barrels in a trial left only 203.5 mm between open hardware and the centre of the walk, below the 210 mm visitor radius. We kept both 825 mm leaves at station 14.685 m, the original openings, collision rules and full 90° travel. The [court return](sprint175.md) still has 20 modeled places against 34 in the inquiry.

Only these two leaves use barrels centred on the actual pivot, a 28 mm core, 10 mm applied rails and shorter vertical grips. The 13 mm nominal side gaps allow the hinges to turn. Rebates and stops remain unresolved. These are fit choices. Neither the plan nor the brochure establishes the door profiles or hinge hand here.

| Measured on exported moving hardware | Minimum |
| --- | ---: |
| To berth | 86.5 mm |
| To fixed frame | 2.0 mm |
| To lining | 6.5 mm |
| To centre of straight walk at full opening | 324.5 mm |
| To the light 248 inspection position in R36-249, conservative plan bound | 228.9 mm |

The [light 248 probe](sprint473.md) remains an inspection at 1.40 m. A normal seated or standing view there remains unproved.

## Repeating the checks

Run `node viewer/check-478.mjs` to check 48 feet against the deck, 24 pillows and guards, twelve doorway traversals at three speeds, both barrel axes and both fixed frames. Each door retains 668 moving and 48 fixed triangles, the same material groups and moving face counts. The check samples every half degree. It cannot exclude a contact between samples.

Run `node viewer/check-474.mjs` for the expanded third-class sweep. Of 128 sleeping-room doors, 38 have no audited fitting in range. The remaining 90 pass 16,290 sampled poses with no detected furniture contacts. This checks door against furniture. It does not cover every adjacent moving leaf. Checks 29, 63, 131, 175, 473 and 476 cover related joinery, court routes, apertures and forward entrances.
