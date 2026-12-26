# D037 · A staggered climb to the emergency generating flat

Start at the [turbine room](https://rmstitanic.app/explore/?start=TUR) or inspect the [E Deck cabins alongside the casing](https://rmstitanic.app/explore/?start=CASING180). The drawing tests a possible climb. No new ladder or doorway has been added to the ship.

![Plan and unfolded section of a three-flight trial around the first transverse beam](plan-385.svg)

## What the witnesses establish

[Frederick Scott, British inquiry, questions 5513–5519 and 5578–5588](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott01.php) places his station on the starboard side near the forward turbine door. He distinguishes returning by escape from travelling through the opened watertight doors. [His further testimony, questions 5718–5724 and 5753–5754](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php), connects the turbine climb to a working alley and describes engine-room access near third-class quarters. His evidence does not place the first ladder to starboard or identify a branch to the emergency generators.

The [inquiry's crew escape account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) supports ladders and gratings in the engine casings. [Carey §5.2](https://www.ssrichardmontgomery.com/download/Starting-RMS-Titanic-Rev-21.pdf#page=15) proposes a separate climb from the turbine room to the D Deck flat. Distinguish that destination from the escape to Boat Deck and the crossing to E. The [comparative E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) still needs a corresponding yard section through bulkhead L to locate the landings.

## Change the height of the turn

[Study 381](sprint381.md) carried a single footprint through every level, missing a beam by 1.6 mm. Try three 700 × 800 mm footprints. Coordinates use starboard-positive x and station measured aft from the forecastle break. All flight heights and offsets below are test choices.

| Flight | Centre x, station (m) | Trial rise | Finding |
| --- | --- | ---: | --- |
| 1 | −1.00, 142.05 | 5.48 m | Port leaves the model's through walk clear. Its mirror spans x 0.65–1.35 m, across the walk at +1.2192 m. |
| 2 | 0, 142.05 | 5.48 m | The footprint ends at 142.45 m, 1.252 m forward of the beam face. The full 110 mm casing plate still blocks the climb. |
| 3 | 0, 143.10 | 2.84 m | Above the plate, the last turn leaves 560 mm of unsupported distance to the flat. The forward screen gap is a model assumption. |

The first turn splits the distance to the model E level equally. The second crosses above the plate, whose upper face is about 381 mm below the trial transfer. There is no intermediate deck in either test volume. Rays toward both casing sides at 250, 1,150 and 1,650 mm above the adjacent E floor meet lining at 3.283 m off centre throughout stations 141.25–146.75 m. A door into a specific cabin cannot be inferred from Scott's description of an alley. These results constrain the reconstruction, not the actual ship.

## D059 and the service crossings

* **D059.** The [stern enclosure](sprint370.md) has no sampled D floor over x ±0.90 m and stations 216.20–219.80 m. The entire tested forward return at 216.02 m blocks the three heights. A lateral step off the current C–E ladder would require a supported landing and an entrance. X202, X203 and X1066 remain under review.
* **X183 and X184.** These share a projected crossing at +5 m, station 128 m, forward of L. D plating covers the tested four-metre square. No transfer into the galley can be established here.
* **X190.** The same test centred at −6 m, station 114 m found continuous plating. The [stewards’ stair](sprint24.md) lies outside this square. Keep its confirmed route distinct from the [service proposal](spaces/d372.csv).

## Reproduction

Run `node viewer/check-385.mjs` after export. Check 1,020 vertical columns including the mirror, 1,345 transfer samples, 336 side rays, 3,362 service samples and 703 stern positions plus 57 return rays. Column spacing is 50 mm, with 100 mm spacing on the side and deck surveys. The tests use the shell, regional and fine GLBs. They do not establish historical permission, structural support or a walkable connection.
