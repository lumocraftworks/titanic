# Study 260 · Berth lights beside the forward stairs and after hatch

Visit [the port forward room](https://rmstitanic.app/explore/?start=PORT260) and look along the upper berth. On G Deck inspect R36-192 and R36-202 on opposite sides of the after hatch. Sightlines change sharply with eye height and distance from the upper berth.

## Evidence and uncertainty

The [profile pair](https://titanic-cad-plans.website/titanic-plans/) is the source for the F port mark at 15.30 m and the two G marks at 183.45 m. The [F Deck comparison](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) shows outboard divisions beside the stair, with unequal bay widths. The [G plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) shows a branch and different subdivisions on the two sides. At a rendering width of 1,350 pixels, N and O near columns 242 and 157.5 correspond to stations 177.6244 and 194.0836 m. The G marks project near column 212.1. One pixel spans about 195 mm. That cannot establish a precise wall end or a symmetric pair of rooms.

Retain the present cabin assignments, stair, berth uprights and doors pending better interior evidence. The [1912 accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the accommodation groups. The inferred fit of these particular berths and their recesses remains open for review.

## Fitting the openings

Use the [study 256](sprint256.md) angled sleeve. Both outer centres on G remain at the drawing station and the F centre stays clear of the stair. Shift only the inboard mouth with respect to the profile mark.

| Audit IDs | Inboard face from centreline | Mouth shift | Cut radius | Nearby transverse wall centre |
| --- | ---: | ---: | ---: | ---: |
| 247 | 10.893 m | 85 mm aft | 78 mm | 15.24 m |
| 1855 and 1856 | 9.983 m | 111 mm forward | 67 mm | 183.47 m |

These offsets are model clearances. A perpendicular probe at the glass centre can now hit the edge of the lining. The local test follows the inclined recess and requires unobstructed transparent glazing from each side, including 45 mm inboard of the panel. The G upper berth partly obstructs longer views. Only a narrow oblique view was found at standing height. No clear seated ray was found in the sampled areas of the three rooms.

## Reproduction

Run `node viewer/check-260.mjs` on the exported ship. The test checks 150 two-way paths, 72 retaining lip and wall pairs and three standing sightlines through the furniture. On G try an eye height of 1.65 m, station 183.0443 m and transverse distance 8.10 m on either side. Retain the other two lower holds at F starboard 61.05 and G port 11.65. The screen and the baggage boundary need separate evidence.
