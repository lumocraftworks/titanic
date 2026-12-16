# Sprint 41 · B Deck to the forward Grand Staircase

At **BENTRY**, face aft and open the entrance with **E** or **Open**. Continue straight along the port side of the casing. The second door, at **BGRAND**, leads into the lift hall. Continue past the lifts and turn inboard at the broad stair to climb to A. To descend to C, turn inboard earlier at the side flight beside the lift bank. Try **BHALL** for the reverse walk on starboard. Both doors on the opposite side can remain closed.

## Reading the plan

The B Deck strip of [Titanic court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) has the bow to the right and port above the centreline. From the B-16 and B-17 return beside the UP stairs, follow the numbered banks aft to the wardrobe rooms, baths and the three lifts. The drawing shows the longitudinal passages along the boiler casing, the baize doors and the entrances to the cabin branches. These relationships and the cabin numbers are documented. The plan does not specify exact modern metric stations.

| Feature | Registration and interpretation |
| --- | --- |
| Scale | On the 13,249 pixel scan, the forward face near column 9,770 and the return near 9,480 give roughly 38 pixels per metre using the existing 18.12 and 25.9 m stations. The centreline to outer wall is about 540 pixels, or 40 pixels per metre. These are local checks. The traced coordinates are fitted to the existing stair and entrance anchors. |
| Longitudinal runs | The broad plan previously put the centres at ±5.80 m and the model stopped at station 29.76. Both 1.30 m passages now follow x ±3.71 m from the forward doors to the paired entrances at s 48.00. The new runs meet the existing lift fronts at s 49.14. |
| Cabin banks | Cross passages at 33.81, 41.90 and 49.70 m serve B-18 through B-49. B-50 lies inboard on port opposite the sanitary accommodation. The stair hall widens aft of the last cabins at 53.46 m. The service core from 29.76 to 43 m remains closed. |
| Service rooms | Two new bath spaces, two wardrobe rooms, a pantry and two lavatories are accessible. Sanitary compartments and wardrobe fittings are simplified. The taps, shelving, partitions, rail, ventilator slats, door widths and swings are inferred. The boiler uptake, fan equipment and small service subdivisions remain grouped. |

The [B Deck berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) describes optional sofa places in B-18–21, B-24–27, B-30–33 and B-36–39. These cabins have one fixed bed and a sofa. In the 16 cabins marked for three passengers the model uses two lowers and a folding upper. The [period accommodation illustrations](https://www.encyclopedia-titanica.org/passenger-accommodation.html) inform the fittings. Individual positions are provisional. Moving the upper to the inboard wall cleared a window conflict in B-22. The existing opaque window studies remain.

## Verification

- Run `node viewer/check-40.mjs` for all 62 forward doors, 58 destinations and 396 runs with doors open. Run `node viewer/check-41.mjs` for the number sequence, swing clearances, atlas connectivity and 24 continuous trips between B and A or C at 1×, 3× and 6×. These trips open only the entrance and baize door on the selected side.
- Run `node viewer/check-forward40.mjs` for the promenade and 16 folded upper berth placements. The full `node viewer/check-routes.mjs --survey` found a ceiling across the half landing during development. The revised ceiling stops at the hall and continues only over the side rooms. The survey covers registered paths, not every possible position.
- The register retains X1222 and X1223 for the baize doors. X1040 now locates the port lavatory entrance. X790, X791, X1041 and X1042 follow open cross passages. The planning volumes are approximate. Use the fitted outlines for individual cabins, especially beside the lifts.
