# Study 233 · Matching window faces and opening the smoking-room bays

## Starboard gallery and adjoining public rooms

The visitor's 17 December gallery view showed a square inner head, a central bar and two additional uprights crossed by an arched outer sash divided into thirds. The [old interior](https://github.com/lumocraftworks/titanic/blob/e7a22e8/exterior/salon.py#L17-L24) applied the same template to straight and projecting windows. [Study 219](sprint219.md) checked sightlines through the panes. These tests could pass even with different frame profiles.

Use the same [frame generator](../exterior/joinery.py) on both faces, with opposing normals and a common sill elevation at the outer wall. Keep the interior wood finish and the painted exterior. The inner glazing is a rendering of the same opening from the room. This does not establish a second operable window.

* Fourteen arches use the fitted 800 × 1,560 mm profile with a 765 mm sill. Ten are on the starboard gallery and two on each side of the lounge. This replaces 1,420 mm rectangular inner panes. Compare the shoulders, three vertical lights below the fan and radial bars.
* Two reading-room and six port passage sashes use their existing rectangular exterior profiles and divisions instead of the same generic inner treatment. The service opening remains clear.
* [The Shipbuilder, figure 80](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/77-PlanOfFirstClassLounge-ReadingAndWritingRoom-ADeck.jpg) locates the rooms and projections. It cannot verify vertical bar spacing or exact head shapes. The existing outboard profiles remain provisional. The four service-backed openings in study 219 are outside this matched set.

## Smoking room and café entrances

[Study 21](sprint21.md) records the comparison with [Read's elevation, sheet 6](https://titanic-cad-plans.website/titanic-plans/) and the port-only revolving door. Preserve two groups of four smoking-room lights per side. The former opaque panel covered both sets of glass. Open the model 1,326 mm across at each sash, from 870 to 2,265 mm above the local deck. Follow the two bevels of each bay and retain the sill wall, header, intervening piers and existing collision boundary. The widths and heights follow the reconstruction.

In the [aft A Deck photograph of Titanic](https://commons.wikimedia.org/wiki/File:Aft_A_deck_Titanic.jpg), the high rectangular pair is beside the open café entrance, over the adjacent partition. The entrance itself has rounded upper corners with a narrow solid band above. Remove the two unsupported rectangular overlays above each entrance. Keep the adjacent vent assembly separate. Mirroring this treatment across the deck remains an inference. Independently, a beam width of 127 mm had overwritten the 2.24 m fitted door span when generating posts and arch trim. Keep beam and doorway dimensions independent.

## Inspection

Start at A14 to inspect the projecting bays. Repeat from within each room at both eye heights. From A1 follow the starboard gallery and look outboard at station 60.70 m. A separate promenade screen is visible across the walk. Its grid does not belong to the gallery sash.

Run `node viewer/check-233.mjs` against a fresh export. Compare inner and outer glass and bar masks at 63 points per paired opening. Probe smoking-room glass straight and obliquely from both sides, test the piers and café side lights at 1.29 and 1.61 m, then verify solid heads above the two entrances. Retain checks 16, 20, 21 and 219. These checks sample the rebuilt model and do not establish historical dimensions.

## Shipwide register

In **Viewpoints → Shipwide review → Windows**, choose a check or search by Light number. Compare [inside the gallery](https://rmstitanic.app/explore/?start=ARCH233) with [outside](https://rmstitanic.app/explore/?start=OUT233) and [inside the smoking room](https://rmstitanic.app/explore/?start=SMOKE233) with [the promenade](https://rmstitanic.app/explore/?start=BAY233). The outer promenade screen has its own openings.

The [2,046 component records](spaces/windows28.csv) include omissions and inner faces. The [1,902 review groups](spaces/windows233.csv) collect known pairs using side, location, elevation and component family. Follow the listed member numbers within this revision. Row numbers may change after rebuilding the register. The 144 linked treatments remain searchable. Each outcome filter counts the primary member only. The groups are not a historical window count.

| What was checked | Groups |
| --- | ---: |
| Aligned frame and glass profiles | 22 |
| Sightlines through glazing | 126 |
| Through openings in C and B | 245 |
| Surface portlights awaiting a hull cut decision | 1,040 |
| B partition conflicts | 10 |
| Port service backing on A | 4 |
| Partial probes only | 151 |
| Component review still needed | 202 |
| Inner screens covering two lights each | 56 |
| Open frames | 36 |
| Counter recesses | 8 |
| Suppressed marks | 2 |

A sampled ray at the shell does not establish a view from a room. For the 1,040 surface lights, associate each with its actual compartment and check the depth and contents of the lining before piercing plating. For B, the [station review](spaces/bays194.csv) still places partitions inside the openings at 49.10, 99.30, 103.00, 106.60 and 118.50 m on both sides. The negative margins range from 75 to 270 mm. Keep these blocked pending a local wall and stool refit against [Exhibit 14b](https://catalog.archives.gov/id/5722336). Do not move the exterior marks to clear the partitions without evidence.

Run `node viewer/window-audit.mjs`, then `node viewer/register233.mjs`. After a reviewed export change use `--write` in that order. The outcome categories describe model tests, not historical sign-off.
