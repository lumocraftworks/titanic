# Following the mail room forward to C

[Study 585](sprint585.md) fits the tank below this approach and the lower cover beyond it. The closed starboard lining and the entire mail route remain in place.

[Descend from the G Deck post office](https://rmstitanic.app/explore/?start=MAIL518). At the bottom, keep walking forward. The room continues past the side of No. 3 hatch to the wall at bulkhead C. Return aft on the outboard side or use the [existing baggage door](https://rmstitanic.app/explore/?start=PARCEL530) behind the hatch.

![Forward mail room with the lower stair landing, covered hatch and specie room](plan-577.svg)

## Identifying the false partitions

[Fourth Officer Joseph Boxhall, British inquiry 15372–15377](https://www.titanicinquiry.org/BOTInq/BOTInq13Boxhall01.php), describes the ladder and mail space below G. The [compartment schedule](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) places mail and luggage in this part of the ship. The extent of the room comes from [The Shipbuilder, June 1911, Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up), a joint Olympic and Titanic drawing.

Take the [study 556](sprint556.md) crop, 690 × 526 from (8060, 3338) in the 10,940 × 5,600 scan. The bow is right. C and D at columns 625 and 30 span 51 ft. Each pixel along the ship represents about 26.1 mm. The bottom edge of the hatch and the edge of the specie room line up near row 355. The mail stair is farther down at rows 404–458. On the starboard side the room continues uninterrupted to C. No transverse line crosses the mail space near column 436, where the [first inspection fit](sprint518.md) stopped at station 11.58 m. Nor is there a partition along the line 4.02 m from centre, roughly row 396, between the hatch and stair. That line came from the earlier atlas division between handling and storage.

## What the route now reaches

The floor starts at station 6.72 m, 88 mm aft of the model C datum. Its new inboard edge follows the 3.048 m half width of the hatch. Scaling the plan across the ship gives about 2.93 m from the centreline to the wall. A five-pixel allowance alone is 0.13 m. The 60 mm lining projects into the mail room. The 2.20 m ceiling and level −16.30 m plate continue the existing fit. A short step in the outboard lining reduces the offset from 8.80 m to 8.40 m, matching the port baggage allowance and avoiding the narrowing hull. The wider 8.80 m trial crossed the hull at the new forward edge. At the underside of the plate, the smallest of 93 sampled horizontal clearances along the 8.40 m lining is 227 mm. These are model dimensions.

Two rectangles add 27.80 m² of gross floor. The first is 4.86 × 5.352 m beside C. The second measures 1.84 × 0.972 m along the hatch, ending at the [centreline return](sprint530.md). The distinction between mail functions remains useful for the atlas. The starboard side of the hatch stays physically closed. The [door trials](sprint568.md) and X292 proposal do not establish a walkable platform inside the hatch or an entrance to the specie room from the mail side. All 100 mail-route samples now connect to the main walk, up from 52 in [study 568](sprint568.md). The 48 additional samples are within an existing room. The number of accessible compartments stays the same.

Run `node viewer/check-577.mjs` after export and registration. It follows the F and G flights and the new return both ways at three speeds and three frame rates, tests 4,802 floor and ceiling positions and 333 points on the closed lining, and checks the route against the main walking graph. Repeat checks 36, 518, 530, 556 and 568 to verify the adjoining rooms and the closed hatch.
