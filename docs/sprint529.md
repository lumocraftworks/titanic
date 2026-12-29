# Study 529 · Port baggage stair below G Deck

[Study 589](sprint589.md) extends the port baggage room ahead of No. 3 hatch. The stair and both landings remain in place.

[Start at the head of the baggage stair](https://rmstitanic.app/explore/?start=BAG529). Walk toward starboard to descend. At the foot, turn aft to reach the [door to the mail room](sprint530.md). To return to G Deck, climb toward port, turn forward at the rack and go inboard through the baggage room door.

![G Deck plan comparing the court return and the stair symbol on Plate V, with a section through the fitted baggage stair above No. 3 cargo](plan-529.svg)

## Where the evidence places the stair

The [British inquiry report on flooding](https://titanicinquiry.org/BOTInq/BOTReport/botRepGradEff.php) identifies a port stair from G Deck to the first-class baggage room immediately below on the Orlop. It records water in that room 25 minutes after the collision. The [compartment schedule](https://titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) places luggage and mail above the lower hold. This establishes the side and the two decks. The direction of descent, location within the room and stair dimensions remain open.

The [1911 Shipbuilder drawing, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) covers both Olympic and Titanic. On G Deck a stair symbol lies at the aft edge of first-class baggage. The Orlop drawing shows first- and second-class baggage to port. It lacks an unmistakable matching mark below the G symbol. The [F Deck plan](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) also shows stairs on the port side of the court. A stair seen on G alone could serve F.

To reproduce the comparison, use the [study 518 crop](sprint518.md) starting at (7930, 1760) on the 10,940 × 5,600 scan, bow right. On G, bulkheads C and D fall at columns 794 and 197. The centreline is near row 549. Convert a column to model station in metres with `6.6316 + (794 − column) × 15.5448 / 597`. The mark at columns 486–581 and rows 326–368 spans stations 12.18–14.65 m, centred about 5.26 m to port. Three pixels represent about 78 mm. That reading uncertainty is much smaller than the conflict with the present model.

## How the fit keeps both routes open

The existing court return to F occupies stations 10.48–13.36 m, centred 5.70 m to port. Placing a second opening at the projected mark would cut that stair. X1860 therefore descends across the [modeled G baggage room](sprint162.md) at station 9.64 m, **3.77 m forward** of the comparative mark’s centre. This choice keeps the alley door, both racks and the court route in place. A Titanic-specific section showing the baggage stair and the upper court stair together would justify a new fit.

| Feature | Fitted measurement |
| --- | --- |
| G007 to Orlop004 | From 6.69 to 4.72 m port of centreline |
| Landing beside the rack | 0.76 m between head and rack envelope |
| Deck opening | 2.06 × 0.96 m |
| Treads | 0.84 m wide, 141 mm going |
| Rise | 14 steps of about 194 mm over 2.714 m |
| G Deck at the head | −13.586 m |
| Orlop floor | −16.300 m, shared with the mail room |

The port inspection area covers part of the hold. The service opening to the specie room remains unresolved. The baggage stair does not enter the cargo space.

## A height question for the whole compartment

The inquiry gives **24 ft above the keel** for the mail floor. Using the model keel at −24.4242 m gives −17.109 m. The shared mail and baggage floor sits 809 mm higher. Its 70 mm plate leaves 20 mm above the modeled cargo roof at −16.390 m. Lowering this floor alone would put it inside cargo. Check the keel reference, roof and both Orlop floors together before moving either flight. The stated 24 ft refers specifically to mail.

The same inquiry’s [ship description](https://titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) gives another check. At bulkhead D it places G Deck roughly at the 34 ft 7 in waterline, with about 8 ft between G and Orlop. Subtraction gives 26 ft 7 in above the keel, or −16.322 m on the model datum. That is within 22 mm of the current floor, but both inputs are approximate and the bulkhead is aft of the mail stair. Without a measured section tying both locations to one datum, the two accounts leave the exact height open.

## Inspection

`node viewer/check-529.mjs --geometry529` passed 72 walks at 1×, 3× and 6×, both ways at 20, 30 and 60 Hz. The exported flight had at least 2.198 m overhead across 1,963 rays after excluding the lowest 215 mm for steps and nosings. A further 216 sections checked the lower walking lane, floor underside and separate cargo roof. Run without the flag to check the route graph and X1860 endpoints.

`node viewer/check-162.mjs` passed 7,244 probes across four G rooms and 12 return walks. The floor grid checks for the stair opening inside the new well and retains the deck support check elsewhere.

## Looking out from the landing

The new stair occupies the old seated test point for [port light 214](sprint469.md). We moved the eye 0.66 m outboard and 10 mm aft to x −6.76 m at station 9.81 m. The seated sightline now clears 24 of the 201 vertical samples through the pane, down from 68. The eye stands over the landing and looks past the baggage racks. The glass and hull opening stayed in place. Both doors were tested open and shut.
