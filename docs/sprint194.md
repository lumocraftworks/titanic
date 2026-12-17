# Study 194 · B Deck side lights between the staircases

Look across B-58 at x −11.30, station 81.10, then face aft towards the second light at 83.00. The room carries on past the entrance recess along the outer wall. B-57 is the corresponding cabin on starboard.

## Reading the paired rooms

The [National Archives deck views](https://catalog.archives.gov/id/5722336) and [B Deck strip of exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) show the pairs of outside bedrooms and their shared approaches. Port is above the centreline and the bow points right. Retain [study 42](sprint42.md)'s six fitted banks between the private promenades at 79.84 m and after hall at 129.00 m, then [study 43](sprint43.md)'s three fitted bays to 136.20 m. [Bob Read’s profile sheets](https://titanic-cad-plans.website/titanic-plans/) and the [port elevation](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) are modern comparisons. Use the [existing port and starboard marks](../exterior/openings.json) from [study 08](skin.md). No station or partition moved.

The first comparison against rectangular room bounds gave misleading results. The model stops each entrance 560 mm short of the bank midpoint to leave a shared vestibule. Beyond x ±8.85 m the actual rooms continue to a 100 mm partition at the midpoint. For example, B-58’s rectangular entry stops at 83.135 m, while the near face of its outboard divider lies at 83.645. The second light ends at 83.250 and clears the divider by 395 mm. Conversely, the apparent unassigned light at 99.30 crosses an actual partition.

## The 57 backed windows after study 190

The [station audit](spaces/bays194.csv) includes the two earlier 49.10 conflicts and the 55 marks between the promenades and service bulkhead. For each mark, compare the 500 mm opening span to the nearest partition face. A negative margin gives the distance the opening would need to shift to clear that face. The model reserves a further 60 mm for the projecting end of the inner stool. Leave the room assignment blank for a disputed light.

| Station m | Side | Nearest partition centre m | Margin mm | Disposition |
| --- | --- | --- | --- | --- |
| 49.10 | Both | 49.170 | −222 | [Earlier return](sprint190.md), 84 mm partition |
| 99.30 | Both | 99.115 | −115 | Vestibule divider |
| 103.00 | Both | 102.970 | −270 | Boundary between banks |
| 106.60 | Both | 106.825 | −75 | Vestibule divider |
| 118.50 | Both | 118.390 | −190 | Start of stretched last bank |
| 124.00 | Both | 123.695 | 5 | Too little room for jamb and stool |
| 135.90 | Port | 136.200 | 0 | Aft edge touches restaurant service bulkhead |

These 13 retain the original opaque backing. Seek a frame-indexed B Deck plan and separate side elevations to reconcile each conflict before altering the rooms. Do not infer a starboard mate at 135.90 from the port symbol. The starboard service closure at 134.80 is separate.

The other **44 windows** receive one fixed pane, heads, jamb returns and sills across the 100 mm lining. Low collision remains continuous. A 960 mm sill and 895 mm rise follow [study 190](sprint190.md). The tightest new fit at 110.30 m has 80 mm before the stool, leaving 20 mm afterwards. These figures are fitted dimensions. The room assignments, glazing details and furniture positions await independent confirmation. The evidence for bed direction and washstands is unchanged.

## Door heads

The preceding export left 21 mm between the 2.099 m fixed head and the 2.120 m opening above the standard 824 mm door panels. At 2.105 m, 1,020 samples across 102 openings missed the wall. The 860 mm rough openings now start their upper infill at 2.080 m, within the fixed frame. The leaves, sills, wider passage openings and existing routes stay in place. This repair concerns the wall generator shared by the cabins, wardrobes and service rooms. The two smoking-room leaves use another surrounding wall.

## Reproduction

After export, refresh the window audit and run `node viewer/check-194.mjs`. It compares the station audit against actual collision strips, checks both faces of 32 dividers and verifies 13 retained exceptions. The 44 new lights have 2,200 aperture rays, 88 seated and standing sightlines from clear positions, 352 reveal probes, 88 stool-end probes and 1,936 adjacent lining probes. The test also checks the thresholds, panels, jambs and headers with 7,140 probes. Rerun checks 42 and 43 for the existing routes and clearances, then 186 and 190 for the forward installation.

![B-58 side light](views/review197/197-BAY194.jpg)
