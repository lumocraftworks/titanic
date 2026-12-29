# No. 2 hatch in the covered promenade

[Look across D Deck from port](https://rmstitanic.app/explore/?start=HATCH366). The opposite side is visible over two rows of closed boards. [Look down through a C Deck grating](https://rmstitanic.app/explore/?start=GRATE546) to see the same boards from above. The [motor-car space](sprint601.md) below remains an isolated inspection.

![D Deck plan of the raised No. 2 cover, with the steps on the court section and the separate C grating](plan-607.svg)

## Was the hatch enclosed?

The [inquiry report on accommodation](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places two hatchways in the forward well and a third-class promenade below. On D the [joint 1911 Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) shows four rounded corners at No. 2 and clear space on each side. The [D comparison sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) agrees. On the E strip of the joint plate some corners meet square partitions.

[Jay Roches’s summary of Beveridge and colleagues, volume 1 pp. 193–194](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/) associates rounded corners on their drawings with a free-standing rim, and describes portable beams with removable covers in passenger spaces. The rule is an analogy across drawing sets. The [court section](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) shows a low rise at D, without a clear wall continuing up to C. Together these favour an exposed, low coaming. A shipyard detail or photograph could change this interpretation. Screens, chains, canvas and the position of the covers on a given day remain uncertain.

## Measuring the fit

Use the [weather dimensions from study 546](sprint546.md) as a working projection. [Bob Read’s figure 9](https://rms-titanic.fr/otb/armement/otb_ecoutilles.pdf#page=6) concerns C, so it does not determine the D corner radius or fittings.

* Crop Plate IV at (8530, 3000), 1120 × 930 from the 11120 × 5600 image. Bow right, port up. Columns 456–653 and rows 364–602 bound No. 2. Scaling the breadth to 6.096 m gives a length of 5.05 m. Render the comparison sheet 13000 px wide and crop 1200 × 1010 from (10300, 340). Columns 514–752 and rows 452–742 give 5.00 m. Keep the 5.0292 m model length and centre at station 2.69 m. [Study 601](sprint601.md) explains the unresolved 1.43 m offset from bulkhead C below.
* At each square construction corner count pixels inward along both axes to the middle of the diagonal stroke. Divide this setback by 1 − 1/√2 for the circular radius in pixels. The plate gives 8, 7, 7 and 6 px, about 0.52–0.70 m in radius. The comparison gives 8, 5½, 9½ and 5½ px, about 0.39–0.68 m. Two pixels change the plate estimate by 0.17 m. Fit **0.559 m** on D, independently of C’s smaller radius.
* On exhibit 14b crop 1120 × 910 at (10020, 3000) from 13249 × 11481. The [51 ft B–C interval](https://titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) between columns 938 and 309 gives 24.71 mm/px. Rows 212 and 225 at columns 500 and 530 imply a rise of 0.32 m. Allow roughly ±0.10 m for four pixels, including line weight and sheer. Fit **0.305 m** above local D.

The [adjustable cover](../exterior/hatch607.py) replaces the full-height walls and the uncut slab. The weather opening keeps its own short frame under C. The shell carries the D rim, boards and four deck corners. The three transverse bearers, 55 mm boards, 22 mm plate, two banks of twelve planks and 48 lifting points are estimates. The rings load only on approach.

## Can a visitor descend here?

[Hendrickson, questions 4912–4920](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php), initially discusses No. 2, but questioning places the incident by crew quarters at No. 1. It cannot locate a ladder in this cargo hold. [Wilding’s protected firemen’s passage](https://titanicinquiry.org/lol/depositions/wilding04.php) below has its own boundary. The passenger stairs beside the opening lead between promenade and accommodation decks. No permanent route to Orlop003 or Hold003 is established. Keep X332 proposed and the cover excluded from walking.

Run `node viewer/check-607.mjs` to test both eye heights, 152 clear sight lines across D, 32 corner chords, 1065 closed positions, three bearers, lifting rings and 12 side walks at 1×, 3× and 6×. Repeat [the grating check](../viewer/check-546.mjs) both with and without `--shell-only` for 564 clear axes to the D cover and twelve stopped by C. Checks 366, 541 and 601 guard the promenade, lower landing trials and separate inspection.
