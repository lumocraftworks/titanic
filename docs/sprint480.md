# Eight third-class cabins beside No. 2 hatch

[Stand in the starboard branch on G Deck](https://rmstitanic.app/explore/?start=GHATCH480). Look towards the ship’s side. The cabin on the left opens forward and the one on the right opens aft. Walk back to the crossing at the head of the hatch to reach the port cabins. Both sides use the same stair to F Deck.

![Fitted plan of the two side alleys, transverse passages and eight rooms. Each brown rectangle indicates two berths.](plan-480.svg)

## The missing branches

The [British inquiry’s accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives **26 rooms for 106 passengers** between the crew quarters and the baggage compartment. Its description under D Deck follows the forward starboard stairs down to the single flight to G. The seven rooms by the court belong to the next compartment.

The [comparative G Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) shows an open sleeping area. The right panel in [Paul Lee’s comparison](https://paullee.com/titanic/g_deck_comp.jpg), [reproduced here in context](https://paullee.com/titanic/switch.php), shows enclosed rooms facing short transverse passages. On each side of No. 2 there are two groups beside the hatch and two against the hull. The [six earlier bays](sprint176.md) had three doors per side off a straight passage. That arrangement left the inboard rooms out.

## Registering the plan

On the 750 × 370 image the bow points right. We compared two ways of converting a column to metres aft. One uses the 65-pixel length of the [projected hatch](sprint468.md), centred on column 614.5. The other uses the 15.5448 m between the model’s B and C bulkheads, near columns 745 and 582. Readings on the small comparison are approximate.

| Reference | Column | Hatch scale | Bulkhead scale | Fitted station |
| --- | ---: | ---: | ---: | ---: |
| Hatch head | 647 | 0.18 | 0.43 | 0.1754 |
| Forward side of the branch | 614 | 2.73 | 3.58 | 2.85 |
| After side of the branch | 604 | 3.50 | 4.53 | 3.82 |
| Bulkhead C | 582 | 5.20 | 6.63 | 6.6316 |

The two scales put C about **1.43 m apart**. We kept the registered hatch, stair and bulkheads. The cabin wall at 6.56 m leaves 35 mm between its after face and C. The side casing is now 3.17 m off centre, leaving 85 mm between its inner face and the projected hatch. The longitudinal passages are 796 mm clear, the outboard branches 896 mm and the crossing 821 mm. These are model dimensions. The comparison does not settle the clear widths, hinge sides or outlines of the smaller fittings.

## Berth accounting

We interpreted the [2B symbols](https://www.encyclopedia-titanica.org/deck-plan-key.html) as stacked pairs. The [White Star illustration on scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) helps establish the type. Individual counts remain provisional, especially the outer aft room to port. The three-stack group forward to starboard appears turned on the print. The fitted width of 2.06 m cannot take a 1.95 m berth end to end with the width of a 590 mm berth. We turned that group to test a viable passage. [Study 482](sprint482.md) covers the bedding and hardware and [study 481](sprint481.md) records which sidelights are accessible.

| Group | Rooms | Places fitted |
| --- | ---: | ---: |
| [Abaft B](sprint476.md) | 6 | 24 |
| [Central rooms](sprint472.md) | 8 | 24 |
| Port branch, inner 4 + 4 and outer 4 + 6 | 4 | 18 |
| Starboard branch, inner 4 + 4 and outer 6 + 6 | 4 | 20 |
| **Fitted between B and C** | **22** | **86** |
| **Still to locate** | **4** | **20** |

One possible reading places three further rooms to port of the central group and one by the stair. Counting 6 + 2 + 4 to port and 4 by the stair would still leave four places unexplained. The unbuilt shoulder in G004 remains reserved. No passage connects it through the outer cabin. Resolving this needs a clearer image of the printed room totals and the berths alongside the stair.

## Verification

Six existing door records now follow the transverse entrances. X1838 and X1839 enter the new inner aft rooms. These numbers identify model links. The positions of the original ship’s doors remain estimates.

* `node viewer/check-480.mjs` checks the cabin boxes, door records and 43 stacked pairs across the three studies. It tests 324 walks in both directions, 32 targets at seated and standing heights and 6,135 body rays on the exported ship. The closest fully open leaf clears the 420 mm walking envelope by 6.08 mm.
* `node viewer/check-468.mjs` checks 45 stair round trips through the crossing, 2,475 body rays and closure of the old route aft of No. 2. Studies 472 and 476 repeat the walks to the two neighbouring groups.
* `node viewer/check-97.mjs` and `node viewer/check-101.mjs` check the local return instructions and their connections to the wider walking network.
