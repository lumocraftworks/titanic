# Study 149 · Port working passage thresholds

## What the records establish

The [British inquiry, E Deck accommodation](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes a working passage about 8½ ft wide, with petty officers, most stewards and the engineers’ mess on its outboard side. Compare the [E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) with the [study 36](sprint36.md) frontage groups. The inquiry does not assign an individual door to each group. The uses below are model labels. R36 numbers, partition positions, group extents, door widths and swings remain provisional.

## Which entrance a marker represents

[Study 89](sprint89.md) found that a marker at the centre of a group could fall beside the wall between two rooms. Use the nearest fitted door with compatible use on the same boundary between the same reservations, following [study 145](sprint145.md). For each paired group the former marker lies 40 mm forward of the divider. The forward door is 80 mm closer than the after door. This is a consistent way to choose a viewing position. It does not establish a preferred historical entrance.

| Marker | Fitted group | Old station | Representative room and station | Other tested room and station |
| --- | --- | ---: | --- | --- |
| X829 | Deck crew and mess | 31 | R36-088 · 28.56 | R36-089 · 33.52 |
| X830 | Kitchen staff | 41 | R36-090 · 38.56 | R36-091 · 43.52 |
| X831 | First-class stewards | 51 | R36-092 · 48.56 | R36-093 · 53.52 |
| X832 | Bath and linen stewards | 60 | R36-094 · 58.06 | R36-095 · 62.02 |
| X833 | Stewardesses | 69.5 | R36-096 · 66.81 | R36-097 · 72.27 |
| X834 | First saloon waiters | 80.5 | R36-098 · 77.81 | R36-099 · 83.27 |
| X835 | Second saloon waiters | 90.5 | R36-100 · 88.31 | R36-101 · 92.77 |
| X836 | Third saloon waiters | 99.5 | R36-102 · 97.31 | R36-103 · 101.77 |
| X837 | Restaurant staff | 108 | R36-104 · 106.06 | R36-105 · 110.02 |
| X838 | Cooks and bakers | 116 | R36-106 · 114.06 | R36-107 · 118.02 |
| X840 | Storekeepers | 123.7954 | R36-109 · 124.1975 | — |
| X842 | Engine staff mess | 134.5 | R36-111 · 132.49 | — |
| X846 | Medical service | 154 | R36-114 · 152.56 | R36-115 · 155.52 |
| X847 | Potato store | 159.475 | R36-116 · 160.705 | — |

Stations are metres aft of the forecastle break. The door line is at x −7.0754 m except for X840 and X842 on the engine bypass at −9.8354 m. X840 previously lay 402.1 mm from the model centre. That leaves 27.9 mm inside the nominal 860 mm gap, enough for a single ray but too little for a shoulder. All other retired centres intersect lining.

Keep X844 and X845 open for research. R36-113 straddles the end of the bypass at station 149.3908 m. The fitted entrance at 148.895 m serves the return, but it does not establish how the two reserved portions of the engineers’ mess communicated or prove a second door on the narrower passage. The [unresolved entrance list](spaces/entrances89.csv) retains the X844 alternative.

## Reproduction

Start at STAFF149 on E Deck and look to port and forward toward R36-090. Move forward to station 38.56 m for a square view. To see the other kitchen staff entrance move aft to station 43.52 m.

Run `node viewer/check-89.mjs` for the original 61 fitted entrances across 25 markers, including the alternatives no longer displayed as unresolved. Run `node viewer/check-149.mjs` for the 14 representatives. The second test walks from the passage centre to 700 mm inside and back at 1×, 3× and 6×, checks the moving assembly and survey record, and casts rays across the old and revised entrances. Each new opening is sampled at centre and ±210 mm, at four heights from 120 to 1910 mm.

All 84 directed passage tests passed on both exports. The opening register matched all 14 representatives to moving leaves. The 168 rays at the selected openings passed through. Of the 112 rays at the previous stations and their forward shoulder positions, only the four centre rays at X840 passed.

The unresolved marker count drops from 530 to 516. The six groups remaining in the [entrance review](spaces/entrances89.csv) account for seven tested alternatives. The mobile study view now opens X844, which still needs a decision about the use of the return.

[Kitchen staff entrance from Scotland Road](views/review149/149-STAFF149.jpg)
