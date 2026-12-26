# Study 508 · Two service routes through J

[Start on starboard](https://rmstitanic.app/explore/?start=FGALLEY). Open the plate at the end of the dining aisle, then turn left behind it. The two hinged doors into the galley are on your right as you walk aft. [Try the port side](https://rmstitanic.app/explore/?start=FPORT508). The corresponding turn leads to the pantry service bay and the stewards’ rooms.

![The two transverse sliding doors and the returns behind them](plan-508.svg)

## Count and operation

The J row of the [inquiry table, US printing page 14](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=14) lists **two doors between F and E**. The footnote on the machinery opening concerns a separate passage below. The [ship description](https://titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) supports hand-operated horizontal movement at F. The [accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) locates the service spaces ahead of the engine room.

The [secondary lateral-door table](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) lists one opening on each side at J, number 9. The trial uses its clear size of 6 ft 6 in by 3 ft. A 1.0464 m slide parks each plate outboard on the forward face of the wall. The direction, guide position and hardware follow a fitted version of [the H pair](sprint287.md). No upper operating station is modeled here.

## Resolve three competing positions

Read the [comparative F plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) at 13,000 pixels wide, bow right. Crop from (5350, 140). The J line lies near column 475 of the crop, centreline near row 616 and starboard shell near 1275. Taking 14.02 m as half beam gives about 47 pixels per metre across the drawing. The [publisher’s caution](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) applies.

* The previous openings at 4.32 m from centreline led straight into the modeled service alleys. Both fall well inboard of the printed passages. The atlas had provisional points at 5.78 m, also inboard.
* The table lists 28 ft, or 8.5344 m. The starboard passage occupies about rows 905–973, roughly 6.15–7.60 m from centreline. The table position falls beyond the passage, in the galley. A trial at that offset also obstructed the circuit in front of the reconstructed range. The equipment fit is provisional and cannot establish a historical door centre.
* The wider port area beside the stair spans about rows 208–333, roughly 6.02–8.68 m from centreline. The two ranges overlap. Both 6.7056 m and 6.91 m pass the modeled walking trials. **6.91 m** continues both dining aisles and falls near the middle of the narrower passage. The drawn lettering gives no precise jamb measurements. The exact offsets remain unresolved.

Keep the [existing upper saloon seam](sprint158.md) at 109.74 m, 0.6956 m aft of the lower J control. The service returns use 0.628 m clear between the trial partitions. Their tight fit reflects the earlier stair, uptake, dining and kitchen geometry. The full pantry boundaries, especially forward of J, remain open questions.

## Keep the galley entrances distinct

X161 and X162 now connect the dining saloon to the port and starboard service alleys. Each has its own moving plate. X1077 and X1078 retain the previous starboard points for review. The two existing side doors at 110.92 and 114.02 m now have their own records, X1853 and X1854. Their assembly numbers stay 929 and 1371. No wall has been opened directly between the saloon and the galley.

## Repeat the inspection

Run `node viewer/check-508.mjs` against the exported ship. Each plate clears the surrounding fixed geometry at 54 sampled positions, apart from its intended contact with the drive. Closed approaches, targeting from both sides, obstruction of a closing plate and seven tracks through each opening are tested independently. At 1×, 3× and 6× over 20, 30 and 60 Hz, 252 guided walks passed. Across 366 sampled positions the minimum clear height was 1.9812 m. Run `node viewer/check-158.mjs` for the two stepped service-room boundaries, galley walks and separate hinged leaves.

The generic 360 mm landing probe lies only 170 mm beyond the projecting jamb on the service side. The walk controller keeps 210 mm of clearance around corners. Continue another 125 mm to the turning line at 110.11 m, then walk 2.59 m inboard. The door audit checks that entire detour and its reverse from the original probe on both sides of the ship.
