# A private door between C-87 and C-89

[Stand inside C-87](https://rmstitanic.app/explore/?start=CLINK410) and open the door directly ahead. It swings away into C-89. Step through, then turn to starboard to find the [private bath](sprint407.md) in the next partition. The corridor doors can stay shut throughout.

![C-87 and C-89 with a private door through their shared partition. The dashed walk joins both entrances inside the cabins.](plan-410.svg)

## Reading the swing

On [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [NARA 5722336](https://catalog.archives.gov/id/5722336), inspect columns 4580–5045 and rows 9970–10213 of the 13,249 × 11,481 scan. Forward is right. Follow the transverse partition at column 4881 down from the two aisle doors. A separate arc lies on the C-89 side. Its straight leaf meets the partition at the outboard end. The [comparative C plan](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) agrees in general arrangement. The drawings may share a source.

The [404 registration](sprint404.md) places this partition at station 139.54 m. The passage lining at row 9986 and outer wall at row 10199 span 5.24 m in the model. This gives about 24.6 mm per pixel. Reading the middle of the mark near row 10062 gives 10.20 m to starboard. The fitted centre is 10.21 m. A few pixels of uncertainty correspond to several centimetres. The 760 mm opening, 728 mm leaf and panel profiles are estimates. The model uses the adjoining cabin door construction on both faces.

[Steward Andrew Cunningham](https://www.titanicinquiry.org/USInq2/AmInq09Cunningham01.php) identifies both cabin numbers in his section. That does not establish whether the door was unlocked on the voyage. The viewer allows inspection with manual operation from either room. The next mark forward, toward C-85, requires a separate furniture and swing study.

## Verification

Run `node viewer/check-410.mjs` after export. X1747 joins C253 and C254. Six walks cover both directions at 1×, 3× and 6× with both alley entrances shut. The test checks both eye heights and both faces with the panel open and closed. The nearest exported leaf vertex stays at least 73 mm from the adjoining furniture footprints across 181 sampled angles. The whole-ship survey includes this walk.
