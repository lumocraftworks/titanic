# Study 315 · The after shaft tunnel leads to the steering gear

![The two shaft tunnel escapes and the former E Deck destination](plan-315.svg)

Start at **TAILEXIT**. Press E or tap the cutaway to reach the steering engines on C Deck. Walk across to the starboard aisle or open the machinery door to the third-class rooms. Return to the same point to descend. **SHAFTEXIT**, in the compartment immediately forward, still reaches the working passage on E Deck.

## Why the destination changed

[Study 312](sprint312.md) found no physical escape from O–P in the register. The viewer also has a [set of illustrative transfers](sprint52.md) outside that register. One already started in O–P, but it ended on E at the same station as its foot. This study corrects that destination. It adds no physical opening and makes no change to accessibility totals.

* [Edward Wilding, questions 19923–19928](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php) names a route to the end of the working passage, then distinguishes the after tunnel’s exit to the steering gear house. The [report on accommodation, C Deck and crew escapes](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places the twin steering engines aft of the third-class rooms. Its general account of escape to E groups the after tunnels together. The specific testimony gives the better destination for the last one.
* [Frederick Scott, questions 5573–5587 and 5600–5601](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott01.php) describes descending an escape to the last watertight door, lifting it partway to release a greaser and returning up the escape. He describes a later visit through the opened doors. This distinguishes the rescuers’ approach from the escape available to the man beyond the door. It gives no position for a steering-room hatch.
* The [compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives 54 ft between N and O and 57 ft between O and P. The [structural report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) makes the tunnel roof at orlop level watertight. The afterpeak has a watertight G flat. Keep the existing boundaries until a section establishes where a protected trunk could pass.

## Locating the meeting points

Take the [shelter deck scan](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) at 13,249 × 11,481 px. Crop 490 × 570 at (1380,9330). Bow points right, starboard down. In the crop the forward wall lies near column 485, the centreline near row 300 and the forward end of the starboard steering engine near column 422. Using the [study 46 scale](sprint46.md) of about 41 px/m, the strip between machinery and wall is about 1.54 m deep. Column 447, row 374 falls in that strip, approximately 0.93 m aft of the partition and 1.80 m to starboard. This is a **clear inspection point**. The print does not mark a hatch there.

| Viewer location | Station aft, m | Starboard, m | Basis |
| --- | ---: | ---: | --- |
| After tunnel | 199.60 | 1.18 | Last existing walk sample near the [model limit](sprint51.md) |
| Steering flat | 215.40 | 1.80 | Clear of the opening at X1482, engine bed and peak ladder |
| Discarded E destination | 199.60 | −5.78 | Duplicate interpretation of the general crew route |

The points differ by 15.80 m along the ship and 17.58 m vertically. The cutaway illustrates the rise only. Its alternating flights, rung count, transverse hand and intermediate platforms are conjectural. The upper point lies 3.94 m aft of P and the lower walk stops short of P. A vertical ladder at either point cannot connect them. The precise trunk, offset, access through the supporting webs and weathering of the upper exit need a drawing. The isolated port walk remains separate.

## Reproduce the checks

Run `node viewer/check-315.mjs`, `node viewer/check-52.mjs` and `python3 plan/check312.py`. With a rebuilt local viewer running, use `node viewer/test-315.mjs http://127.0.0.1:4176/`.

* With O closed, 18 walks passed at 1×, 3× and 6×. The upper approach checks the steering aisle with its door shut, then checks passage through the opened door.
* A 7 × 7 grid at 80 mm pitch around each meeting point found support and minimum model headroom of 2.72 m in the tunnel and 2.42 m on C. It cannot establish clearance along the unknown trunk.
* All 20 illustrative sections remain reversible. Nine reach E. Both the keyboard and touch controls took the after route to the steering engines and back. No physical route leaves the after tunnel through a different level in the survey.
