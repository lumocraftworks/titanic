# Sprint 44 · C Deck accommodation and staff passages

Choose **CPORT** to face aft from the forward Grand Staircase, **CSTBD** to return on starboard, or **CAFT** to continue aft on the doctors’ side. Search for **assistant doctor**, **barber shop**, **forward pantry**, **maids and valets saloon** or **inner bathroom**. Open each door with **E** or **Open**. Both long passages work with all cabin doors shut. The service-room walks assume the relevant leaves have been opened.

## What the plan supports

Use the [Shelter Deck strip on court exhibit 14b, NARA 5722336](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) with the [plan key](https://www.encyclopedia-titanica.org/deck-plan-key.html). On the 13,249 pixel scan read around row 9,650. The bow is right and port is up. The original [registration and berth study](sprint28.md) supplies the numbered rooms, crossing stations and uncertainties. Stations below are fitted metres increasing aft, with positive x to starboard.

| Plate location | Model change | Limits |
| --- | --- | --- |
| Columns 6,980–7,200 by C-105 | Four starboard WCs open into the ladies’ lavatory off the 85.32 crossing. | The bank occupies stations 80.15–82.12. Stall spacing and jamb widths are estimated. The small port linen and bath group remains simplified. |
| Columns 6,310–6,580 by the pantry | Three port WCs and one across the centreline, with wash space off the 97.86 crossing. Closed fan volumes occupy 102.49–104.00. | The basin recess and division at 100.60 are inferred. The drawing groups fans and tanks more finely. |
| Columns 5,360–6,560 | Added work surfaces and basins in the pantries, a barber’s basin, a settee in the postal and Marconi staff room and two table groups in the maids and valets saloon. | The plate identifies uses. Table sizes, twelve added seats, equipment and placement are proposals. The [period accommodation article](https://www.encyclopedia-titanica.org/passenger-accommodation.html) is comparative evidence. |
| Columns 4,350–4,570 between the casing and staff cabins | Two baths on each side, four port and three starboard WC compartments off two lobbies. The existing outer bath doors face the side alleys. The inner baths open at the 153.18 crossing. | Exact approach, thicknesses, fixture offsets and door swings remain inferred. The plan suggests a separate short bath approach. |
| Columns 4,220–4,350 | The restaurant manager and chief steward are to port. The assistant doctor and doctor are to starboard, with a small bedroom beside the doctor. Berths replace generic office layouts in the staff quarters. | Association of the bedroom with the doctor, its communicating door and the 1.97 m bed frames are working choices. The plan supports the room order. |

The model keeps the original 137 numbered spaces, including two sitting rooms. It adds 19 fitted compartments and two closed fan reservations. C-59, C-63, C-66 and C-70 have revised door hands so the open leaves clear the turn to their wardrobes. This is a clearance decision. Service spaces can be visited for inspection regardless of historical access restrictions.

## Reproduce the checks

After building the outfit, run `node viewer/check-routes.mjs --survey`, regenerate the Blender atlas, and run `python3 plan/paths37.py`. Use `node viewer/check-44.mjs` for the two halls, side alleys, room starts and service walks at 1×, 3× and 6×. The graph check stays on C Deck. Run `node viewer/reach-28.mjs --doors` for the 100 mm walking grid, `node viewer/check-28.mjs` for windows and fitting bounds and `node viewer/check-29.mjs` for working doors. The atlas retains X001–X1447 and appends the new thresholds.

This study covers the first-class accommodation and associated services. The crew messes and washrooms beneath the forecastle, forepeak stores and stern machinery are separate reservations outside the tested cabin circuit.
