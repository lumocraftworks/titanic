# The two lights ahead of D-1 through D-8

Visit the [port light](https://rmstitanic.app/explore/?start=PORT362) or [starboard light](https://rmstitanic.app/explore/?start=STBD362). Turn aft and walk across behind the ladder rails. The partition ahead of [D-8](https://rmstitanic.app/explore/?start=D08) separates the third-class promenade from the eight first-class rooms. To reach E Deck, walk forward around the rail ends.

![Plan of the promenade extension, lights and cabin wall](plan-362.svg)

## Where the boundary belongs

The [British inquiry, D Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) puts a covered third-class promenade abaft the crew spiral stairs, with a pair of ladderways aft and the first-class block immediately following. The [White Star plan, Love Collection sheet 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg) shows the eight entrances on the opposite side of the cabin row. The [comparative D Deck drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) shows a continuous transverse line between those cabins and the third-class open space. We found no support here for a connecting door or an intervening compartment.

The old promenade stopped at 15.24 m, also the break on C Deck and the landing limit below. The two light axes at 15.30 m fell just 60 mm beyond that wall. The revised promenade continues 1.44 m to the existing cabin wall. The C Deck break, E Deck landings, hull cuts, glass and cabin fittings remain in place.

## Testing the 16.68 m wall

Stations are metres aft of the forecastle break. Each method locates the wall aft of the two lights.

| Control | Port | Starboard |
| --- | ---: | ---: |
| Comparative D plate, column 5228 | 16.61 | 16.61 |
| White Star sheet 6, local depth from crossway | 16.71 | 16.79 |
| White Star sheet 6, full fit against side lights | 16.81 | 16.97 |

* On the comparative drawing rendered 6,600 pixels wide, column 5228 crosses the dark partition through rows 190–749. Using the [study 270](sprint270.md) frame spacing gives 92.06 + (3405.69 − 5228) × 0.9144 / 22.08461. This extrapolation outside the central frame controls gives a comparison only.
* On the [6,000 pixel scan](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), measure the forward wall at column 3496. The local estimate takes the 19.44 m crossway wall and subtracts 164 or 160 pixels at the respective [study 291](sprint291.md) scales. The full fit uses the same slopes but independent intercepts. Its residuals are about 0.22 and 0.20 m RMS. The two White Star results share evidence.
* The current wall lies within 115 mm of both local estimates and 72 mm of the comparison. Moving it to the furthest estimate would shorten all eight rooms. Neither drawing establishes a precise as-built station.

## What remains provisional

The [light survey](spaces/d291-lights.csv) marks 245 and 250 as ahead of the first-class print. The inquiry describes the space without assigning individual lights. D006 is the best supported assignment for both, pending a yard section or interior photograph. The 350 and 360 mm diameter controls are model inputs. The lining width, splayed reveals and inner rims are estimates. The narrower inboard lining is retained from the covered promenade. Only the existing exterior panes are glazed.

The first fit used a circular recess across the entire 1.67 m from the lining to the pane. In the eye-level view it appeared as a deep funnel. The revised lining has a rectangular recess with a smaller round throat near the shell. Its inner panel is 12.39 m from centre, about 0.45 m inside the glass. The export checks 55 mm of clearance to the loft at the rim of the rectangular panel. This is an adjustable visual fit, pending evidence of the actual frame and lining section.

## Reproduction

Run `node viewer/check-291.mjs` for registration and `node viewer/check-362.mjs` for 24 sightlines at standing and seated heights, 96 lining probes and 96 panel clearance checks, 192 wall probes and 949 floor and overhead pairs. Minimum sampled headroom was 2.560 m. The route suite walks both sides from the approaches to the E stairs and crosses the new strip in both directions. Regenerate the diagram with `python3 plan/diagram362.py` after export.
