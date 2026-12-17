# Study 154 · Port crew quarters and refrigerated stores

The [British inquiry on E Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places staff quarters outboard of the working passage. The [comparative E plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) shows a mix of rooms and smaller wash and service divisions. The current bays are provisional. See [study 155](sprint155.md) for the mismatch around the waiter groups. On [G Deck](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf), distinguish the doors onto the provisions alley from the internal divisions behind them. [Study 157](sprint157.md) measures the four clearest doors.

## Floors and upper lining

The long port slab through the kitchen staff rooms crossed the change of sheer at station 40 m. A floor ray in R36-091 measured about 14 mm of lift above the walking plane. Near the crown of the transverse partitions, some rays struck the overhead first. The same problem recurred across the wider cold stores. Break the surfaces at the changes of sheer and passage grade. Limit the transverse spans to 1.45 m or less on these decks to follow the crown. The collision paths use the continuous walking surface.

At adjacent banks with 80 mm between wall centrelines, cast from the 6 mm space between the two 74 mm walls. Determine these pairs from the room schedule. Use a short starting distance at the service bends at 122.39 and 159.59 m as well. The outside of R36-218 shares the provisions stair cheek. Its exposed face lies 60 mm from the lining centreline. For G stores reaching across the centreline, check hull clearance independently to port and starboard. The sign of the door coordinate alone cannot determine which side of this alley a room occupies.

## Export checks

Run `node viewer/check-154.mjs`. PORT154 starts on the working passage by the waiters’ quarters.

| Modeled rooms | Envelope probes | Minimum sampled hull clearance |
| --- | ---: | ---: |
| E · R36-088–109 | 40,134 | 401 mm |
| E · R36-114–116 | 5,403 | 369 mm |
| G · R36-218–222 and 233–235 | 14,973 | 360 mm |

The 22 forward bays also passed 630 floor comparisons within 1 mm. From the working passage select the closed leaf, enter, close it, select it from the room and return. All 66 round trips passed at 1×, 3× and 6×. The [review ledger](spaces/reviews69.csv) advances enclosure alone. Door dimensions, cabin assignments, room divisions and the original access arrangements remain open to revision.

[The working passage beside the crew quarters](views/review157/157-PORT154.jpg)
