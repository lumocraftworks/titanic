# Study 294 · Two directions at the E Deck stair

**Keep the rising flight near the lift centreline.** The mark 41 px to port in [study 292](sprint292.md) separates two runs. The arrow on the middle run forks toward both D returns. The port run appears to descend toward F. The best first correction is the starboard approach to the lifts at X1137. The viewer still uses a bypass through the space shown as E-26 and E-27.

![The two flights and the route to the lifts](plan-294.svg)

## Repeating the trace

Use the [White Star Line plan, c. 1912, SHSA Love Collection L2021.003.002](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) and [detail photo 004](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) at 6,000 × 4,000. Inspect (1820,2800) to (2570,3250) and the E key at (3960,3410) to (5650,3870). Render the comparative [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) and [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) plates 9,250 px wide, crop 1,600 × 815 from (5100,310) as in [277](sprint277.md). The bow points right. The [control register](spaces/return294.csv) gives original photo pixels and local E crop pixels measured from top left. Rectangles bracket principal lines, excluding recesses. The two plans may share a drawing source.

| Landmark | White Star rows | E plate rows |
| --- | ---: | ---: |
| Lift bank | 2840–3086 | 173–380 |
| Port lane, probable descent | 2840–2922 | 173–239 |
| UP lane, bifurcating arrow | 2922–3002 | 239–307 |
| UP centre minus lift centre | −1 px | −3.5 px |

Even allowing three pixels per reading, the UP axis is closer to the lift centre than to the dividing line. The port label is blurred. Read it with the separate D and UP marks on the comparative E plate and the transverse UP stair on F at crop columns 740–804, rows about 200–300, beside the fans. [Lester Mitcham's explanation](https://www.encyclopedia-titanica.org/community/threads/stairs-to-fdeck.17882/) also describes a straight main stair and a two-stage port descent. This secondary account supplies no dimensions. The [inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) distinguishes the E termination of the main stair and the F baths.

For a **local trial** map gate and after wall columns (2236,1849) and (883,557) to stations 53.40 and 62.80 m. Map each bank height to the current width of 6.10 m. This gives UP spans of 1.98 and 2.00 m and port axes at x −2.03 and −2.08 m. The common foot falls near 60.30–60.32 m against 60.90 m before the modeled bow. These values inherit the model anchors. The present 2.70 m flared flight cannot simply slide sideways.

## Put the lift approach back before fitting the rooms

* The photo and plate show the passenger alley opening into the strip between the lifts and ladies' lavatory. Its midpoint projects to 51.98 and 51.79 m. [Study 281](sprint281.md) retained X1137 at 51.95 m for review. A trial 1.22 m opening there fits inside both readings. Preserve X858 and X859 at 61.90 m. No corresponding port or forward opening follows from this evidence.
* Both cabin doors face the starboard alley. The photo gaps near (2127,3193) and (1983,3193) project to 56.06 m for E-26 and 59.56 m for E-27. The shared wall falls at 56.69–56.90 m. Each room shows an inboard wash-basin, a longitudinal lower berth against the alley side and an optional Pullman upper in the key. E026 and E027 in the atlas are unrelated crew spaces on port. The passenger rooms fall within E054 and E055. Their alley edge projects to x +5.58–5.70 m against today's +6.18 m. Check lining depths before fixing room widths.
* At each projected approach the export has solid walls centred on x +4.32 and +6.18 m. Between them the middle strip has no E floor and the F overhead at x +5.62 m is 120 mm low. D provides the ceiling. The working bypass runs at x +3.68 m from X859 past the lifts, inside the proposed rooms. First connect the alley and lift lobby across both walls, with a common floor and collision controls. Verify a continuous approach to every lift before closing this bypass.
* Forward of the lifts, the two small E bathrooms flank a narrow link at about 48.2–48.3 m, separate from the F bathing suite. Their forward extent reaches 45.7–45.8 m across the present 48 m boundary into E053. Resolve the lavatory return and individual door breaks before cutting X1117.

## Test the two-stage descent separately

The trial starts forward from station 60.30 m on x −2.03 m, turns at 56.90 m beneath the returns and reaches the current F lobby at x +1.55 m. A 1.34 m width and nine plus seven equal rises over 2.5908 m fit the F032 reservation. The 27 first-run probes meet the continuous E slab. Four also conflict with the flared stair and its ironwork. The 21 transverse probes give at least 3.15 m to the retained overhead after the proposed drop. These probes omit replacement fittings. Check the fan space under the first run, cheeks, guard, riser count and both clearances before changing the existing [bath walk](sprint277.md).

Run `node viewer/check-294.mjs` after export. It tests both traces, nine approach lines, the floor gap, the current walk from starboard and 48 trial tread positions. Update the closed-wall assertions here and in check 281 when X1137 opens. No geometry or route changed in this study.
