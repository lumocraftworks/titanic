# A single door into the specie room

[Study 612](sprint612.md) now fits the specie room on the Orlop plate. Inspection is separate. The hatch landing and proposed X292 door remain unverified.

[Study 585](sprint585.md) moves the lower cover behind the fresh-water tank at C. The proposed X292 swing now sits at 9.40 m. The original 9.30 m centre remains the weather-deck reference only.

**The best lead is a door at Orlop level from No. 3 hatch.** Look at the last H in HATCH on the [1911 joint plan, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up). Part of a small swing arc merges with the lettering. Enlarging the drawing reveals a diagonal line from the shared wall and a curve back to that wall. The leaf appears to swing into the hatch. The two pairs of leaves at the sides of the hatch are separate.

![Orlop plan showing the single proposed door from No. 3 hatch, the two paired swings and how the measured bay sits against bulkhead C](plan-556.svg)

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) connects No. 3 with baggage, mail, specie, parcels and the lower hold. The [damage account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepGradEff.php) locates the baggage stair to port. [A later discussion of the hatch arrangements](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/) also describes a single entrance from the hatch. The joint plan and later account cannot establish the final Titanic fittings, locks or cargo.

## How to check the door reading

On the 10,940 × 5,600 scan, take a 690 × 526 crop starting at column 8,060 and row 3,338. In crop coordinates the bow is right, the centreline near row 242 and the starboard hatch side near 355. Inspect column 519 between rows 293 and 327. The swing looks like a single half of the paired symbols, with the hinge nearer the starboard side. The label partially obscures it. A few pixels matter.

Using the [51 ft between C and D](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) over 595 pixels gives 26.1 mm per pixel. A 33-pixel swing suggests about 0.86 m, centred roughly 1.78 m to starboard if both axes share the scale. Moving either endpoint by two pixels can change the width by about 50 mm. The mark provides no exact clear width.

X292 now records this proposed door on the shared boundary at 9.30 m. It replaces two markers suggesting a stair from G. The specie reservation follows the starboard edge of the hatch at 3.048 m from centreline. The previous 4.02 m line remains appropriate for the [mail inspection route](sprint530.md) farther aft. The intervening 0.972 m strip beside the specie room now belongs to the mail area as an estimate.

## Why the viewer still stops short

| Drawing registered to C and D | Forward hatch edge, m | Aft edge, m |
| --- | ---: | ---: |
| Plate V, Orlop | 9.40 | 12.93 |
| Plate V, G | 9.34 | 13.12 |
| [Court exhibit 14b, section](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) | 9.51 | 13.14 |

The model uses 9.30 m as the **centre** of the loading cover. Its forward edge projects 1.829 m into the reservation. Using the exhibit’s forecastle break as zero changes the bulkhead registration by about 1.42 m. [Study 269](sprint269.md) found a similar offset. The cover and nearby bulkheads need a common reference before we can fit a working door.

[Visit the adjoining mail space](https://rmstitanic.app/explore/?start=PARCEL530). The model has no verified platform across the hatch. Run `node viewer/check-556.mjs` after export and registration to repeat the measurements and 11,884 vertical probes. None hit a floor or wall in the sampled band from −16.37 to −14.20 m. The space below remains closed. The next evidence needed is a Titanic-specific plan or section showing how a person reached the threshold across the covered hatch.
