# A second way around the mail stair

[Stand in the mail hold](https://rmstitanic.app/explore/?start=MAIL617). Look for an **F** on the light label ahead. A letter sack with this mark carried a packet of registered mail. Sit down and the gathered canvas fills the view below the tag.

Turn right and walk aft past the stair casing. Turn to port behind it, cross into the parcel area and turn forward to reach the [baggage door](https://rmstitanic.app/explore/?start=PARCEL530). The previous route passed in front of the stair. Both walks use the same centreline door. The [specie room](sprint612.md) still has a separate inspection.

![Orlop plan looking at the two working routes around the stair and a diagram of a sealed letter sack with a registration mark](plan-617.svg)

## Which route can we substantiate?

[Fourth Officer Joseph Boxhall, Q15374–15377](https://www.titanicinquiry.org/BOTInq/BOTInq13Boxhall01.php), located the hold below G Deck. He saw water rising up the ladder and bags afloat. The [National Postal Museum](https://postalmuseum.si.edu/exhibition/fire-ice-hindenburg-and-titanic-exhibition-ice-the-titanic-disaster/titanic%E2%80%99s-mail-clerks) describes the canvas bags seen during the wreck exploration and reports 3,364 bags embarked. Neither account locates individual bags before flooding.

[Plate V of the 1911 joint plan](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) shows one mail space on the starboard side. In the [518 crop](sprint518.md) the stair lies between columns 398 and 301. With C at column 755 and D at 160, the [51 ft calibration](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) puts its ends at stations 15.96 and 18.49 m. The line from the mail stair to the centreline has no transverse division drawn behind the flight. The drawing supports an open floor here. It cannot establish the route through the cargo on a particular day.

The fitted stair ends at 18.34 m with 60 mm of casing. Its aft return crosses the internal survey boundary at station **19.94 m**, 1.54 m behind the casing and 1.88 m ahead of the after lining. The [forward return](sprint530.md) crosses at **14.92 m**. Both crossings lie 4.02 m to starboard and are recorded under X1861. The model adds a second surveyed approach using the existing floor. The physical gate is X1085 between the baggage and mail rooms.

No new threshold can be placed at the forward end of the hold. The [inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) assigns several spaces to No. 3 hatch, without specifying how a person crossed its [raised rim](sprint594.md). X292 remains a door proposal.

## What the sacks show

[Article XXIV, paragraphs 2–5 of the 1906 postal regulations](https://dheller.org/Timeline-files/US-Statutes/v35/treaties/UPU-Regulations-1906.pdf#page=30) calls for sea mail to be sealed with wax or lead and labelled. A label could be made of linen, leather, parchment or paper mounted on a block. The regulations identify the **F** mark and set 40 kg as a maximum per sack. They give no dimensions here.

The [fitted sample](../exterior/mail617.py) shows gathered mouths, ties, seal discs and block labels. One label illustrates the F convention. Office names, addresses and individual loads are left unspecified. Seventeen bags illustrate handling space. The ranks and the single marked bag are reconstruction choices. No claim is made for the distribution or proportion of registered mail on Titanic.

For an adjustable size, compare the No. 2 canvas specification in the [US Post Office notice published in *The Republic*, 30 January 1851](https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_dragon_ver01/data/sn82014434/00415661393/1851013001/0140.pdf#page=1) with a [mid-20th-century domestic sack](https://postalmuseum.si.edu/object/npm_2004.2004.25). The earlier notice gives a 48 in circumference. The later sack measures 24 in wide laid flat. These two US examples suggest a trial diameter of about 0.39 m when filled round. Neither identifies the actual bag pattern used on Titanic.

## Repeating the checks

[Check 617](../viewer/check-617.mjs) tests the labels, canvas profiles, both eye heights, four support corners and an unobstructed 420 mm wide, 1.82 m high walking envelope. It repeats both walks at 1×, 3× and 6× with 20, 30 and 60 frames per second. The clear lane between the two reserved rows is 2.20 m wide. Guided checks start with the baggage door shut and connect both G Deck landings in each direction.

Run `node viewer/check-617.mjs --geometry617` on the exported meshes. Repeat without the option after registration to check both marker samples, the main graph and the remaining separation from the specie room. Repeat checks 518, 529, 530, 577, 589, 594 and 612 around the hold.
