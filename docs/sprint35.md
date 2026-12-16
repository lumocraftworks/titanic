# Study 35 · Exterior review and access audit

## Eleven viewer observations

Local captures and submitted comments stay outside the repository. The following checks use ship coordinates in metres, measured aft from the forecastle break. No texture or lighting changes.

| Area | Change or finding | Evidence and limits |
| --- | --- | --- |
| No. 4 hatch | End coaming 6 mm below the metal cap. | [Read, hatch covers](https://rms-titanic.fr/otb/armement/otb_ecoutilles.pdf) and [study 11](sprint11.md) control footprint. Construction clearance inferred. |
| A promenade | Continuous 32-segment elliptical reveal, rail cap and two lining strips on both A and B. | [Southampton departure](https://commons.wikimedia.org/wiki/File:1912_Titanic_Departure.jpg) supports rounded returns. Radii and trim are estimates. |
| Café Parisien | Park sliding panels against solid piers. Narrow and redistribute the six inboard screen openings to clear both leaves. | [Café account](https://www.titanicpages.com/cafeparisien) and [study 22](sprint22.md). Internal 1.02 m openings and bays are a fit, distinct from outer windows. |
| After Grand on B | Wall grip on brackets replaces the guard embedded in the return panelling. Apply the same rule to the forward return flights. | [Shipbuilder stair illustrations](https://www.encyclopedia-titanica.org/passenger-accommodation.html). Brackets, offsets and grip inferred. Open edges retain guards. |
| Forecastle | Separate the anchor recess liner from the cut face of the deck. | [Fittings survey](fittings.md). Clearance is for the mesh. |
| Forward windows | Retain paired centres at 1.13, 2.68, 3.56, 5.99 and 7.58 on A, and 1.94, 5.18 and 8.01 on B, plus B doors at 3.71. | Mirrored in the [export audit](spaces/windows28.csv). Unequal intervals and off-axis view explain the apparent asymmetry. [Departure photograph](https://commons.wikimedia.org/wiki/File:Titanic_leaving_Southampton.png) is insufficient for surveyed offsets. |
| B foredeck door | Separate the backplate and horizontal rail in the repeated joinery. | [Study 29](sprint29.md). Backplate begins at 829 mm and rail ends at 808 mm. Passage beyond remains reserved. |
| Well cap | Stop the horizontal cap at each curved return, with matching widths and 24 segments. | [Form references](form.md). No evidence for an independent projecting ledge inside the curve. |
| Boats | Refit lower ribs, floors and clamps inside the triangulated shell. | [Read, 30 ft lifeboat](https://titanic-cad-plans.website/wp-content/uploads/2024/10/30-ft.-lifeboat-article.pdf). Keep 9 inch spacing. End taper inferred. Disabling the frame group isolated the marks. |
| Boat Deck forward Grand | Add paired operable leaves at both exterior thresholds, atlas X776 and X777. | [Boat plan](https://www.encyclopedia-titanica.org/titanic-deckplans/boat-deck.html) and [study 18](sprint18.md). Existing 1.68 m openings retained. Paired division, round lights and inward swings provisional. |
| Bow and stern edge | Return the white lip horizontally and retain the lower white rails in the overview. | [Departure profile](https://commons.wikimedia.org/wiki/File:1912_Titanic_Departure.jpg). Preserve the 190.5 mm model height separate from the buff band. At 180 m a 480 px high view projects this to about 0.43 px. Visibility still depends on resolution. |

Run `node viewer/check-35.mjs` after rebuilding. Both reported surface pairs passed 12,000 rays each at three nearby camera positions. The first diagnostic found 172 and 112 competing front surfaces respectively. The repeat test rejects a separation below 0.1 mm. The shared rigid boat study passes 18,316 vertex, edge and centre samples below the rubbing strake. Door checks test targeting from both sides, paired operation, crossing at three speeds and occupied thresholds. Use checks 22, 29 and 32 for café sightlines, rigid movement and wheelhouse connections.

## After third-class entrance and lower landings

The [comparative D Deck plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) shows two compartments just abaft No. 6 hatch with doors facing the third-class entrance. Inspect the 6500 px wide rendering from x 320, y 160 to x 1420, y 710. The bow is to the right. Use the hatch after edge at station 198.96 and the 18 ft breadth in [study 11](sprint11.md) to register the pair. The plate is schematic. [British inquiry, decks and accommodation](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) supports third-class accommodation aft but does not settle either compartment label.

Replace the two former leaves backed by the wall of the hatch with doors on the hall partition. The adjustable lower.aftRooms controls in controls.json give station 201.24, outer bound 2.74, door centres ±1.98 and opening width 0.90 m. These values and the swings into the rooms are inferred. D067 and D069 are bare compartments with framing, D068 and D070 are side returns. Preserve the hatch barrier. The doors remain partial in the audit until the uses and fittings can be substantiated. Enter at AFTERD. ENTRY35 faces the forward Boat Deck pair.

The D crossing connects both banks. Follow the four flights down to E and the narrower pair down to F and G. Tests traverse the outboard returns on these three lower landings. The F and G tracks clip the boundaries of F069–070 and G063–064. These are tests of landing space only. The full alleys and adjoining cabins on the [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and [G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) plates remain unconfirmed. No shortcut through passenger divisions was added.

The window audit counts eight faces for the four new door lights, one interior and one exterior per leaf. These do not add eight distinct windows.
