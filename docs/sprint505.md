# F Deck · Port linen rooms and the light beside bulkhead F

[Look through light 576](https://rmstitanic.app/explore/?start=FLINEN505). You are in the narrow aisle between the shelves and the hull. To reach it from the door, step inside, turn forward past the first shelf, then turn outboard through the gap beside the bins.

**Six lights now give standing and seated views.** The glass at 576, 589 and 609 was already present but the lining behind it was solid. The new recesses pass straight through both faces. We also checked 474, 538 and 558 from [study 246](sprint246.md). The seated views are from nearer the inboard wall, looking across the rooms. No shelving, glass or doors moved.

![Two alignments of the port linen spaces, with a plan showing the upper F line crossing the aft shelf and the visitor route to 576](plan-505.svg)

## Which side of the bulkhead was light 609 on?

It opens into the linen room in the current model. **Its historical room remains uncertain.** The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places linen rooms opposite the swimming bath. The [comparative F Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) shows a drying room, soiled linen and two linen divisions. The [port profile](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) supplies the estimated exterior centres. The room boundaries depend on how we align the drawings.

[Study 310](sprint310.md) compared [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) with [Halpern’s figure 4](https://www.titanicology.com/Titanica/LifeboatLaunchTimesList%26TrimPart1.pdf#page=9). Its upper position for F is 54.1804 m. The existing starboard bath crossing X153 follows this line. On the port side, the physical room still ends at 55.88 m and the lower schedule puts F at 56.0092 m. The difference between schedules includes an alignment discrepancy. It cannot establish the size of a physical step in the ship.

To repeat the comparison, render the F sheet 6,600 pixels wide with the bow to the right. Count columns from 4,050, as in [study 493](sprint493.md). For column *u*, calculate the station as E + (616 − *u*) × (F − E) / 396. Positions below are in metres aft of the model origin, rounded for comparison.

| Division or line | Column | Upper reading | Lower reading |
| --- | ---: | ---: | ---: |
| E | 616 | 37.72 | 38.64 |
| Drying to soiled linen | 418 | 45.95 | 47.32 |
| Soiled to clean linen | 348 | 48.86 | 50.39 |
| Between clean linen rooms | 285 | 51.48 | 53.16 |
| F | 220 | 54.18 | 56.01 |

Light 609 at 55.55 m is 1.37 m abaft the upper reading and 0.33 m forward of the present room end. The assignment also changes for lights 558 and 576. Simply adding full partitions at the upper positions would cut both bins and both shelving units. Those units were placed using the earlier registration in [study 167](sprint167.md), so their fit cannot independently establish the lower reading. Moving the port boundary will require a coordinated review of the adjoining service spaces, doors and furniture. This work adds no passage through the bulkhead.

## Checking the model

The [six-light register](spaces/sightlines505.csv) records each room, eye position, aim and count of clear vertical samples. The test requires the ray to meet the glass without hitting opaque geometry. At 609 the measured lining face is 12.783 m to port, the same as the other five positions. The shelf ends at 55.57 m. The view from 7.15 m to port passes its aft edge through the open frame at the tested heights.

Run `node viewer/check-505.mjs` after export. The checks cover 444 rays through the recesses, 216 rim locations and both faces of the lining. The visitor starts in the same alley for every trial, opens the correct door, closes it from inside, reaches the eye position and returns. Three speeds and three frame rates give 108 round trips, 432 door selections and 17,280 samples during door motion. The remaining lining survey contains 91 observations, including 46 at identified room planes.
