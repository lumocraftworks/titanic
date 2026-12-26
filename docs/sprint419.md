# Which small sidelight served the bath?

[Enter C-79](https://rmstitanic.app/explore/?start=C79) and go aft through the bedroom door into the bath. Facing the starboard shell, the bath has the small sidelight to your left, at station 121.30 m. The one to your right, at 123.10 m, belongs to the WC. Those assignments were reversed when two public doors stood in for four private spaces. [C-81](https://rmstitanic.app/explore/?start=C81) now has its own bath and WC inboard, with no opening through the shell.

![Plan of the connecting door, private baths and six sidelights with the bow to the left](plan-419.svg)

## Reading the two arcs

On [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [NARA 5722336](https://catalog.archives.gov/id/5722336), inspect columns 5485–5835 and rows 9960–10225 of the 13,249 × 11,481 scan. Forward is right in the source. The passage lining continues across both bath labels. Each arc cuts through a transverse bedroom wall. The WC labels occupy opposite corners. Their doors are indistinct, so the model gives each an adjustable swing into the adjoining bath.

Register columns 5637–5524 to stations 120.79–123.56 m and rows 9992–10209 to x +8.33–13.57 m. This gives about 24.5 and 24.1 mm per pixel. At columns 5601 and 5557 the two ends of the diagonal read close to x +10.33 and +11.88 m. The model uses +10.22 and +11.85 m at stations 121.67 and 122.75 m, reusing the [C-89/91 cross section](sprint407.md). These are fitted dimensions.

| Opening | Route | Station, m | x, m | Width, m |
| --- | --- | ---: | ---: | ---: |
| X561 | Passage → C-77 | 116.89 | 8.33 | .86 |
| X1761 | C-77 → C-79 | 117.55 | 10.95 | .76 |
| X562 | Passage → C-79 | 120.16 | 8.33 | .86 |
| X564 | C-79 → outer bath C247 | 120.79 | 11.80 | .86 |
| X563 | Bath C247 → WC C246 | 122.75 | 12.42 | .66 |
| X1759 | C-81 → inner bath C377 | 123.56 | 10.25 | .86 |
| X1760 | Bath C377 → WC C378 | 121.67 | 9.65 | .66 |

Follow the drawing forward to column 6040. The passage doors near columns 5800 and 5664 are aft in C-77 and C-79. We moved both aft. [The connecting door](https://rmstitanic.app/explore/?start=CLINK419) near column 5771 swings into C-79 on its inboard hinge, like the [C-81/83 link](sprint415.md). The four 1.97 m beds in C-77 and C-79 remain full length. Their orientations, both tub positions, the furniture layout and the rough opening widths are estimates. The next mark forward, at the C-75 boundary, remains under review.

## What the recovered steel establishes

[Sembrat, Miller and Posluszny Bello, APT Bulletin 43(4), 2012, pp. 41–50](https://evergreene.com/wp-content/uploads/2012/10/RMS-Titanic-Big-Piece-A-Case-Study-and-Critical-Evaluation_J.Sembrat_2012.pdf#page=2) associate the Big Piece with C-79 and C-81. Figure 1 locates it approximately, figure 4 shows a surviving port and figure 6 shows the interior after treatment. The conservators report four bronze ports on the larger fragment. [RMS Titanic Inc.](https://rmstitanicinc.com/blog/little-big-piece-conservation/) describes the division of the recovered plating.

The four middle openings in the model span 3.65 m from centre to centre, with two small lights between two large ones. That is a candidate match. We need a measured registration against the surviving frames to identify the precise limits of the fragment. We retained all six lights across both complete bedrooms and the sanitary spaces.

[Researchers discussing the two small ports](https://www.encyclopedia-titanica.org/community/threads/cabin-bathrooms.17241/) offer [different readings of their relative sizes](https://www.encyclopedia-titanica.org/community/threads/cabin-bathrooms.17241/page-2). A hole in the steel and the glass visible inside its frame have different diameters. For both small lights the model keeps the provisional 250 mm register diameter and 195 mm glass. Neither is a dimension measured on the artifact.

## Inspection

Run `node viewer/check-419.mjs`. Six walks connect C-77 to C-79 with the passage doors shut. Another 24 reach all four sanitary spaces at 1×, 3× and 6× in both directions. Across 181 sampled angles the private door and hardware clear the furniture footprints by at least 143 mm. The four open sanitary doors clear the centre of each approach by at least 226 mm. The test also checks operation from both sides, six sidelight assignments, 54 rays across the diagonal and six at the former passage entrances. [The fixture register](spaces/returns94.csv) records the new bedroom approaches.
