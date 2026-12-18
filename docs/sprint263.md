# Study 263 · Two port lights beside Scotland Road

The final two E Deck lining conflicts in [study 259](sprint259.md) lie close to ordinary room divisions. The [1912 inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places a working passage about 8½ ft wide on port with crew accommodation and the engineers’ mess outboard. [The Shipbuilder](https://www.encyclopedia-titanica.org/working-arrangements-of-the-ships.html) places the mess, pantries and offices one deck above the engineers’ quarters. Exact doors, service uses and sleeve dimensions remain provisional.

## Registration and decisions

Read the [port profile](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf) alongside the [comparative E sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf). Follow [study 151](sprint151.md) with the 13,000 px sheet, bow right. The [compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives 69 ft from K to L. For column x use 120.0172 + (5230 − x) × 21.0312 / 1024 metres aft of the forecastle break. Five pixels represent about 0.10 m. The measurements below describe the model at a finer precision than these drawings establish.

* **1388 at 125.85 m** projects to column 4946. The comparative forward edge of the engineers’ mess is near 4944. Leaving the entire partition at 125.785 m keeps the 3.07 m discrepancy over R36-110 open for further research. Its storekeeper label is a reservation. Retain the furniture within the overlap in R36-111. Aim the inner end of the sleeve 82 mm aft into R36-110. A 90 mm nominal bore radius puts the outer lip 7.4 mm clear of the partition face at 125.822 m.
* **1571 at 146.85 m** projects to column 3924. The smaller divisions around columns 3885 and 3980 bracket this point, roughly 147.64 to 145.69 m. The fixture symbols alone cannot identify a specific service use. The model formerly had a break in its outboard lining from 146.71 to 146.88 m, with one transverse wall crossing the light centre. End R36-112 at 146.64 and start R36-113 at 146.72. These paired 74 mm walls leave 6 mm between them. A 50 mm aft shift and 115 mm radius leave 11.9 mm between the lip and the face at 146.757 m.

Both exterior centres and 380 mm profile diameters stay fixed. The smaller internal throats, shifts and paired ends are geometric trials. Neither is a measurement from a yard section. [Project 401](https://titanichg.com/project-401) provides visual context only.

## Passage and access

At station 146.8 only the inboard edge of Scotland Road turns, from x −7.2446 to −4.4846. Its outer wall continues at −9.8354 to station 149.3908. Preserve both service doors and the lining beyond the bend. X841 lies 327 mm forward of the R36-110 door and X844 about 800 mm forward of the R36-113 door. Retain those as estimated review markers pending stronger evidence for the entrances. Neither opening warrants an extra door.

Inspect on E at x −12.20, station 126.10438, yaw −1.4343 and pitch +0.1081. For the service return use x −11.20, station 147.175, yaw −1.4573 and pitch +0.0143. Both positions use a standing eye.

Run `node viewer/check-263.mjs` on the export. All 104 through rays passed, including the perpendicular centres, 24 angled offsets per aperture and both standing views in both directions. The 48 retaining lip samples, partition faces, passage jog and five door centres passed, with 7 mm minimum sampled lip clearance. The 7,284 enclosure probes over R36-109, 110, 112 and 113 left 438 mm minimum hull margin. Check 151 also exercised the three F–E–F return walks and 24 bench approaches at 1×, 3× and 6×.
