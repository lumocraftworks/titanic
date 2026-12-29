# 630 · The single port stair between the forward well and B Deck

From the [hospital recess](https://rmstitanic.app/explore/?start=RECESS616) you can walk aft along either side of No. 2. Cross to port before the bunker hatch. The climb to the B Deck assembly area begins beside the port electric winch. **The centre of the stair moves 392 mm inboard**, from 4.05 m to 3.6576 m off the centreline. This also places it between the windows of C-2 and C-4. In the view from the well, part of the outer edge of the stair still projects across C-4.

![Plan of the port stair, movement of its centreline and comparison of four readings](plan-630.svg)

## Which stairs did the ship have here?

The [1912 inquiry report, B Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) connects the forward assembly area to the C Deck third-class promenade by one ladderway. It describes two at the after end. Follow the **DOWN** and **UP** marks on the port side of the [court deck plans, exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg). The two marks refer to the same flight. The paired stairs to the forecastle are at the opposite end of the well.

[Study 02](routes.md) took the offset as about 160 pixels. For this reading, measure the midpoint between the sides of the stair from the adjacent centreline. Use the original image dimensions and count rows downward from the top of each crop. Port is at the top of the printed plans.

| Drawing | Crop origin, size in pixels | Centreline row | Stair rows | Distance to port |
|---|---|---:|---:|---:|
| Court C, 13,249 × 11,481 | (9800,9370), 460 × 390 | 319 | 153–195 | 3.57 m |
| Court B, same exhibit | (9760,7840), 440 × 340 | 269 | 97–139 | 3.72 m |
| [The Shipbuilder, June 1911, Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up), 11,120 × 5,600 | (8510,1960), 440 × 420 | 327 | 170–210 | 3.53 m |

Use 850 ft over 10,530 pixels on the [court ruler](sprint611.md) and the approximate [38.85 pixels per metre](sprint613.md) on the joint Olympic and Titanic plate. Carrying a longitudinal scale across the ship introduces uncertainty. Four pixels are about 10 cm. The two court views share one source, and the 1911 plate cannot establish the final Titanic fit on its own.

## Why 12 feet?

On [Bob Read’s reconstruction, sheet 7](https://titanic-cad-plans.website/wp-content/uploads/2026/06/Titanic7-website.pdf), at 288 dpi, two pixels represent an inch. In the elevation looking aft, take 780 × 640 at (19300,3430). The centreline is at column 203 and the posts at about 458 and 524. The offset is 288 pixels. In plan, take 380 × 450 at (18750,5600). The centreline is at row 371 and the stair edges near rows 54 and 113. The offset is 287½ pixels.

The 12 ft fit is within 13 cm of each period reading. The previous offset missed them by 33–52 cm. The exact decimal value here converts the modern drawing to metres. It is an estimate of the ship.

## What stays provisional

* **Pitch and width.** The court and 1911 stair symbols are about 1.03 m wide. Approximate runs are 1.43 m on court C, 1.60 m on B and 1.57 m on Plate IV. The common model keeps 1.02 m between post axes, 1.63 m of run and fourteen treads over 2.7432 m of rise. The B opening is 1.26 m across. The modern plan has a narrower stair with about 2.26 m of run. Distinct outlines, ink thickness and the symbolic tread lines limit the comparison.
* **Iron ladder.** On the same modern sheet at 432 dpi, take 315 × 625 at (29600,3880). In the elevation with the flight removed, nine rungs appear below the opening. In the existing fit the wall face is at 15.19 m and the front edge of the top tread is at 15.124 m. Even a trial 20 mm rung leaves only 46 mm in this gap. The next study needs a section showing the stiles, upper tread and landing together. No second route or fixed ironwork is assumed.
* **Station.** The foot and head remain at 13.61 and 15.24 m. Moving the house longitudinally also affects [the forward cabin lights](sprint627.md), the port winch and [both hatch registrations](sprint611.md). This transverse correction leaves the longitudinal decision open.

## Walk and inspection

The stair, fascia gap, posts, guided route and [forward well viewpoint](https://rmstitanic.app/explore/?start=4) use one axis. Both landing markers keep **X033**, linking C011 to B002. The walk now stops short of the B fascia, the post feet and the C wall at the back of the well. The flight is traversable at both ends. There is no change to a lower-deck access classification.

After export and registration run `node viewer/check-630.mjs` with and without `--shell-only`. Each run checks the treads, adjacent barriers and two approaches, including a 420 mm body above the footfalls. It makes 54 direct trips at 20, 30 and 60 Hz and 12 guided trips at 1×, 3× and 6×. The graph check requires each side of the [hospital recess](sprint616.md) to reach the B landing via its own side of No. 2. Repeat 611, 616 and 627 to check winch clearance, crew doors and both viewing heights inside the cabins.
