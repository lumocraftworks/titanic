# Study 530 · Between baggage and mail at No. 3 hold

[Study 617](sprint617.md) traces an additional return around the after end of the stair and fits a sample of the mail beside that lane.

**Later finding.** [Study 556](sprint556.md) identifies a likely single swing from the specie room into the forward end of the hatch, separate from the working centreline door.

[Face the centreline door from the port baggage room](https://rmstitanic.app/explore/?start=MAIL530). Open it and walk across into the mail room. Turn left and walk forward to get around the stair casing, then right to the foot of the [flight to the sea post office](sprint518.md). The other way up is the [port baggage stair](sprint529.md).

![Plan of the walk between the port and starboard stairs and detail of the forward hinge opening into mail](plan-530.svg)

## Reading the door swing

The [British inquiry’s accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) associates No. 3 hatch with passenger baggage, mails, specie and parcels. The [compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) places luggage and mails together between Orlop and G. The doorway itself comes from [The Shipbuilder, June 1911, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up). This is a joint Olympic and Titanic arrangement. The final hardware aboard Titanic remains unknown.

On the 10,940 × 5,600 scan, take a 690 × 526 crop at (8060, 3338). The bow points right and port is above. The centreline runs near row 243. Bulkheads C and D at columns 625 and 30 give the station in metres as 6.6316 + (625 − column) × 15.5448 / 595. The swing between columns 195 and 237 lies on the mail side. Its midpoint gives **17.32 m** and the hinge appears forward. Three pixels amount to about 78 mm, before any drawing or registration error.

[Start inside the mail room](https://rmstitanic.app/explore/?start=PARCEL530) for the reverse crossing. Door X1085 moves from the old estimated point 4 m to port at station 14.404 m to the centreline. The mail room includes both the bag and parcel area (Orlop005) and the handling area by the stairs (Orlop007). At station 14.92 m the route crosses X1861, an open survey boundary 4.02 m to starboard. No partition appears there on the drawing. The outline around the bunker hatch farther forward is separate. Its drawn centre projects to about 11.16 m against the present 9.30 m hatch axis. That discrepancy and the entrance to the specie room remain open.

## Fitted dimensions and checks

The new floor extends from 3.34 m to port to 4.02 m to starboard between stations 13.42 and 21.88 m. The ceiling steps down from 2.20 to 2.05 m. The 70 mm floor plate leaves only 20 mm above the cargo roof. The [damage report](https://titanicinquiry.org/BOTInq/BOTReport/botRepGradEff.php) gives 24 ft above keel for the mail floor. With the modeled keel at −24.424 m, that puts the historical reference at −17.109 m. The fitted floor at −16.300 m remains **0.809 m high**. Resolving this requires checking the cargo and stair heights together.

The opening measures 1.00 m between jambs, 0.92 m between stops and 1.945 m under the head stop. The leaf is 0.94 m wide. Its straps, pins, pulls, pivot and full swing are fitted details. The drawing gives no precise clear width.

Run `node viewer/check-530.mjs` after export and route generation. The test exercises 54 crossings of the door and 18 complete trips between the two G Deck landings, in both directions at 1×, 3× and 6× and 20, 30 and 60 Hz. It checks 169 positions of the moving leaf, 20 guided or approach cases and 258 section samples at the floor, ceiling and joins. Repeat `node viewer/check-518.mjs` for the openings on both sides of the stair casing and the existing postal flights.
