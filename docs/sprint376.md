# D Deck second class and the last eight places

Compare [port 3F](https://rmstitanic.app/explore/?start=P3F365) with [starboard 3F](https://rmstitanic.app/explore/?start=S3F365). Both views face the passage door with the inner bunk alongside it. Both openings have moved 180 mm towards the centreline. The new 9.37 m offset improves agreement with the comparison drawing and preserves the inner bunk and handle clearance. The cabins still have two places each.

![Comparison between the fitted 3F cabin and a trial with a second pair of berths](plan-376.svg)

## Registering the swings

Use the 1,250 × 1,350 pixel crop in [study 371](sprint371.md) from the [comparative D sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf). Coordinates below are local to the crop. Columns 228–251 contain the small projecting marks on the after wall of passage 3. Read the centre of their dark inner strokes. At column 195 the adjacent bath divider lines extend across rows 283–288 and 1060–1065, using greyscale values below 130. Transfer the local offsets from those partitions. The [study 307 scale](sprint307.md) is longitudinal. Applied transversely, it gives about 1.97 m for the adjacent 95-pixel band against the fitted 1.96 m. The check is local and cannot eliminate distortion of the original plate.

| Side | Divider row | Swing row | Offset from divider | Trial axis off centreline |
| --- | ---: | ---: | ---: | ---: |
| Port | 285.5 | 232 | 1.108 m | 9.278 m |
| Starboard | 1062.5 | 1110 | 0.983 m | 9.153 m |

Use 8.17 m for the divider centre, plus the absolute row difference times 0.9144 / 44.16922 m. One six-pixel ink block spans 124 mm. This is the rough scale of uncertainty before errors in the surrounding walls. The [1911 plate 4c web view](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-10-Design-SpecialPlates.html) is only 1,000 pixels wide across the ship's length. It does not independently resolve these small marks.

The inner frame ends 8.901 m off centreline. With the inboard hinge, a 350 mm half-leaf and 96 mm handle envelope require at least 9.347 m. Moving the axis all the way to either nominal ink reading would cut into the inner stack. The common 9.37 m fit leaves 23 mm. It remains an estimate. The old 9.55 m axis had no such constraint on the inner side but intersected an additional outboard bunk even in the optimistic [earlier trial](sprint371.md).

## What could fit

These alternatives are independent of the exported furniture. Use a 1,944 × 654 mm stack and a 726 × 430 mm washstand. Keep the fitted 700 mm leaf and hinge side. For each 3F trial put the new pair 25 mm inboard of the lining and 40 mm forward of the after wall. Move the stand to the middle of the aisle. In [S2C](https://rmstitanic.app/explore/?start=S2C365) use a 13 mm side gap like the existing port example. For [S3D](https://rmstitanic.app/explore/?start=S3D365) replace only the bath with a pair, retaining the stand.

| Room | Current | Trial | Smallest swept gap | Gap between stacks |
| --- | ---: | ---: | ---: | ---: |
| Port 3F | 2 | 4 | 23 mm | 810 mm |
| Starboard 3F | 2 | 4 | 23 mm | 810 mm |
| Starboard 2C | 2 | 4 | 33 mm | 772 mm |
| Starboard 3D | Bath | 2 | 113 mm | Single stack |

In 3F the two clear dimensions are 2.18 m and 2.375 m. Mixed longitudinal and transverse frames need 2.598 m on at least one axis. Two transverse pairs each leave just 236 mm beside the ends. Putting both behind the door swing would leave insufficient depth for the current washstand on the after wall. At S3D the room is only 1.87 m across. A transverse stack exceeds this and two longitudinal stacks would crowd out the central stand.

The upper lip and mattress matter. Map rays from the 1.15 and 1.65 m eye positions to the glass centre through a copy of the actual [port 2C stack](sprint373.md), reversing its ends separately. The 3F trial clips the upper lip at standing height in one orientation. Reversing the pillow and shortened lip clears both heights. In S2C the standing ray from the doorway axis clips the top mattress in either orientation. Taking the same reading 40 mm farther outboard clears it. These tests check just the added stack along selected lines. They cannot establish a period sightline or fully furnish a four-place cabin.

## Why retain 110?

**Only one of the four arithmetic matches in [study 371](sprint371.md) passes these particular furniture constraints.** It requires all four changes above and produces 39 rooms, including a double where the model has a bath. The [1911 table VI](https://www.encyclopedia-titanica.org/passenger-accommodation.html) gives 19 doubles and 20 fours. The [1912 report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) specifies 38 second-class rooms plus sanitary facilities. For 38 rooms to hold 118 passengers in doubles and fours would require 17 doubles and 21 fours. Even upgrading all three unresolved doubles leaves only 20 fours, or 116 places, if the four baths stay. A further room assignment outside this trial would have to change.

The 1911 account explicitly illustrates hinged Pullman berths in first class and names spring mattresses in both classes. It does not assign folding berths to these four spaces. [Beesley’s chapter III](https://www.gutenberg.org/files/6675/6675-h/6675-h.htm) documents an upper berth, spring mattress and sofa near the saloon. The [allocation list](https://www.encyclopedia-titanica.org/cabins.html) does not identify occupants for this after bank. [Wilding, questions 19884–85](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), confirms the deck and route context. None settles S3D or establishes a dated conversion. Seek a numbered Titanic accommodation or sanitary drawing, especially a bath or waste connection in S3D, before changing occupancy.

## Checks

Run `node viewer/check-376.mjs` for the four trial clearances and 16 comparative rays. Run `node viewer/check-365.mjs` for the 120 bidirectional room walks and 40 porthole sightlines in the fitted bank. The revised export passed both checks. `node viewer/check-371.mjs` retains the earlier 9.55 m axis for its historical comparison.
