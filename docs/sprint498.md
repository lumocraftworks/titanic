# 498 · Can the fitted cupboards open past the chairs and desks?

[Visit C-45](https://rmstitanic.app/explore/?start=PRESS498) and open the two doors in front of you. Turn aft to see the desk beside the chair. The cupboard used to occupy that corner. In ten cabins both doors struck the chair at 22.5°.

![Plans of C-45 before and after the desk and press changed places](plan-498.svg)

## What changed

[Study 494](sprint494.md) tested the room entrances against moving cupboard fronts. This check follows the fronts through the furniture around them. It found **22 colliding doors in twelve spaces**.

| Space | First contact in the earlier model | Revised arrangement |
| --- | --- | --- |
| C-45, 47, 49, 51, 53 to starboard and C-52, 54, 56, 58, 60 to port | Both doors against the chair at 22.5° | Move each cupboard 1.237 m forward, to the middle of the inboard wall. Place the desk beside the chair. |
| C-50 | Aft door against the desk at 28° | Reduce the provisional desk width from 890 to 780 mm. Move its centre 180 mm to starboard to clear the door and keep 25 mm between desk and basin footprints. |
| Starboard doctor’s office | Forward door against the desk at 66° | Move the desk 18 mm to port and the cupboard 18 mm to starboard. Keep their original sizes. |

The [C Deck sheet of exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) in [National Archives 5722336](https://catalog.archives.gov/id/5722336) anchors the room boundaries and passages used in [studies 86](sprint86.md) and [90](sprint90.md). The [1911 Shipbuilder accommodation account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) provides examples of period fittings. These sources leave individual desks, loose chairs and cupboard swings uncertain. We kept the beds, optional upper berths, washstands, chairs and entrances in place. The new furniture arrangement and the C-50 desk size are estimates based on clearance.

## Testing the fit

Run `node viewer/check-498.mjs` after export. The check uses the viewer’s panel and handle geometry. It restores the earlier relative offsets to the chair or nearest desk edge in memory and samples every half degree to reproduce first contact. The C-50 replay restores the near edge only.

For each of 302 doors the test separates its own cabinet from nearby furniture. Its hinges and the direction of rotation keep the rear surface of the door within 28 mm of the hinge plane on the cabinet side. The cabinet starts 35.5 mm behind that plane, leaving about 7.5 mm. The test verifies these bounds directly on the exported vertices.

For the other fittings it uses the same furniture families as [study 486](sprint486.md) and includes adjacent cabinets. Of the 302 doors, 301 have nearby geometry in the 2.1 m search box around the hinge. For every interval in a 90° swing, the maximum movement from the midpoint is bounded by the chord swept by the farthest vertex over half that interval. If the midpoint gap exceeds this bound plus 10.1 mm, the interval clears. Otherwise the test halves the interval and repeats, failing if still unresolved after twelve subdivisions. The revised fit passed 1,755 midpoint tests.

The test opens and shuts all twelve pairs from standing points at least a body radius outside both swept cylinders. Cupboard doors do not block the viewer’s walking capsule, so a successful walk alone would miss these collisions. In C-45 the walker also enters from the corridor, turns aft, opens and closes the cupboard, then retraces the route at 1×, 3× and 6×. These checks cover selected furniture and standing points. Wall trim and arbitrary visitor positions still need separate checks.

The [86 approach register](spaces/returns86.csv) and [90 approach register](spaces/returns90.csv) record separate routes from the forward Grand Staircase, including approaches to the newly placed desks. Recheck with `node viewer/check-86.mjs` and `node viewer/check-90.mjs`.

## C-50 in the separate comparison

The [C Deck trial](sprint323.md) uses different partition stations and mouldings. Transferring the new layout put the back of the C-50 chair through the trim at stations 25.99–26.44 m. Moving the trial chair 80 mm toward the centreline keeps its 490 mm square footprint. The offset is a modelling allowance. The [court exhibit](https://catalog.archives.gov/id/5722336) does not fix the position of a loose chair. The walk-through ship keeps its own arrangement.
