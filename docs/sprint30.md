# Study 30 · Cabin arrangements and the rooms behind the doors

## Five triples

The [Titanic court plan, exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) marks three places in C-7, C-32, C-33, C-38 and C-39. Use the C strip in [study 28](sprint28.md), bow right, and register the port C-38 bath and the starboard offices against the Grand Staircase. The sheet gives arrangement evidence. Its revision and the furniture actually carried in April 1912 are uncertain. [The Shipbuilder, June 1911, first-class staterooms, figs. 109–111](https://www.encyclopedia-titanica.org/passenger-accommodation.html) supports two beds and a hinged upper by comparison with C-9, C-117 and C-15. This resolves the model capacity. It does not establish the exact sailing-day furniture.

| Search | Change in metres | Limits |
| --- | --- | --- |
| C7 | Hang the upper over the inboard bed at x 10.0075. Keep the low light at station 15.85 clear. | Inferred hand. |
| C32 and C33 | Move the shared branch centre from 45.49 to 44.60. Increase the room length from 1.34 to 2.23. Keep the 46.40 lights and centre the door at absolute x 11.31. | Two 1.97 × 0.75 beds and a washstand. The adjusted C-30 and C-31 fit uses the same pair. The L marks at the outboard ends of branches suggest lockers. Trial shelves below the 44.55 lights preserve the sightline. |
| C38 | Shift the bath wall from absolute x 11.33 to 10.98, widening the room to 2.26. Two 1.97 × 0.64 beds flank the door at absolute x 12.11. | The outward swing is a clearance choice. The bath partition and missing communicating doors require further study. |
| C39 | Equalise the C-35 and C-39 widths at 1.93 by moving their shared boundary from 11.51 to 11.31. Align both openings at 50.935. | Low confidence. The two 1.76 × 0.78 lower beds per room are short. The rectangular partitions and access through C-35 simplify the plan's offset passage and bath. A higher resolution yard plan could disprove this fit. Washstands here remain unplaced. |

Adjust the stations in exterior/accommodation.py and furniture in exterior/fit28.py. The folded upper now has a pivot rail, framed underside and two catches. Hardware is inferred. The [inventory](spaces/cabins28.csv) keeps the 60 triple readings separate from the 28 optional upper positions. The [137-room count discrepancy](sprint28.md) remains.

After rebuilding Outfit and Spaces, run python3 plan/check.py, python3 plan/audit.py, python3 plan/cabins.py and npm run build. The C checkpoint passed node viewer/check-28.mjs, node viewer/check-29.mjs, node viewer/reach-28.mjs --doors and node viewer/check-routes.mjs --survey. All 261 thresholds passed in both directions at 1×, 3× and 6×. The 828 footprint checks, 850 transparent sightlines and 680 edge probes passed. The open-door grid reached all starts. The whole-ship survey passed 1,576 directed routes. These checks cover the upper stowed.
