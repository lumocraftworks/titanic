# Working doors and C Deck cabin furniture

## What the evidence supports

The [Titanic court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) supplies the working room boundaries and adjacencies described in [study 28](sprint28.md). Retain the discrepancy between the working count and the journal. No cabin has been promoted to a verified sailing-day interior.

| Evidence | Geometry decision | Remaining uncertainty |
| --- | --- | --- |
| [Welch, Olympic C-76](https://commons.wikimedia.org/wiki/File:Olympic_C-76.jpg) and [The Shipbuilder, June 1911, fig. 101](https://www.encyclopedia-titanica.org/passenger-accommodation.html) | In C-76 model parallel bedsteads, framed ends with a raised head crest, turned corner posts, padded side returns, valances and an upholstered chair back. Use the visible panel divisions and low grille for the inner door study. | Olympic comparison. The same simplified family at C-74, C-78 and C-80 is an inference. Bed widths, mouldings and exact positions may differ. |
| The Shipbuilder, figs. 99–104 and first-class accommodation description | Use pairs of beds and allow for a sofa, washstand, table, seat, press and dressing furniture. Add desks, seats and sofas where the plan allows. | C-63, C-76, C-80 and C-84 have distinct illustrated precedents. A common frame does not reproduce each decorative style. A separate dressing table, writing desk and complete loose inventory are unresolved in many rooms. |
| The Shipbuilder, figs. 109–111, C-9, C-117 and C-15 | Two lower beds and a folding upper in each example. Apply that combination provisionally to 55 of the 60 triple readings, including these three. Model the upper stowed. | C-7 retains two lower beds. C-32, C-33, C-38 and C-39 fit one each in the present boundaries. Revisit partition positions and lights before fitting the missing places. |
| [Accommodation key](https://www.encyclopedia-titanica.org/deck-plan-key.html) | Keep 28 optional upper positions separate from the 55 regular upper studies. | Deployment on any specific voyage is unknown. |

The [137-room schedule](spaces/cabins28.csv) records the actual model inventory. HingedUpper means a regular upper study. The optional_pullman column counts additional provision separately. Bed and sofa positions outside the four fitted suites use available wall lengths, light clearance and approach envelopes. Inventory gaps in narrow rooms are deliberate research flags. Single-room layouts use the journal's A and B Deck examples as comparisons only.

## Door schedule

The Blender build writes origins, horizontal axes, sizes, labels and families to routes.json. Widths follow the model openings. Leaf thickness, operating angle, hinges and handles are trial dimensions. A grille is modelled in relief. Neither that detail nor the side of the hinge is confirmed for every room. C-69 and C-75 hang on the aft side to keep the wardrobe approaches clear. Open passages and leaves already parked against walls remain open.

| Group | Moving leaves | Scope |
| --- | ---: | --- |
| C Deck rooms | 247 | Bedrooms, connecting doors, wardrobes, baths and service spaces. |
| C Deck cupboards | 318 | Two leaves on each of 159 presses, with shelf space behind. |
| Exterior and fitted fronts | 36 | Includes the two faces of B boarding doors moving together and the inner D Deck gangway assemblies. |
| Shell | 58 | Coal, ash, landing and cargo closures. |

Counts refer to moving assemblies, not unique historical openings. Hull plating, safety boundaries and solid reserved volumes remain in place. An inspection leaf may open onto a backing surface. Inner and outer shell studies are independent. Only the modeled C Deck room doors add walking barriers. Lift gates, missing spaces and doors represented only by a marker in the atlas are outside this schedule.
