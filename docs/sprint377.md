# The emergency sets in section and the D Deck crossings

Inspect the [dining doors](https://rmstitanic.app/explore/?start=DOORS273) and the [return beside the afterpeak enclosure](https://rmstitanic.app/explore/?start=PEAK370P). The generating flat is still outside the walkable network. The following drawing shows its arrangement.

![Emergency dynamo elevation, spacing and vertical trial immediately forward of the flat](plan-377.svg)

## D037 · Read the machinery at the top of the turbine section

The [1911 transverse section, figure 51](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/51-SectionThroughTurbineRoom.jpg) shows two small circular machine ends near the top of the plate between the shelter and saloon decks. The [electrical description](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) places two 30 kW, two-crank sets at that level. The two main engines and four large main generating sets are separate equipment.

Use the full 1000 × 764 scan, origin at top left. The round ends lie near columns 442 and 570 on row 123, on either side of 506. The [study 26](sprint26.md) scale of 28.04 m across about 968 pixels gives 1.854 m from centre to each axis. Two pixels of uncertainty correspond to about 58 mm. The saloon deck line near row 145 gives a shaft height of about 0.64 m. Retain 0.66 m. The two horizontal runs near rows 64 and 73 correspond to about 2.35 and 2.09 m. The projected casing width looks nearer 6.1 m on the section than the 6.6 m implied by the comparative plan. Keep the 6.20 m working width.

This supersedes the transverse machines and 1.48 m offsets in [study 372](sprint372.md). Align the shafts fore and aft, 1.85 m each side. The centres now lie at station 145.505 m, halfway along the fitted flat. The plate does not identify which end faces forward. Place the dynamo ends forward provisionally. Use the section for the outline and the printed bores for the cylinder jackets. The new end bearings, coupling fasteners, bed fixings, drain taps, oil cups, control wheel and governor housing are fitted details. [Carey, section 5.2](https://www.ssrichardmontgomery.com/download/Starting-RMS-Titanic-Rev-21.pdf#page=15) describes drains, oiling, the steam control and governor, and places the main breaker below. No local switchboard is inferred. The two pipe runs at 2.06 and 2.31 m, their functions, the common starboard return side and their connections are estimates. Their risers stop at the deck. The [inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepElec.php) places the separate supply above the E Deck working passage, fed by boiler rooms 2, 3 and 5. The exact route to this flat is unknown.

Two parts of that report give different whole-foot descriptions. The [electrical installation](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepElec.php) gives 20 ft above water. The [compartment account](https://titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives 21 ft above the load waterline. Their reference planes may differ. Retain the local D height of 6.343 m, 247 mm above the first nominal figure and 58 mm below the second.

## Why the ladder remains open for research

On the [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) and [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) comparative drawings, render at 13,000 pixels wide and crop 560 × 645 from (4050, 890). Bow right. The transverse stair is immediately forward of bulkhead L on both sheets. On E its centre is around column 183 against L at 157. On F it is near 285 against L at 259. This is the [engineers’ stair comparison](sprint37.md) serving the reciprocating compartment. It cannot locate the turbine ladder aft of L. Compare the casing boundary with the [D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf). A side entrance on E would still require a landing and a supported ladder chain to D.

Between L and the flat, 29 offsets from −2.80 to +2.80 m and 14 stations from 141.25 to 143.85 m, both at 200 mm pitch, give 406 contacts on the solid cap at F. The cap is a simplified [model plate](../exterior/plant26.py), 110 mm thick at 13.55 m above keel. Its overlap explains the blocked approach. It cannot disprove the historical ladder. The exact opening and landing positions remain unverified.

## Other access findings

| Register | Decision |
| --- | --- |
| D059, X202, X203, X1066 | Test both the original marker and the [C–E ladder](sprint372.md). Neither 600 mm square has a D slab. [Payne](https://www.encyclopedia-titanica.org/community/attachments/titanics-steering-engines-pdf.41805/#page=1) describes access from the C general room and the poop, without identifying a D landing. Keep the shaft separate from the [tunnel escape problem](sprint354.md). |
| X183, X184 and X190 | The engine links share station 128 m, forward of bulkhead L. The galley proposal is at station 114 m. Both test squares have continuous D decking in the model. The [stewards’ stair](sprint24.md) at 115.8344 m has separate endpoints. |
| D011 | The [uptake and ventilation shafts](sprint369.md) remain a void. No maintenance crossing is established. |
| X815–818 | The atlas divided the wings at both ends of No. 2 casing, creating four inferred doors. [Figure 76](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/73-PlanOfFirstClassDiningSaloon.jpg), the D plate and [the existing threshold study](sprint273.md) support the working pairs at X352 and X355. Retain all four route points as open edges at 65.15 and 80.15 m. The real modeled closures are at 73.2984 m. |

## Verification

Run `node viewer/check-377.mjs` after export and atlas generation. It tests 106 points on the generators and pipes, 243 clear aisle sections up to 1.98 m, the cap grid, 98 positions on the service proposals and 98 positions through the stern shaft, plus both actual door pairs. Run checks 273, 370 and 372 for the directed walks, correspondence of all D door marks to assemblies and the generating flat. The access trials measure the reconstruction and cannot establish permission to enter.
