# Study 240 · A Deck public rooms · 17 December 2026

## Evidence and inspection angles

Use the [1911 Shipbuilder account and illustrations](https://www.encyclopedia-titanica.org/passenger-accommodation.html) as comparative Olympic-class evidence. Figures 80 and 83 control relative position and grouping. Compare against the [A Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/plana.pdf) and [registered aft plan](views/review21/plan.svg). The following are inspection directions. A matched photographic overlay and a Titanic-specific inventory remain outstanding.

| Registered space | Sight line and comparison | Modeled change and limits |
| --- | --- | --- |
| A041 and A043 | Face forward from the reading room towards the raised recess, then reverse under the arch to the fireplace. Compare figures 80–81. | The arch has a second molding, stepped plinths and three narrow beads on each jamb face. The mantel has stepped shelf edges and jamb relief. The white finish and raised forward recess are described. The section, 108 mm rise, writing desk positions and oval frame are estimates. |
| A045 | Look aft towards the bookcase, then forward towards the fireplace and starboard entrance. Compare figures 79–80. | Paired scrolls and central bosses sit within the upper wall panels. The carved Louis XV treatment is documented. The repeated motif simplifies varied carving. Mantel profiles and post collars are fitted details. Ceiling height, plaster relief, shelf contents and seating clearances still need comparison. |
| A065 | Look aft from the card groups towards the settee and fireplace. Compare figures 82–84 and the [Titanic smoking-room description](https://www.encyclopedia-titanica.org/bastion-of-masculinity.html). | Eight round tables have a raised rim, floor flange and a ring on a short bracket facing each chair. The account supports raised edges, anchored bases and adjustable cup holders. The 30 fixed rings, round tops and pedestal proportions are interpretations. The central oval table remains separate. The mantel gains the same edge and jamb treatment as the other hearths. Lion statuettes, glazing subjects, picture, inlay and exact number and placement of columns remain unresolved. |
| A070 and A071 | Look forward from each aft entrance, comparing the trellis and chair groups with figures 83 and 85–86. Only port has the drum. | Two extra curved bands cross the seventeen ribs of each of sixteen cane chairs. Each follows the existing flare, 46% and 63% up the back. These fractions are estimates. Settees, planting, woven surfaces, fastening details and actual chair grouping remain open. |

The new geometry stays inside the previous furniture and wall footprints. No textures, light changes or new walking exclusions. The [port drum](sprint236.md) still has a folded leaf. The [bar-window study, figure 9](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic-Smokeroom-Bar-Windows-revised2-1.pdf#page=6) helps locate the entrance. No leaf arrangement or mechanical dimensions were established here. The existing X369 route crosses the drum centre. Adding a rotating shaft would require a new collision-aware path around it and tests at every walking speed. The present route does not demonstrate a working revolving door.

## Six checks

The [dated register](spaces/reviews69.csv) passes **Located** for these six reservations only. The evidence establishes use, order, side and relation to adjoining rooms. It leaves absolute frame registration and clear wall dimensions open. The [earlier dimensional audit](sprint21.md) still applies.

* **Enclosed** remains open pending a continuous check of the ceiling, bay returns and interfaces between room and promenade.
* **Accessible** remains partial. Tests cover the main approaches and returns. Drum operation, historical service restrictions and door hardware need separate checks.
* **Furnished** stays open until a room-by-room inventory and clearance comparison resolves the gaps above.
* **Detailed** stays open for the unverified substitutions and omissions in the table.
* **Verified** stays open for all six.

Run `node viewer/check-240.mjs` on the export. It checks the six register decisions, adjacency, the port-only connection and 93 probes through the new arch, panel boss, mantel shelves, post collars, table fittings and chair backs. Repeat `node viewer/check-20.mjs`, `node viewer/check-21.mjs` and `node viewer/check-236.mjs` for the entrances, return walks and earlier fittings. The probes test construction in the model. They cannot prove the original profiles.

All four checks passed on the 17 December export. The route suite includes 18 directed trials. [William H. Rau’s 1911 Olympic reading room photograph](https://commons.wikimedia.org/wiki/File:Wrau-olympic-reading-room.jpg) is an additional reference for the future camera match.
