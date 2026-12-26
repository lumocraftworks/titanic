# Sprint 88 · The greaser’s rounds

[Thomas Ranger’s evidence, questions 3984, 3992 and 4015–4024](https://www.titanicinquiry.org/BOTInq/BOTInq05Ranger01.php)
establishes that a greaser oiled electric fans. He repaired fans in the
workshop and could shut down the stokehold fans in their fan rooms. The
court referred to fans abaft the racquets court and around the boiler
casings on F Deck. His count of 45 fans working covers several systems.
[The Shipbuilder, Forced Draught and Fans, figures 49–50](https://www.encyclopedia-titanica.org/the-propelling-machinery.html)
identifies twelve stokehold fans, two per boiler room.

## Where the ducts would emerge

Project the [existing risers](sprint80.md) vertically to F at ±4.23 m
using the [space register](spaces/spaces.csv). The table gives the
centre of the trunk, with stations increasing aft. It tests a proposed
routing against current reservations. Neither the duct offsets nor the
room edges have been surveyed on an as-built drawing.

| Boiler room | Station m | Port | Starboard |
| --- | ---: | --- | --- |
| 6 | 38.3816 | F098 cabin | F012 alley return |
| 5 | 41.6328 | F021 linen | F023 bath service |
| 4 | 59.0064 | F030 electrical and bake service | F033 bath lobby |
| 3 | 76.3800 | F039 fans | F040 fans |
| 2 | 93.7536 | F042 dining | F043 dining |
| 1 | 112.0416 | F049 pantry approach | F051 galley approach |

[Study 492](sprint492.md) replaces the earlier port alley projection with the after cabin. A vertical continuation would meet the transverse berth. The modelled duct stops below F Deck. Do not open a passage through the berth or assume the entire casing extended vertically. The starboard projection falls within the return of F012.

Only No. 3 reaches the existing fan spaces directly. Keep the other ten
upper connections open. Seek an F Deck machinery plan and trunk sections,
particularly around the first casing aft of the racquets gallery. Check
for changes in casing width and trunk offsets before moving any walls.
The outer fans in F039 and F040 still have no established boiler assignment.

## Working faces and access

Four existing fan faces now have concentric guards, bearing covers, bed
bolts and offset oil feeds. The bearing design, guard pattern, oil cup
and handedness are plausible fittings to test access. Ranger does not
specify them or establish his precise path. The oil feeds stand to the
right as viewed from the aisle, clear of the two inner ducts.

At F Deck station 77.55 m, x 6.60 m, face forward and slightly down.
Follow the transverse gangway to approach the other three cups. Each
return walk begins at 77.66 m and turns at 76.99 m. After export run
`node viewer/check-88.mjs` for all twelve projections, four bearing and
cup pairs, occupied footprints and four round trips. Checks 80 and 84
cover the adjacent ducts and controllers.

[Starboard outer fan bearing and oil feed](views/review89/89-FAN88.jpg) as seen from the gangway.
