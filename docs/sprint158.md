# Study 158 · Two entrances to the third-class galley

The [British inquiry, F Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) groups the third-class stewards, galley and pantries in the compartment immediately forward of the engineering quarters. [The Shipbuilder, Kitchens](https://www.encyclopedia-titanica.org/passenger-accommodation.html) places the cooking spaces at the after end of the dining saloon and mentions the bakery. Neither account supplies the widths or swings of individual doors.

## From the saloon to the range

Render the [F comparison plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) at 6,500 pixels wide, bow right. Inspect the starboard strip from (2580, 485) to (3135, 781). The galley lies immediately left of the transverse line near column 2911. Two door strokes are visible along its inboard wall. The pantry is on the opposite side of the transverse line. The bakery is farther aft and inboard.

Use local registration between K at column 2650, station 120.0172 m, and the [modeled saloon end](sprint36.md) at column 2911, 109.74 m. These points give 39.38 mm per pixel. Subtract the offset to the right of K times this scale from 120.0172 m. The second anchor depends on the modeled dining room length. A few pixels of uncertainty correspond to a decimetre or more.

| Fitted leaf | Approximate column | Station aft | Assembly |
| --- | ---: | ---: | ---: |
| Forward | 2881 | 110.92 m | 929 |
| Aft | 2802 | 114.02 m | 1354 |

The previous single opening at 112.39 m lay between them. Keep one R36-169 room record with two separately operable 825 mm leaves. Preserve the existing assembly numbers. X1077 follows the unobstructed throat at x +4.32 m. X1078 at x +10 m faces the shared 96 mm wall. Keep it for review rather than cutting through the wall. This reduces unmatched points from 513 to 512. No new through route is claimed at the centre casing.

## Fit and discrepancies

The [Titanic Belfast account](https://www.titanicbelfast.com/history-of-titanic/titanic-stories/titanic-food-for-all-classes) reproduces the Wilson commission. The large range frontage and oven count associated with the principal kitchens cannot be assigned to this room. Try a shorter two-sided range with six removable plates, framed oven fronts, handrails and a shelf bench, using [study 48](sprint48.md) for comparison. The 3.12 m length, working heights, number of doors and location are model choices. Flues, fuel handling, sinks, service connections and other appliances remain unresolved.

The two rectangles R36-170–171 previously labelled bakery extend over several smaller food service divisions on the plate. Retain a broad service label. Avoid fitting ovens there. R36-166 is a pantry service reservation only. The printed port pantry extends forward into the modeled dining region. Resolve both pantry outlines with the adjoining seating and stair before moving those partitions.

## Inspection

Start at RANGE158. Run `node viewer/check-158.mjs` and `node viewer/check-36.mjs`. Six service bays passed 10,860 enclosure probes with 649 mm minimum sampled hull clearance. Twenty-one equipment probes checked the feet, plates and bench top. All 21 walks from the saloon and back passed, including both galley entrances at 1×, 3× and 6×. A closed door was selected from each side. The galley walk circles the range and bench. The [aft trial](sprint159.md) has its own 7,236 enclosure probes.

[Range and preparation bench on F Deck](views/review161/161-RANGE158.jpg)

## Whole-ship door regression

The second galley leaf adds one operable assembly to the walkable subset. The old fixed expectation of 978 failed after all individual door checks passed. The updated check keeps an exact count of 979 and requires 1,958 targeting tests and 1,958 crossings. The rerun also passed 12,241 floor and headroom samples and 97,928 body probes.
