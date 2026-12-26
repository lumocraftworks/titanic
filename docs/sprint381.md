# D037 · A ladder footprint between the turbine steam branches

![D037 trial envelope, machinery and obstructions](plan-381.svg)

The [D Deck comparative plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) and [section 51](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/51-SectionThroughTurbineRoom.jpg) locate the flat. [Carey, §5.2](https://www.ssrichardmontgomery.com/download/Starting-RMS-Titanic-Rev-21.pdf#page=15) describes a climb from the turbine room. The [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) and [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) stair marks forward of L remain in the reciprocating compartment. See [study 377](sprint377.md) for registration. A route would need evidence for the ladder flights, intermediate platforms, cutout and upper landing.

## What else obstructs the approach?

Extend the [previous grid](sprint377.md) down to 80 mm above the turbine floor plates and up to 1.98 m above D. All 406 vertical rays meet the model's F cap. Discount just the faces of that plate and 142 still hit the [change valve assemblies](sprint68.md), 29 hit the first transverse beam, and 14 hit both. The union of all remaining mesh obstructions covers 157 samples. The other 249 may still be outside walkable bounds.

A more promising test covers 700 × 800 mm on centre at station 143.30 m. All 255 samples at 50 mm pitch have floor support, an accessible base and no additional vertical obstruction beyond the cap. The beam at 141.0484 + 9 × 0.3048 = 143.7916 m is 180 mm wide. That leaves **1.6 mm nominally** between the trial and its forward edge. This is too close to treat as real clearance. The beam also separates the trial from the screen 360 mm farther aft than the trial edge. The 13.81 m rise is the full height under investigation, not a proposed single ladder. No plate was cut and no pantry access was assumed.

## Machinery fitted in Blender

* The [electrical account](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) distinguishes the two auxiliary 30 kW sets from the four main dynamos. Retain the 9 and 12 inch bores and the [previous placement](sprint377.md). Fit each cylinder cover with studs and each crankcase inspection plate with a raised centre and fasteners. Bring paired outboard leads from a covered box to a bed cleat and deck glands. Their routing, number, diameter, terminals and fastening pattern are estimates. The main generator cable sizes and pole counts do not establish auxiliary details. The leads end at the deck.
* The [propelling machinery account](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) describes rectangular welded steel eduction pipes. [Workshop photograph 58](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/58-TurbineCasing-500.jpg) shows a ribbed rectangular opening alongside the casing. Follow the four existing [study 100 branches](sprint100.md) with side ribs, paired ribs across the bend and studded lower flanges. Their positions, rib depths and fastener counts are fitted comparisons. The photo cannot establish the exact installed joints on Titanic.

## Other crossings

At D059 the [existing ladder](../exterior/peaks52.py) runs vertically at x +0.49 m before the step to x −0.55 m on C. The 600 mm square around each point has E support. Only the offset landing has C flooring. Neither has a D slab. X1066 strikes the enclosure at station 216.02 m. Keep X202 and X203 as review marks. Compare the [stern study](sprint370.md) and [Payne on the steering gear](https://www.encyclopedia-titanica.org/community/attachments/titanics-steering-engines-pdf.41805/#page=1). The [port return](https://rmstitanic.app/explore/?start=PEAK370P) remains accessible from the passenger stairs.

At X183 and X184 the shared D point (128 m, 5 m starboard) falls forward of L. X190 (114 m, 6 m port) is distinct from the steward stair. All three marks meet intact D deck plating. Keep the [service proposals](spaces/d372.csv) separate from the emergency flat study.

Run `node viewer/check-381.mjs` after export for 114 machinery probes, both clearance grids, 15 beam contacts, 98 shaft sections and six service marks. Checks 372 and 377 cover the generating flat, centre aisle and earlier access tests. These static mesh samples cannot validate a continuous climb.
