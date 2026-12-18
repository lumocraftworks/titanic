# Study 283 · D Deck dining chairs, side windows and hatch returns

## Eight contacts at four seats

Two end chairs in the second-class dining saloon at station 164.92 m passed through the wall lining, glass and frame. The backs of two more chairs on the first pair of long tables intersected the forward pillars. These were mesh contacts. Counting the chairs or checking their centres against the table reservations missed all eight.

[The Shipbuilder, 1911, figures 113–114](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html) describes long tables, revolving seats and 394 places. The [surviving Olympic chair](https://www.titanicmuseum.org/artefacts/second-class-dining-chair/) has replacement legs. Retain the [study 23](sprint23.md) capacity and common swivel mesh. Exact anchorage, table grouping, end settings and distances from the table are inferred. The plates and tumblers indicate places in the model, without claiming a specific service or pattern.

* Move the two shorter tables, their side chairs and end chairs 200 mm inboard. Their outboard edges now sit at 12.06 m from the centreline. The two end seats at 12.44 m retain the 380 mm spacing from the ends of the tables. Include their full back rails in the collision bounds. Give the two previously empty places the same plate and glass as the other 392. That adds 144 triangles to the existing two material groups.
* The 688 mm offset of the side seats let the curved backs project past the 930 mm half-depth of the table reservations. Use 650 mm. Use 580 mm on the forward face of the first pair to clear the posts. These are changes to the fixed pedestal positions. No swivel animation or moving furniture.
* Run `node viewer/check-283.mjs` after export. Replay the old chair positions against the unchanged window assemblies, lining and pillars. Test all 394 actual chairs against their reservations, one another and surrounding meshes, excluding deck contact. Check the count and position of the new settings. Open the three double doors, sample all six leaf sweeps and walk eleven paths both ways. These include the two side entrances, the turn past each shortened table, the two forward cross aisles on either side, the service lobby and the central passage. Use the open leaf geometry for movement and omit the corresponding closed panels from vertical body probes. Repeat `node viewer/check-23.mjs` for every second-class threshold and the seats.

## Does a stepped after wall solve the first-class window discrepancy?

Only partly. [Study 275](sprint275.md) followed the [1912 inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) through a chain of transverse boundaries. It treated the second-class saloon's after wall as straight across the ship. On the [comparative D plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) the middle projects farther aft between two banks of cabins. This materially changes which partitions can reach the shell. The following is a diagnostic only. Run `node viewer/check-283-register.mjs`.

With the bow right and width 6,600 px, use the [frame fit](sprint270.md) of 0.9144 m per 22.08461 px. The [stewards’ stair](sprint10.md) at about column 2832 and station 115.8344 m suggests 108.878 m at column 3000. The frame fit gives 108.857 m there. Compare the first-class [figure 76 fit](sprint258.md) of 108.743 m. Try a first-class dining end of 108.80 m with 56 ft of pantry and 45 ft of kitchen. The pantry and kitchen then end at 125.869 and 139.585 m respectively.

| Control | Reading and interpretation |
|---|---|
| Second-class forward wall | Column 1852 gives 156.390 m. The preceding service run becomes 55.13 ft against about 54 ft reported. |
| Centreline after wall | Use the inquiry's 70 ft length, giving 177.726 m. Extending this reference to both sides would overlap a shell mark by 31 mm. |
| Outboard wing ends | Inspect the centre partition near column 1329 in rows 292–339 and 602–642, then the return at column 1370 in rows 247–274 and 654–684. The 41 px step puts the wing ends at 176.028 m, close to the current 176.03 m. |
| Further accommodation | Starting the reported 88 ft from the wing ends gives 202.850 m. Clearance to the nearest shell mark is only 10 mm. Increasing the return by one pixel changes that to a 31 mm overlap. The inquiry does not identify the measuring face. |

The apparent agreement to millimetres depends on the chosen scale, line centres and the interpretation of a rounded room length. The earlier 1911 length was 71 ft. The D drawing itself spans 523 px or 21.65 m, close to that earlier value. Do not take the fitted wing end as a surveyed position.

## A second constraint at the No. 4 stores hatches

Compare the paired marks on [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) with the D plate. On the 13,249 px sheet use [study 267's two end controls](sprint267.md), extrapolated aft of column 4204. Inspect the port outlines at rows 7710–7730 on B and 9270–9320 on C. Their edges are approximate and the lower trunk may step.

| Drawing | Forward and after columns | Projected stations in metres |
|---|---|---|
| B | 3487, 3392 | 174.100–176.458 |
| C | 3482, 3375 | 174.224–176.881 |
| D | 1438, 1370 | 173.531–176.347 |

[Read’s weather-deck study, page 8](https://rms-titanic.fr/otb/armement/otb_ecoutilles.pdf#page=8) gives a 9 ft transverse and 6½ ft longitudinal size on B. It does not establish the D Deck trunk section. [Study 11](sprint11.md) starts the current B and C boxes at 175.90 m. Try each measured span and then a 6½ ft opening centred on each. At 8.5 m off centreline on either side, all six trials would enter the aft table reservations by over 600 mm. This transverse test line is a comparison inside the likely projections, not a measured trunk centre.

Retain the four backed lights at 107.55 m. The next useful drawing is a transverse and longitudinal section showing both hatch trunks through the saloon and the E Deck stores. Reconcile their inboard faces with the bar, library returns, second-class aft tables and [lower passages](sprint36.md) before adopting the step. The B restaurant and kitchen spiral conflicts in study 275 also remain open. No partition, hatch, shell aperture or texture changed in this trial.

The export reproduced all eight contacts at the former positions and cleared 10,683 candidate intersections at the new positions. It passed the 394 chair and setting checks, six moving leaves, eleven two-way paths and 7,600 body samples. The separate registration diagnostic confirmed the 10 mm aft allowance and its sensitivity to a single pixel.
