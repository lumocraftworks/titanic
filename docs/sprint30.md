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

### Browser review

[C-7](views/review30/C7.png) · [C-32](views/review30/C32.png) · [C-33](views/review30/C33.png) · [C-38](views/review30/C38.png) · [C-39](views/review30/C39.png)

## Private promenades and B-51 to B-56

[Exhibit 14, B Deck](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) is the arrangement source. Read from the forward first-class entrance aft along either side of the boiler casing. On port the sitting room B-52 is followed by B-54, the wardrobe and bath group, then B-56. The corresponding starboard rooms are B-51, B-53 and B-55. Each bedroom is marked for two. The promenade access symbol is on the sitting room wall. The second opening previously drawn at station 77.45 does not appear on this sheet. Its removal also removes two door glasses from the component inventory.

Register the promenade ends to 64.60 and 79.84 m as in [study 12](sprint12.md). On the port crop those ends are approximately 260 pixels apart. The three internal breaks are about 65, 125 and 180 pixels from the forward end. The 15.24 m run gives about 0.0586 m per pixel. Use 68.45, 71.97 and 75.18 as adjustable stations. These are fitted coordinates with uncertain offsets, not surveyed dimensions. The 3.30 m casing half-width and 9.63 m promenade wall remain fixed in this iteration. The inner suite wall is at 4.62 m. The passage between the two bedrooms simplifies the shapes of the wardrobe returns. The bath and WC share one reservation pending better subdivision evidence.

The court sheet shows continuous entrance space aft of the Grand Staircase. Remove the former full-width stop at 59.75. Retain the 62.74 paired lobby leaves as an inferred fit to the paired symbols. The [private promenade study](https://www.rmstitanicdesign.co.uk/articles/the-private-promenade) supports the forward fireplace and private sitting-room access. The [period photograph](https://commons.wikimedia.org/wiki/File:B515355.jpg) and [study 12](sprint12.md) inform the gallery treatment. Seven inner windows per side now have apertures, two-sided trim and transparent panes. Stations 68.28 and 75.49 move to 67.99 and 75.65 to clear the new partitions. All fourteen locations and sizes are estimates.

Each suite has a mantel and grate, settee, tea table, chairs, two pairs of bedsteads and washstands, hanging rails, shelves, bath and WC. The bed family borrows the [Olympic study](sprint29.md). The period descriptions support furniture types. The exact placements, hardware, individual styles and completeness of the inventory are uncertain. The chart locker at S7 also gains a shelf case behind the existing two leaves, retaining the [study 16 footprint](sprint16.md). The shelf intervals are inferred.

| [B-51 sitting room](views/review30/B51.png) | [B-53 bedroom](views/review30/B53.png) |
| --- | --- |
| ![Forward mantel and gallery window](views/review30/B51.png) | ![Twin beds and the view into the gallery](views/review30/B53.png) |

[Port sitting room](views/review30/B52.png) · [Port after bedroom](views/review30/B56.png)

### Reproduce the walks

Search B51 or B52. Face outboard to open the promenade door with E or the action button. Return, cross the sitting room and enter the forward bedroom. Follow the dressing passage aft to the second bedroom, then return through the inboard alley to the Grand Staircase. B53 through B56 jump directly into the bedrooms. The doors illustrate geometry and inspection access. They do not establish passenger privileges. Other shipboard rooms represented only by solid volumes or atlas entries still need separate studies.

Use node viewer/review-30.mjs to reproduce the C views. Append B51 B52 B53 B56 for the B views. Run node viewer/check-30.mjs for room bounds, paired access records, door targeting, clearances and reverse walks at three speeds. Run node viewer/check-routes.mjs --survey for mesh probes and node viewer/window-audit.mjs for the glazing inventory.

### Final checks and remaining work

The rebuilt planning layer reopened with 873 volumes and 1,519 markers on 1,200 links. The two sitting rooms retain B019 and B020. Companion rooms are B050–B063. Later link numbers shifted during regeneration. Use deck, name and station to compare earlier registers. The planning checker still reports 73 hatch intersections with reserved volumes. It has not established unobstructed access to every hold.

The final browser build and geometry checks passed. The suite test covered 84 walks on both sides, including the Grand return. With each suite door moving, 24 angular steps checked clearance against 32 furniture footprints. The whole-ship survey sampled 87,385 floor and headroom points and 699,080 body points on 1,604 directed routes. The [window inventory](spaces/windows28.csv) contains 1,998 entries after removing the two speculative door glasses. All 14 inner suite windows passed four wall probes apiece. The model has 663 movable leaves. The check of the full hinge sweep is limited to the B suite fixtures.
