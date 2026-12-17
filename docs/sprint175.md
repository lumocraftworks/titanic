# Study 175 · G Deck port alley beside the racquet court

## Titanic and Olympic diverge here

On [Paul Lee’s paired G Deck comparison](https://paullee.com/titanic/g_deck_comp.jpg), the left-hand Olympic plan identifies open berths outboard of the court. The Titanic panel on the right shows subdivisions, a narrow transverse aisle and an adjacent stair. [Lee’s discussion](https://paullee.com/titanic/switch.php) identifies the alteration. The [comparative G Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) also shows open berths in this area. Using that sheet by itself would import the wrong arrangement here.

The [British inquiry accommodation account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) puts **seven rooms for 34 passengers** in the compartment containing the first-class baggage room, post office and court. This supports distinct cabins and an aggregate capacity. The low-resolution comparison cannot give us a reliable correspondence between the project identifiers R36-246 through 252 and the original cabin numbers.

## Measuring the transverse aisle

Use the 750 × 370 comparison at its native size, upper left origin. The bow points right and port is above. In the Titanic panel, inspect columns 408–478 and rows 69–134. Two longitudinally separated dark traces at columns 443 and 452 border the narrow portward aisle. The traces can be recovered by averaging the green channel vertically over those rows. The annotations obscure parts of the perimeter.

* The model’s [30 × 20 ft court](sprint33.md) supplies a scale check. Its **breadth**, about 76 pixels between rows 166 and 242, gives 6.096 ÷ 76 ≈ 0.080 m per pixel.
* The modeled No. 3 hatch length of 3.6576 m spans about 45 pixels from column 501 to 546, approximately 0.081 m per pixel. This second comparison shares the working hatch assumptions.
* Nine pixels imply roughly 0.72 m. A pixel of uncertainty on each edge could change that reading by 0.16 m. Line thickness also makes it difficult to distinguish the wall axis from the inside face. This is a scale estimate, not a dimension on a yard drawing.

The nominal 1.12 m partition spacing left 1.046 m clear in the model. Reduce it to 0.90 m, leaving 0.826 m between the 74 mm partitions. This falls toward the wide end of the estimate. Each side moves by 110 mm. Keep the centre at station 14.235 m and carry the change through the entrance beside the stair. The opposed doors are now at 13.785 and 14.685 m. Their transverse centres, swings and finished widths are unchanged.

**Registration remains open.** If column 501 is the forward end of the court at 11.58 m, the printed aisle centre near column 447.5 would lie at approximately 15.87 m. That is about 1.64 m aft of the modeled aisle. The inboard row alongside the court also differs from the three long bays farther outboard in the working arrangement. Simply shifting the aisle would break the connection to the stacked stair and compress the rooms behind it. Resolve both levels of that stair and the stepped inboard boundary together before attempting this move.

## Berths and basins

R36-246 through 249 now have 2.125 m between end partition axes. Fit a 1.95 m frame in place of each 1.90 m trial, leaving roughly 50 mm clear at each end. This repeats the working length from R36-250 through 252. It is not a measured berth specification. The [joint brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) and [study 131](sprint131.md) support the general fixture type.

The four short bays still carry fore-and-aft stacks with pillows away from the openings. The three long bays still carry pairs of transverse stacks. The print does not settle individual bed or pillow directions. Ten two-tier stacks leave **14 of the 34 places unresolved**. Do not fill the remaining width of the passage to reach a passenger total. The provisional washstands in the three long bays remain comparative. No basin assignment for the four short bays has been established.

## Inspection

Stand at x −5.98 m, station 14.235 m on level g, facing port. With the leaves shut, walk to the port end, turn back to the stair and check both facing pairs. Run `node viewer/check-175.mjs` after export for the aisle faces, four targets, closed-door movement at three speeds and the capacity discrepancy. Use checks 63, 97 and 131 for swing clearance, return walks and the twenty modeled tiers.

![Port return beside the court](views/review177/177-COURT175.jpg)
