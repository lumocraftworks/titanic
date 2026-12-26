# 494 · When two doors are open in the same wardrobe room

[Inspect the forward wardrobe room by C-57](https://rmstitanic.app/explore/?start=PRESS494). Open the entrance from the bedroom and step inside. Face port and open the two cupboard fronts. Leave them open as you go back into the bedroom. The entrance now swings past both.

![The wardrobe room by C-57 before and after, with two former overlaps and the new separated swing arcs](plan-494.svg)

## What the evidence supports

Use [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [National Archives 5722336](https://catalog.archives.gov/id/5722336), bow right. Inspect columns 7410–7600 and rows 9970–10086 of the 13,249 × 11,481 image. The two W.R. labels lie together on the inboard side of the C-57 group. The [1911 Shipbuilder account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) before figures 98, 99 and 101 describes two wardrobe rooms in a suite. [Study 423](sprint423.md) locates the seven comparable groups, three to port and four to starboard.

This supports the wardrobe rooms and their relationship to the bedrooms. The scan does not settle the hinge hand, internal cabinet doors or shelf dimensions. The model treats these as shallow presses for folded storage. The room entrance and the two smaller cupboard fronts are three separate moving panels.

## Why a second check mattered

[Study 486](sprint486.md) opened room doors against closed cupboards. When the cupboard fronts could also swing, a replay of the earlier fit found **15 colliding panel pairs in nine rooms**. A pair means one entrance and one cupboard front. We sampled each angle independently every 5° and counted each contacting pair once.

| Group | Forward room | Aft room |
| --- | ---: | ---: |
| Port 64 | 1 | 0 |
| Port 68 | 1 | 0 |
| Port 80 | 0 | 0 |
| Starboard 57 | 2 | 1 |
| Starboard 61 | 2 | 0 |
| Starboard 67 | 2 | 2 |
| Starboard 73 | 2 | 2 |

We moved all fourteen presses 45 mm inboard and reduced their depth from 320 to 300 mm. Each retains its 680 mm frontage and station. The cabinet hinge axes now sit 55 mm farther inboard. The nominal backs clear the lining by 15 mm. We fitted the eight starboard entrances with hinges on their outboard jambs, matching the six port entrances. All door centres and widths remain unchanged. Port 80 followed the common cabinet dimensions even though the replay found no collision there.

## How to check the clearances

Run `node viewer/check-494.mjs` after the geometry export. The test binds the moving triangles and hardware used by the viewer. It compares the 282 C Deck room doors with the 302 cupboard fronts, giving 85,164 possible pairs. Circles around their hinges rule out all but 47 pairs. For those pairs the check lets each door move independently from 0° to 90°.

For each rectangle of angle combinations, compare the meshes at its midpoint. A point at radius R can move at most 2R sin(h/2) over an angle h from that midpoint. If the measured separation exceeds the sum of those two bounds plus 10.1 mm, the whole rectangle clears. Otherwise divide it into four smaller rectangles and repeat. The test fails if a clearance remains unresolved at depth twelve. The export passed after 1,023 midpoint evaluations, reaching depth eight. The extra 0.1 mm provides a small numerical margin above the 10 mm model target.

Nine rays behind each case check the lining. At 1×, 3× and 6× the walker opens the entrance, enters, opens the press, returns with it open and shuts the room door first. All 42 visits passed. [Study 486](sprint486.md) still checks the room doors against fixed furniture and closed cupboard fronts. Moving the hinge brought one more room within that test’s search distance. Its C Deck count is now 48,508 poses.

This comparison covers room doors against cupboard fronts. Checking cupboard fronts against beds, nearby walls or each other needs separate tests. A clear swing establishes that the proposed arrangement works in the model. It cannot establish how the shipyard hung these doors.
