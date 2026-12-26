# C-81 to C-83 through the gap between the beds

[Stand in C-81 facing aft](https://rmstitanic.app/explore/?start=CLINK415). The private door between the beds opens into [C-83](https://rmstitanic.app/explore/?start=C83). Its hinge is on the inboard jamb. The next two connecting doors, [C-85 to C-87](sprint411.md) and [C-87 to C-89](sprint410.md), hinge on the opposite side.

![Starboard C Deck with the cabin passage at the top, four sidelights along the bottom and the tested walk through the partition](plan-415.svg)

## Two different hinges

On [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [NARA 5722336](https://catalog.archives.gov/id/5722336), inspect columns 5230–5650 and rows 9950–10225 of the 13,249 × 11,481 scan. Forward is right in the source and left above. The straight stroke at column 5395 meets the shared partition at the inboard end of the arc. The curved stroke lies in C-83. A separate stroke at the passage entrance to C-81 meets the aft jamb. We reversed that entrance leaf so it returns toward the desk.

| Opening | Reading on 14b | Fitted centre | Opening width |
| --- | --- | --- | --- |
| X565 · Passage to C248 | Column 5496 | Station 124.24 m, x +8.33 m | 860 mm |
| X1758 · C248 to C249 | Column 5395, rows 10078–10119 | Station 126.78 m, x +10.95 m | 760 mm |

The existing C-81 end walls map columns 5524–5395 to stations 123.56–126.78 m, about 25 mm per pixel. The passage and shell linings map rows 9991–10208 to x +8.33–13.57 m, about 24 mm per pixel. These controls put the two centres near station 124.26 m and x +10.93 m respectively. A few pixels affect either reading by several centimetres. The widths and panel details are fitted estimates. The [Cave list](https://www.encyclopedia-titanica.org/cave-list.html) associates the Harrises with C-83. The drawing and list leave the locking and use of the private door on the voyage unknown.

## Room for the swing

Both cabins are marked for two. All four 1.97 m beds retain their positions. The C-81 chair formerly occupied the gap between the beds. Moving it nearer the desk and shifting the desk 80 mm aft clears both doors. A 1.42 m settee leaves room to approach the washstand and the forward bath wall. The chair in C-83 moved 260 mm outboard to clear the return walk. These are [tested furniture layouts](spaces/returns94.csv). The exact styles, positions and orientations remain uncertain.

The recovered hull fragment called the Big Piece offers a separate check on the shell. [Sembrat, Miller and Posluszny Bello, APT Bulletin 43(4), 2012, pp. 41–50](https://evergreene.com/wp-content/uploads/2012/10/RMS-Titanic-Big-Piece-A-Case-Study-and-Critical-Evaluation_J.Sembrat_2012.pdf#page=2) associate it with C-79 and C-81. They describe four bronze ports on the larger of two fragments. Their figure 1 gives the approximate hull location and figure 4 shows a surviving port. The fragment covers only part of the shell. Its count alone cannot establish every opening across those cabins. This study retains the existing sidelights.

## Verification and next boundary

Run `node viewer/check-415.mjs`. Six walks cross the private doorway with both passage doors closed. Six more run from the passage through both cabins and back to the passage. Each set covers both directions at 1×, 3× and 6×. Across 181 sampled angles the moving leaf and hardware stay at least 83 mm clear of the furniture footprints. The test also checks both faces at seated and standing heights, the four beds and the four sidelight stations. `node viewer/check-94.mjs` checks the surrounding cabins and approaches to each fitting.

The bath pair forward of C-81 still has provisional passage doors. The two cabin-side arcs and oblique partition between C-79 and C-81 require their own registration. The passage entrance and beds in C-79 need checking together with the mark on the C-77 boundary.
