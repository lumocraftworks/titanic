# Sprint 47 · D Deck crew and service spaces

## Forward watches

From **WATCH**, cross either way to the foot of the mess stair. Face forward beside No. 1 and open the door. Keep inboard for the bunks or turn outboard immediately and face aft for the washroom. Retrace to the landing to reach C Deck or descend a [spiral](sprint37.md). There is no through passage into the third-class promenade.

**Documented.** The [British inquiry, accommodation, D Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) counts 108 firemen in two watches, with sanitary accommodation aft on both sides. Forward D–C height is 9 ft (2.7432 m). The planning layer now uses the walking level of −5.4864 m before sheer, converging to the general D datum of −5.9436 m at the well break. The transition length is inferred. [Hendrickson, questions 4859–4866](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php) supports the separate spiral route to work.

**Comparative.** On the [D Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf), bow right, inspect the spiral heads and No. 1 hatch near columns 5660–5890 at 6500 px width. The centre division separates two groups of 54. Register the paired entrances against the [existing mess stair landings](sprint45.md) and the transverse wall at the aft end of No. 1. Keep the crew wash facilities outboard. The public promenade wall stays closed.

**Fitted geometry.** Stations in metres aft of the forecastle break. D071 groups the common landing and spiral heads. D072 reserves the hatch trunk. X1483–1484 open at −11.72, offsets ±3.36. X1054–1055 move from the promenade wall to ±6.63 on the same bulkhead. D002–003 extend to −26.80. Their bounding boxes include the reserved trunk, which takes precedence in the model. D001 beyond it is still a reservation. Do not infer a way through the forepeak.

Each side has 23 transverse and four longitudinal two-tier racks. The 1.94 × 0.74 m footprints, tiers, bedding, ladder details, four basins per side, tap and drain arrangement and door swings are a capacity study. Neither reference fixes these details. The stepped lining follows measured clearances inside the modeled hull. The sanitary spaces still need evidence for partitions and WC fittings.

**Verification.** After exporting the outfit, run `node viewer/check-routes.mjs --survey`, regenerate the atlas and run `python3 plan/paths37.py`. Run `node viewer/check-47.mjs` for closed and open doors, the 5 cm approach grid to every rack, both directions at 1×, 3× and 6× and graph connections to the well. Run `node viewer/check-45.mjs` for the mess stair approaches. The grid checks walking clearance. It cannot establish historical bunk placement.
