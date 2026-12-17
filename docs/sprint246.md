# Study 246 · Portlight recesses on F and G Decks

## Separate a blocked room view from a blocked opening

The [side profiles](https://titanic-cad-plans.website/titanic-plans/) and [port drawing](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) supply the working stations from [study 244](sprint244.md). Compare the [F Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf), [inquiry accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) and [class accommodation descriptions](https://www.encyclopedia-titanica.org/passenger-accommodation.html) to identify the spaces along the sides. The [Project 401 galleries](https://titanichg.com/project-401) are a comparison lead for berth arrangements and privacy screens. No gallery image was used to locate a particular scuttle or assign a metal finish.

Start with the 92 marks tagged for lining review. Cast a five-by-five grid through the original export at 0, ±0.20 and ±0.38 times the profile diameter along both axes. Require the same two wall planes at all 25 samples. Test the centre and 24 positions around the lip at 0.44 diameters for contact with other fittings within 50 mm inboard of the lining. Reject a submerged mark at the loaded draft.

The [76 accepted centres](../exterior/ports246.json) comprise 33 port and 41 starboard on F and two starboard on G. Fit collars to the measured inner faces, preserving the common 24-sided ring from study 244. Twelve positions had bunks in the longer survey path and two had cooling-room screens. Keep these objects in place. A berth or screen can obstruct a view without filling the aperture. Compare the [cooling-room screen](sprint33.md), [second-class berths](sprint130.md) and [engineering accommodation](sprint143.md). The presence of a clear throat cannot establish the historical use of a deadlight or prove the dimensions of its fasteners.

## Sixteen outstanding positions

Stations are metres aft. P and S identify port and starboard.

| Reason for holding | F | G |
| --- | --- | --- |
| Lining terminates within the lip survey | P 15.30, both 120.35, S 137.75 | P 11.65, both 183.45 |
| Additional face near the edge of the opening | P 62.85, P 116.70, P 135.90, both 141.40, P 156.00, S 156.05 | — |
| Screen touches the fitting zone | S 61.05 | — |
| Centre below loaded waterline | — | P 140.35 |

The G mark at 140.35 m has a model centre at −14.267 m against water at −13.8832 m. It was originally classified by the obstructing lining. Recheck the drawn symbol and vertical registration before interpreting it as a window. The two previously flagged draft questions near 91.50 m fall outside this batch.

## Reproduction

Run `node viewer/check-246.mjs` against a fresh export. Recover each mouth plane from its fitting, check both lining shoulders and probe each opening at nine offsets from both directions. Check the shell remains at the sixteen deferred marks. The chamber-facing probes start 21 mm inside the lip, so the test is local to the assembly. Where a registered opening intersects a bank survey sample, require the glazing and check both adjacent wall sections.

The combined export passed all 1,368 aperture probes and the 27 bank checks. At F Deck walk coordinates (−12.18, −122.15), a 1.65 m eye looking to port at pitch −0.155 radians sees only the glazing along the central ray. The equivalent starboard check at (12.18, −122.20) also passed.
