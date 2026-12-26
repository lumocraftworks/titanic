# 482 · Sleeping berths beside No. 2 hatch

[Stand between the aft stacks on starboard](https://rmstitanic.app/explore/?start=BUNK482). Look aft at the third pair running across the room. Compare the [forward starboard room](https://rmstitanic.app/explore/?start=GBUNK470) with its [port counterpart](https://rmstitanic.app/explore/?start=GPORT469). The port room has one fewer pair and a clearer line to the hull.

![Port and starboard plans beside No. 2 showing 19 two-tier stacks, pillow ends, door swings and aisle-facing rails](plan-482.svg)

## Reading the stacks

The [British inquiry, G Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) records 26 rooms accommodating 106 people in this compartment. The [comparative G sheet](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) shows open accommodation. The Titanic panel of [Paul Lee’s comparison](https://paullee.com/titanic/g_deck_comp.jpg) shows room divisions consistent with the inquiry. See [Lee’s discussion](https://paullee.com/titanic/switch.php) and [study 480](sprint480.md) for the registration and the cross passages.

Read columns 582–647 on the 750 × 370 comparison, bow right, port above. The [plan key](https://www.encyclopedia-titanica.org/deck-plan-key.html) supports reading 2B as a two-tier stack. The [White Star brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) supports facing tiers with raised fronts. The following counts are trial readings. Letters identify positions in this study.

| Bay | Port places | Starboard places | Arrangement in the model |
| --- | ---: | ---: | --- |
| A · forward inboard | 4 | 4 | Two longitudinal stacks by the aft partition |
| B · forward outboard | 4 | 6 | Two longitudinal stacks and an extra transverse pair on starboard |
| C · aft outboard | 6 | 6 | Two longitudinal stacks and an aft transverse pair |
| D · aft inboard | 4 | 4 | Two transverse stacks |

The port C reading could be four. The apparent transverse arrangement in starboard B would require at least 2.614 m across the room for one stack length, one width and two half walls. Only 2.06 m is available. The model turns the U to use the room’s length. The nominal 1.95 × 0.59 m frame follows [study 474](sprint474.md). Pillow ends, guards, upper-berth access, exact bed lengths and the absence of washstands remain provisional.

These **38 places in eight rooms** replace the earlier 16 in six. With the [central eight rooms](sprint472.md) and [six against bulkhead B](sprint476.md), the compartment now has **86 places in 22 rooms**. Four rooms and 20 places remain unaccounted for. Reading the three remaining port rooms as 6, 2 and 4 places and the room beyond the stair as 4 would still leave four places unexplained. The port side also lacks sufficient width at the current floor. At station −2.88 m the shell is about 7.82 m from centre near the deck. The passage wall at 4.95 m leaves about 2.87 m for two adjacent rooms, compared with 3.73 m for the adjacent double and single stack bays in study 474. Resolve the registration before fitting them.

## Clearance and light

The first port B frame touched hardware at side light 175. Moving its outer stack inboard 23 mm puts the centre at x −7.680 m. See [study 469](sprint469.md) for the openings. Bunks can restrict the view through a clear bore.

One partition floated about 5 mm above the deck at x 5.99 m, station −0.015 m. Splitting the walls and floors at changes in sheer closes that gap. In both B rooms the forward outer corner has **185 mm of hull clearance** at the conservative test envelope, 85 mm below deck and 51 mm beyond the wall axis at station −0.107 m. These two rooms use a 185 mm minimum for that envelope. The other six retain the 200 mm requirement and measure at least 349 mm.

Run the numbered checks with `node viewer/check-482.mjs` and substitute each study number below.

* 482 and 59 locate all 38 pillows, guards, rail runs and tiers in the exported geometry and check the berth footprints.
* 119 and 176 test 14,416 compartment probes, 24 sill probes, 24 doorway returns and 72 stair-to-berth returns at three speeds.
* 470 checks 76 feet against the deck. Eight moving leaves with their trim clear the frames by at least 19.4 mm in 1,448 half-degree samples.
* 474 covers 130 third-class sleeping-room doors. The furniture is outside reach for 38 doors. The remaining 92 produced no contacts in 16,652 sampled poses. This cannot exclude contacts between samples or between moving leaves.
