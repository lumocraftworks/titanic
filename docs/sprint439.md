# Looking over ten E Deck sills

> **Update.** [Study 444](sprint444.md) supersedes the seated positions in the four narrow returns. E-20’s former seat now lies inside a washstand. Its new seated view is blocked. The ledger follows the current model.

In the original study, the seated view at the end of [E-20](https://rmstitanic.app/explore/?start=ELIGHT439) could appear completely dark. Only a narrow ray near the top cleared the deep sill, too small to resolve at some screen sizes. At [E-10](https://rmstitanic.app/explore/?start=LINING150) the sill hides the view from the tested seat altogether. All ten lights have clear standing paths.

![Ten stations showing which rooms reach the shell and where the seated eye meets the sill](plan-439.svg)

## Two changes behind fixed glass

The [White Star passenger plan](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) shows short passages ending at the ship’s side. The [registered marks](spaces/registration424.csv) put their centres at 36.330 and 44.509 m. The corresponding lights on the [profile](https://titanic-cad-plans.website/titanic-plans/) fall at 36.35 and 44.55 m. Those differences of 20 and 41 mm are small compared with the 370 mm residual at E-10. Treat the room assignments as a reconstruction. The offsets describe the model and do not measure the original ship.

At 36.35 m the old partition came within 73 mm of the centre. The [new passage](sprint436.md) puts both walls 363 mm away. We removed the 66 mm offset at the inner mouth and restored the adjacent pattern’s 146 mm clear radius. At 48.25 m the new return of E-20 ends 870 mm farther inboard than the old bay. The sleeve now reaches that wall. The paired light at 49.15 m still serves the next bay. Neither change moved a hole in the hull.

## What a visitor can see

The [current ledger](spaces/sightlines439.csv) records each aim above centre in millimetres. The following positions refer to the earlier test. The 1.65 m eye clears all ten sleeves. At 1.15 m both passage ends and the four narrow cabin returns have a clear ray. For [E-18](https://rmstitanic.app/explore/?start=ELINING433) back up about 0.9 m before sitting. E-20 is particularly sensitive. From 8.55 m off centre, aim 132 mm above the centre of the pane. A few millimetres higher and the iron rim can hide it.

In E-10, E-17, E-19 and E-21 the low ray strikes the lining. We also tried offsets up to 180 mm to either side of the sampled eye in 10 mm steps along the line to the glass, skipping occupied points. None of the upper targets from 80 to 145 mm in 1 mm steps cleared the opening. That result covers only those points and angles. It gives no reason to lower the sills or enlarge the glass.

Run `node viewer/check-433.mjs` after export. It checks 240 lip points, 480 reciprocal paths and both eye heights against streamed furniture and the shell. The [old survey](sprint433.md) keeps its original room numbers. Its 217 other candidates still need individual checks.
