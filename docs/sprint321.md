# Study 321 · Registering both No. 4 stores hatches at N

**Subsequent finding.** [Study 520](sprint520.md) revisits the closed lining described below after the transverse passage opened. COLD321 now faces a working low door. The hatch comparison remains independent.

[Study 543](sprint543.md) moved the E Deck port passage clear of the projected No. 4 hatch. [Study 550](sprint550.md) cleared the starboard aisle as well. [Study 558](sprint558.md) clears the starboard E cabin too. Its aft partition at 174.60 m leaves 153 mm to the forward edge of the alternative trunk before any lining. The trial still overlaps the port E cabin, four F rooms and the G fruit store. The comparison below records the earlier fit.

![No. 4 hatch and trunk outlines relative to bulkhead N](plan-321.svg)

**Test a pair of trunks centred 1.50 m forward of N, at 8.65 m either side.** This clears the two E Deck longitudinal aisles in a plan overlay. It still intersects seven fitted rooms and parts of the second-class public rooms. The reconstruction keeps the existing geometry pending a coordinated refit. For an independent access check, **COLD321** faces the refrigerator door from inside No. 5.

## Where to measure

Start with the [1912 inquiry description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php). N reached watertight to the underside of D. It had an orlop door serving the refrigerator rooms. The [compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) gives M–N as 63 ft. The [lower model](sprint318.md) places N at 177.6244 m. Use offsets from N for comparing drawings. This avoids assuming the [upper frame ruler](sprint310.md) and lower datum agree absolutely.

1. Use [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), 13,249 × 11,481 px. Bow right, port up. In the profile read columns 3380 and 4158 at rows 3714–3780 for N and M. The mark at N falls on 93 aft, three pitches forward of 96. Follow the solid line. An adjacent dashed line is one frame forward.
2. Register the after end of the second-class stair enclosure and the after edge of the ventilation trunk forward of the public rooms. Profile columns 3005 and 3818 correspond to 2994 and 3812 on B and 3007 and 3814 on C. Transfer the hatch columns by linear interpolation. The central deck lines run near rows 8073 and 9642 respectively. The [readings](spaces/hatch321.csv) include both sides.
3. Use the [comparative D sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) at 6600 px. The local 92 and 96 aft ticks lie near columns 1389 and 1300. Read 93 at 1367. Use the [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf), [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and [G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) sheets at 6500 px. On each take the heavy lines bracketing the 63 ft interval as N and M. The two F rectangles beside N lack hatch labels. Record them for comparison only. The [collection notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) caution against treating early layouts as final Titanic plans.

## Why the footprint is disputed

The ten labelled outlines give a median centre 1.488 m forward of N and 8.468 m off centreline. These numbers reproduce the arithmetic. The longitudinal readings range from 1.21 to 1.67 m. A shift of five pixels on the exhibit corresponds to about 12 cm. Estimating transverse distance with the longitudinal scale introduces further error, particularly near the taper. The printed outlines include walls or coamings of uncertain thickness.

[Bob Read’s hatch study, p. 8](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Hatches.pdf#page=8) gives 9 ft across and 6½ ft fore and aft. He identifies the forward and inboard edges on B as adjoining the deckhouse. [Study 11](sprint11.md) follows that orientation. On the court exhibit the port B outline measures approximately 2.33 m **along** by 2.02 m **across**. The C port outline gives 2.69 by 2.22 m. Both D outlines and the stores drawings also run longer fore and aft. The trial exchanges the two dimensions to test that discrepancy. A hatch cover and the outline of its surrounding trunk may differ. A yard dimension or independent photograph should settle the orientation before alteration.

| Proposed projection | Clearance forward of N | E through aisles intersected | E, F and G fitted rooms intersected |
| --- | ---: | ---: | ---: |
| Existing upper mouth continued straight down | −257 mm | 2 | 0 |
| Median with Read’s orientation | 498 mm | 1 | 7 |
| Median with exchanged dimensions | 117 mm | 1 | 7 |
| Trial at 1.50 m and 8.65 m, exchanged | 128 mm | 0 | 7 |

The trial uses the court exhibit for the transverse centre. The inner edge at 7.6594 m clears the starboard passage edge by just 139 mm before any lining. Its forward face at 174.7528 m reaches 940 mm into the B smoking room envelope and 1.277 m into the D saloon envelope. Refit the smoking room returns, library corners, saloon ends, two E cabins, four F rooms and the G fruit store together. Check furniture, doors and deck openings independently. The overlay tests rectangular reservations and the clear opening only. It does not test beams or certify a usable trunk.

## Keep refrigerator access independent

The [lateral door table](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) lists N on the orlop at 4 ft to port, 5 ft 3 in high by 3 ft wide. The table distinguishes estimates by typography. Use these dimensions as a **trial** until checked against a yard plan. At x −1.2192 m the entire projected opening was inside the former ±4 m generator casing reserve on the forward side. No. 5 has an aisle on the other side. The lining begins at 178.2104 m, 586 mm aft of N. [Study 519](sprint519.md) traced the shoulder and established a forward approach to X174. This access is distinct from both the overhead hatch and the [after tunnel escape](sprint315.md).

Run `node viewer/check-321.mjs` from the repository root. It prints the outline registration in millimetres and compares each trial against room and aisle envelopes. Six return walks from the two aisles at three speeds reach COLD321. The original 135 rays met the closed lining. The revised test checks that the cut clears those 135 sight lines, retains both skins beside and above the opening and blocks passage when the door is closed.

**Source check.** The mirror linked in study 11 returned HTTP 404 on 18 December 2026. Studies 318 and 321 use the [author’s index](https://titanic-cad-plans.website/research-articles/) and its 15-page PDF, checked by direct download (HTTP 200). Page 8 gives the No. 4 dimensions.
