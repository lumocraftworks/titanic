# Study 173 · After E Deck passage ends

## What is known

The [inquiry account of accommodation and escape](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the after third-class stair and the forward route along E Deck. The [comparative E Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) narrows aft around the four flights. The spaces outboard of that stair are asymmetric. With the [study 169 calibration](sprint169.md), the trial locker run from 203.82 to 208.27 m corresponds approximately to columns 1,150–933. The sheet does not establish two pairs of linen lockers or their door centres there.

Retain the existing four provisional locker labels pending a better registration of the stair and the accommodation. No beds, washstands or shelving follow from these labels. The two after compartments retain the centreline reservation from study 169.

## Clearance correction

Sampling the previous shell export found **58 mm** between the conservative outer edge of the aft lockers and the hull near the aft corners. The earlier 109 mm plan margin referred to the partition axis. The three-dimensional test includes 37 mm of partition and a 14 mm allowance for the projecting foot. A positive sampled gap does not establish space for the ship’s frames, insulation or fastening.

Move the aft closure of R36-284 and R36-287 and their adjoining passage ends from 208.82 to 208.27 m. Both retain the transverse partition at 206.32 m, clear of the existing stair. The aft doorway remains centred at 207.57 m, leaving 270 mm between the aft edge of the opening and the axis of the new end wall. The 550 mm reduction is a model fit to the [reconstructed hull](form.md). Neither the reduction nor the 200 mm minimum clearance check is a measured yard dimension.

## Checks

Inspect the port passage from x −4.25 m, station 206.40 m on level N, looking aft and outboard. From the stair landing at station 207.70 m, use the side openings at 205.10 m to reach the locker passages. The landing has a separate pair of passages aft to the centreline rooms.

Run `node viewer/check-173.mjs` on the rebuilt export and room schedule. It tests ten enclosures from R36-282 to R36-291 against the hull, both faces of the partitions, floors, deckheads, leaves and jambs. It checks both approaches to every door at three speeds. The doors at R36-282 and R36-285 occupy the outboard face of each room. The eight other doors are on inboard faces. The test follows each recorded wall and door axis independently of the ship side.

At the forward end of R36-283 a narrow gap separates the existing Scotland Road wall from the locker wall. The outside probe starts 40 mm from the locker wall axis, inside the gap. In the centreline pair, keep the floor probes below the projecting seam covers. Run `node viewer/check-169.mjs` to check those covers and `node viewer/check-97.mjs` for the return walks.

On the rebuilt export, the minimum sampled hull clearance rose from 58 to **246 mm**. The schedule reports a separate 294.1 mm plan margin. All 17,898 enclosure probes and 30 live door returns passed in check 173. The 18 returns and centreline checks in study 169 passed again. These checks establish the modeled fit and operation only.

![After E Deck passage](views/review173/173-LOCKER173.jpg)
