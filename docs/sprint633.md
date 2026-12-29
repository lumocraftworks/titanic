# Study 633 · Strengthening the cargo face of C

[Stand in No. 2 hold](https://rmstitanic.app/explore/?start=STAY633). Look up at the bracket just beneath the Orlop. Sitting lowers the view to the flange of the steel upright. [Inspect the same bulkhead above the Orlop](https://rmstitanic.app/explore/?start=CHANNEL633). Both spaces still require separate visits. The route through C runs inside the firemen’s passage below.

![Cargo side of bulkhead C showing estimated stiffeners, the two short uprights above the firemen’s passage and a discrepancy in its width](plan-633.svg)

## Evidence for the stiffeners

[Edward Wilding’s second deposition](https://www.titanicinquiry.org/lol/depositions/wilding02.php), in the exchange immediately after the question on riveting, describes large steel sections specially rolled for the bulkheads. Brackets secured both ends to the structure. This evidence supports upright members with substantial end connections. It gives no drawing of their cross section or attachment at C.

In [British inquiry questions 20635–43](https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding05.php), Wilding first estimates about 29¾ in between stiffeners. When asked again he gives about 29⅞ in. The discussion follows questions on the compartment in front of No. 6 boiler room and the thickness of the plating at different heights. The dimensions belong in the context of D. Transferring the final interval to C is an estimate. Even the two spoken values differ by 3.175 mm per space. The evidence does not resolve centre spacing versus clear space.

The [compartment schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) supplies the 51 ft B–C interval. It provides no cargo door here below G. The [firemen’s passage evidence](https://titanicinquiry.org/lol/depositions/wilding04.php) puts a protected way under the hatches. A person inside it continues across C without entering the holds.

## The fit

The [trial geometry](../exterior/stays633.py) uses a 758.825 mm pitch, starting half a space either side of the centreline. This is the conversion of the testimony used to repeat the model. It has no claim to submillimetre accuracy. We put the verticals in the No. 2 space. Which face carried them remains open. A channel provides a plausible rolled section. The 152.4 mm depth, 76 mm flange width, 10 mm web, 12 mm flanges, and the brackets extending 304.8 mm forward and 380 mm vertically are adjustable choices.

* **Above the Orlop** 22 members meet the sloping underside of G. The outboard pair stands at about 7.97 m either side of centre.
* **Below the Orlop** twelve full members stand on the inspection floor. Two short members stand on the crown of the protected passage. The outer four pairs at the turn of the bilge are deferred. They would need a different seating detail.
* **Through C** the [cargo lining](sprint564.md) ends at station 6.55 m. The [fresh-water tank](sprint585.md) starts at 6.6316 m. Rays find both surfaces 81.6 mm apart at 619 points and a clear route inside the passage. This offset represents two fitted faces. It supplies neither a steel gauge nor evidence for an intermediate void.

The lower transverse walk at station 6.01 m passes 330 mm forward of the lining after allowing 210 mm for the visitor. That leaves just 25.2 mm past the bracket feet. The [walk beside the upper web plates](sprint626.md) passes at station 5.95 m. The viewer blocks the projecting feet individually. The casing of the protected way remains continuous.

## A width that needs another check

On [The Shipbuilder, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) use the same tank-top crop as [study 626](sprint626.md). The 10,940 × 5,600 image has the bow to the right. Take 1,200 × 860 pixels from (8390, 4520). C and B lie near columns 229 and 823. Treat the long lines either side of the pipe tunnel lettering as an **outside envelope** for comparison. Measure between stroke centres.

| Local column | Port row | Starboard row | Projected span |
| ---: | ---: | ---: | ---: |
| 175 | 345 | 449 | 2.722 m |
| 246 | 344 | 448.5 | 2.735 m |
| 340 | 343.5 | 448.5 | 2.748 m |
| 445 | 342.5 | 448 | 2.761 m |
| 529 | 341.5 | 447.5 | 2.774 m |
| 741 | 340 | 446 | 2.774 m |

Multiply the row difference by 15.5448 / 594. Four pixels are about 105 mm. A 9 ft envelope would fit these strokes. The current model has walls centred 1.52 m apart with 50 mm thickness, giving **1.57 m outside**. Whether the longer strokes bound the complete casing, ducting or the clear way needs independent confirmation. The printed centreline is also offset from the midpoint. The six cuts are repeated observations of one plate.

At 9 ft outside, the existing inspection axis 1.63 m off centre leaves about 48 mm beside a visitor’s shoulder. A [reserve door](sprint521.md) centred at 1.74 m with an 890 mm clear width would overlap the projected side of the casing by about 77 mm. The tank, door returns and tunnel must be reviewed together. This trial keeps the existing width.

## Verification

Run [check 633](../viewer/check-633.mjs) on the raw export. It measures 108 channel profiles, checks all 72 end brackets against their supporting faces, and tests the new stops. It sweeps a 420 mm wide, 1.82 m tall body over the protected passage and both inspection levels. The 72 walks cross the working areas in both directions at 1×, 3× and 6× and at 20, 30 and 60 updates per second. [Check 564](../viewer/check-564.mjs) now permits only the measured intersections with the channel and bracket sections above the tunnel at the end of the hold. Repeat checks 37, 204, 521, 585, 601 and 626 after registration.
