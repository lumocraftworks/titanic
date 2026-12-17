# Study 179 · Forward watches, E to G

Follow the double spiral landings from [study 37](sprint37.md) and look forward beside No. 1. There are six partial crew spaces here. No passenger connection, watertight passage or extra door is proposed.

## Which crews slept here?

The [British inquiry report, E, F and G deck paragraphs](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) identifies each crew group, its deck and its complement. It explicitly divides E into three compartments. It does not place individual beds or give the G division by side.

| Reservation | Model assignment | Reported capacity | Trial places |
|---|---|---:|---:|
| E 292 / 293 / 294 | Trimmers, port / starboard / forward | 24 each | 6 / 6 / 12 |
| F 295 | Third watch of firemen | 53 | 12 |
| G 296 | Leading firemen, port | 15 | 6 |
| G 297 | Greasers, starboard | 30 | 6 |

For comparative registration, orient the [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf), [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and [G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) drawings with the bow right. Study 37 uses x 5660–5890 at a rendered width of 6500 pixels to locate the spirals relative to No. 1 and bulkhead B. Preserve that reference and the [crew circuit](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php), questions 4859–4866. Separate registration is necessary on each sheet. The room footprints, door centres, side assignments and internal divisions remain provisional. The 48 trial places cannot account for a complement of 170. In particular, confirm the actual transverse division on G before fitting more furniture.

## What changed

The former outboard E returns at |x| 5.93 m left just 144 and 145 mm to the sampled hull after allowing 51 mm for half the partition and its toe strip. Move them inboard 140 mm to 5.79 m. The same stations and heights on the existing loft give 284 and 285 mm. This is a model allowance, not a measured framing depth. Forward E and F ceiling chords also exceeded 4 mm deviation near the middle line. Split the lining, deck and bulkheads across camber, retain sheer breaks and seat the level E wing sills over the sloping deck.

The longitudinal iron tiers, forward pillows, folded covers, rails, ladders and ventilated locker fronts follow the [comparative seamen’s trial](sprint171.md). Berth orientation and tier count are inferred. No evidence identifies a basin inside any of these six rooms. Keep the [washrooms](sprint163.md) separate. The original 0.93 m centre spacing between the inner two stacks gave only 0.19 m between collision boxes. Redistribution gives a minimum 0.51 m aisle on G between the new 0.70 × 1.94 m frames. Ladders face those lanes. Each post and locker foot takes its own local deck height. Locker and ladder fittings are static.

## Verification

Run `node viewer/check-179.mjs` against the regenerated room list, navigation and shell/bow exports. It samples hull clearances at 49 stations and ten heights per side, both faces of walls, deck and overhead, closed leaves, jambs and thresholds. It also checks berth feet, bedding, ladder bars and locker fronts, then walks from the landing through each door to the aisles and back at 1×, 3× and 6×. These tests assess the trial fit, without validating historical capacity or use of the landing beyond the surveyed crew route.

![Forward G Deck watch](views/review181/181-WATCH179.jpg)
