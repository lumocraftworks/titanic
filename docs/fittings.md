# Exterior study 05 · cargo handling and exposed services

[Editable scene](../exterior/Fittings.blend) · [Generator](../exterior/fittings.py) · [Route study](raised-decks.md) · [Viewer](walkthrough.md)

## Crane evidence and placement

The 1911 [Shipbuilder electrical equipment chapter, Electric Cargo Cranes and fig. 129](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) gives maker, capacity, radius and pulley height. [Bob Read's crane study, figs. 1 and 2](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Crane-article.pdf) shows the jib heel, sheaves, stays, driver's position on the left looking along the jib and features of the base. The [court exhibit, sheet 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) locates the crane circles, swing arcs and hatchways.

| Pair | Deck | Capacity per crane | Radius / deck to pulley centre | Trial centre (absolute X, s), m |
| --- | --- | ---: | ---: | ---: |
| 3 | Forward well C | 2½ tons | 27 / 29 ft | 7.04, 12.95 |
| 4 | A aft | 1½ tons | 21 / 20 ft | 11.36, 169.24 |
| 5 | After well C | 2½ tons | 28 / 27 ft | 7.86, 184.97 |
| 6 | Poop B | 2½ tons | 29 / 26 ft | 7.55, 202.45 |

The source pairs the two aft radii and heights in order. Assignment to 5 and 6 follows their listing and remains provisional. Slew headings show an outward inspection pose within the apparent arcs, with short suspended hooks. Pedestal profiles, mast and platform proportions, flange sizes, rigging thickness, access covers, handles and fastener count are inferred. No internal drive or moving mechanism is claimed.

On the C row, the forward bases lie about 280 px off centre and 95 px forward of the B break at roughly 41 px/m. The prior cylinders at X ±8.25 and s 14.25 encroached on the wall. New foundations use local deck height and stay upright independently of sheer. The radii, angles and positions are in [controls.json](../exterior/controls.json). Each record gives hold number, level, s, absolute X, pedestal radius, reach and height in feet, degrees from aft toward outboard and the detail section. A resident silhouette and a separately loaded set of mechanical details share one local frame.

## Forward crew landing

The [reproduced amended enclosure plan](https://titanic-cad-plans.website/wp-content/uploads/2025/03/Crew-Stairway-article.pdf#page=2) shows the February 1912 annotation. Read discusses a 31 inch opening and 27 inch clear width with a sliding door. Use 31 inches (0.7874 m) between jambs in the open inspection model, centred at s 24.55 on both sides, replacing the generic 1.10 m gap. This tests a proposed dimension. The presence, type and exact dimensions of the door remain unresolved.
