# Study 221 · Two baths behind C-9 and C-10

## The strip is on the wrong side of the bath door

In [Titanic exhibit 14b](https://catalog.archives.gov/id/5722336), use the [scan](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) and the two [study 207 crops](sprint207.md), bow right. Resize the C-9 crop to 470 × 596 and the C-10 crop to 465 × 719. Coordinates below are approximate columns on these enlarged crops, increasing forward. The sanitary rooms are labeled Bath & WC. The inner bedrooms each project outboard behind the neighboring bedroom.

| Side | Forward wall | Bath face | Sloping wall ends, inboard then outboard | Implied depth of the outboard return |
| --- | ---: | ---: | ---: | ---: |
| Starboard, C-9 beside C-11 | 412 | 153 | 241, 199 | 1.17 to 0.61 m |
| Port, C-10 beside C-12 | 418 | 167 | 264, 224 | 1.33 to 0.78 m |

Hold the model's 3.43 m inner cabin length as a trial. Multiply each sloping wall column minus the bath column by 3.43 divided by the span between the forward and bath walls. The results constrain proportions only. Compare [figure 106](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/94b-PlanOfStateroomsOnCDeck-ForwardOfGrandEntrance.jpg), where the arrangement behind C-11 is more regular. Do not straighten the Titanic strokes to match this comparative plan.

With this registration the bath face would be at station 22.96 m. In the model it lies at 24.00 m and a 1.04 m passage separates the cabins and baths. The plan shows the swing into each bath, apparently directly from the inner bedroom. A straight move of the existing opening would intersect the [aft washstand](sprint214.md). The inboard end of the C-12 slope would approach station 21.63 m, only 30 mm past the bed end before allowing for partition thickness. Its secondary stroke and the routes into C-14 and C-15 remain unresolved. Keep the modeled branches for inspection, with X437 serving C093 from C096 and X438 serving C135 from C138. These are provisional approaches. Do not count an additional private connection.

## A supported correction inside each reservation

The plan establishes a WC in each room. It gives no manufacturer or tank elevation. At 0a3c88a the seat was a solid disk and the cistern had no visible support. Both fixtures face port. The exposed face of the backing wall is 430 mm behind the fixture centre. The old tank ended at 333 mm, leaving 97 mm of air.

Keep the fitted WC positions, 570 × 760 mm footprints, 456 mm seat height and existing low tanks. Fit a hollow pan, a pierced oval seat, hinge, drain, short flush pipe and two triangular brackets under the cistern. The 3 mm bracket overlap with the wall is a modeling allowance. The bowl profile and mechanical details are inferred, following the provisional [E Deck fixture study](sprint163.md). Neither supply nor soil pipe routing is established.

Inspect the starboard WC from x 7.95 m at station 25.50 m, yaw 0.795 and pitch −0.57. Repeat on port at x −7.915 and station 25.48. Run `node viewer/check-221.mjs` for the exported rims, openings, outlets, lids and bracket seats, and both door arcs and returns at 1×, 3× and 6×. Retain checks 67, 207 and 214 for adjoining fittings.

The rebuilt export passed 54 fixture probes, twelve crossing legs and checks 67, 207, 214 and 220. These establish model clearances and fixture placement only.

![Starboard bath and WC 15](views/review224/224-WC221.jpg)
