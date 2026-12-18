# Study 293 · Beds and possible washstands in the forward A Deck house

Start the next furnishing trial in **A-5, A-8, A-23 and A-27**. In these four rooms the bed and washstand candidates clear the door, the approach, the wall and the sill zone even when each reading moves by five pixels in either direction. The [register](spaces/furniture293.csv) records all 34 rooms and all rejected trials as well. It places nothing in the model.

## What the plan shows

Use the [White Star Line first-class plan, c.1912](https://shiphistory.org/first-class-deck-plan-steamship-titanic/), Steamship Historical Society, Vincent M. Love Collection L2021.003.002. The second photograph shows the A Deck group at the top right. The first photograph shows the entire sheet and resolves several numerals and ovals more clearly. These photographs reproduce one plan. Compare the [court plate, exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), [NARA 5722336](https://catalog.archives.gov/id/5722336), for the openings and berth counts in [the room trace](spaces/rooms286.csv).

* The 30 single rooms have a long numbered rectangle against the inboard wall. In the paired rows this is the lower edge of each port cell and the upper edge of each starboard cell. The rectangle runs fore and aft. The end nearest the door alternates between branches. The numeral itself gives no pillow direction.
* A-3 and A-4 have a single outer mark and a 2+3 group inboard. A-34 and A-35 appear to have 1+2 inboard and 3 outboard. The outer numeral in A-34 is faint. This gives 38 projected bed footprints and four extra places at the paired marks. The exact berth stacked above the other, hinge side and head ends need evidence.
* Treat the oval within a wall fitting next to two small marks as a **washstand candidate**. The repeated arrangement and the period description support this reading. Some oval groups look doubled in the triples. Neither the bowl count nor the tap arrangement is secure. A-1, A-2, A-30 and A-31 have particularly unclear marks beside other symbols or red lettering. Keep separate the long dotted blocks, plain cabinets, loose ovals and short wall rectangles until sofa, wardrobe, table and chair identities can be checked.

[The Shipbuilder, June 1911, Table VI and figures 107–109](https://www.encyclopedia-titanica.org/passenger-accommodation.html) documents a bedstead and wash basin in single rooms and describes a hinged Pullman above two beds in the typical triple arrangement. Figure 107 supplies an A Deck comparison. Figure 109 is a C Deck example. [Project 401](https://titanichg.com/project-401) remains a modern comparison for proportions and clearances. Neither comparison determines the orientation of an individual bed on Titanic.

## Reproduce the readings

Use the same 5578 × 3463 photograph and 1900 × 915 crop at (1970,670) as [study 289](sprint289.md). On the first, 5085 × 3934 photograph use the 995 × 460 area at (2950,612) for cross-checks. The CSV uses coordinates from the second photograph relative to the crop, measured from the upper left. Bow is right, port above. The columns fore_col and aft_col are in descending order. Use the model bounds [a,b,l,r] for each numbered room. Transfer each mark within its own cell to avoid propagating a local wall discrepancy down the passage.

    x = l + (mark_row − top_row) × (r − l) / (bottom_row − top_row)
    station = a + (fore_col − mark_col) × (b − a) / (fore_col − aft_col)

Negative x is port and station increases aft. All model positions and trial dimensions are in metres. Three decimal places make the collision trial repeatable. Image blur, folds and the [alternate frame fits](sprint286.md) limit historical precision.

For a separate check of the bed centres, average the rounded RGB means over 15 pixels vertically at the marked row ±7. Search 27 through 45 columns to either side for the darkest average, choosing the nearest in a tie. The result includes wall lines where the stroke merges with a partition. The centre of this pair differs from the hand reading by more than five pixels in A-14, A-15, A-17 and A-35. Reinspect those marks. The stroke spacing is unsuitable for setting bed lengths.

## Test the footprint before choosing details

The [check](../viewer/check-293.mjs) uses the [1.97 m bed trial](sprint31.md) with a width of 0.81 m as in the forward B cabins. Use 0.74 m across by 0.52 m deep for a single washstand, widening to 1.10 m to test a possible paired unit. These are adjustable test envelopes. Keep 20 mm clear of the estimated lining, normally 42 mm inside the model partition axis. Report displacement over 200 mm and preserve a failed full-size test if the room is too short.

Test the A Deck collision walls, neighbouring footprints, the final 420 mm approach and the actual hinge and swing direction. Sample the door centreline in 80 intervals at each degree to 90°, allowing 100 mm for handles and sampling error. Flag proximity to the cabin lights separately for a vertical check. Test every combination of −5, 0 and +5 pixels in column and row for each mark against every independently perturbed neighbour. The clear trial count excludes the sill warning. A zero means the sampled configuration needs adjustment.

| Disposition | Rooms | Next check |
|---|---|---|
| Plan candidate | A-5, 8, 23, 27 | Trial a full-size bed and washstand. Check the sofa, wardrobe and dressing table before accepting a room. |
| Check elevation | A-7, 25, 29, 33 | Compare the proposed cabinet and mirror heights with the window opening. |
| Sensitive | A-6, 14–17, 22, 24, 26, 28, 32 | Recheck the marks, door-side space and available aisle before committing to a position. |
| Resolve footprint | A-1–4, 9–12, 18–21, 30–31, 34–35 | Twelve bed footprints and two washstand candidates intercept both the sweep allowance and approach. The centre pair needs a separate boundary review. |

**A-1 and A-2 need 254 mm more length** under these assumptions. Their current 22.10–23.94 m limits leave 1.716 m after the front wall and two clearances. The local 14b transfer puts the rear partition at 24.317 m, leaving 123 mm spare. Using the ends of the Love rows gives 24.605 m to port and 24.715 m to starboard. The B and C transfers in the [earlier trace](spaces/rooms286.csv) instead suggest about 23.90–23.99 m. The port washstand candidate overlaps the bed in all three tested local arrangements. Check the forward bath and pantry together with both cabins before moving a wall. Keep the full-length bed for this investigation.

Run `node viewer/check-293.mjs` against the exported routes. Use `--write293` to regenerate the register after reviewing the source readings. The trials cover horizontal fit only. They leave upper berths, door trim, fittings, mounting heights and walking around a furnished room for physical tests.
