# Six cabins immediately abaft bulkhead B

[Start in the forward passage on G Deck](https://rmstitanic.app/explore/?start=GCAB476). The port end room has two stacks of bunks running forward and a third across the end. Follow the passage to starboard. The last door opens off the stair landing, which still reaches the sidelight in its outer corner.

![The six bays face the passage and landing. Each end room has three berth stacks. The dashed line shows the former landing wall.](plan-476.svg)

## What can be read

The [British inquiry’s accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives 26 rooms for 106 people in the compartment between the crew quarters and the baggage room. The [comparative G Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) shows open berths. It cannot settle the partitions.

The right panel of [Paul Lee’s comparison](https://paullee.com/titanic/g_deck_comp.jpg) shows six enclosed groups against the forward division. Their door marks face aft. Reading the [2B symbols](https://www.encyclopedia-titanica.org/deck-plan-key.html) as pairs of berths suggests **6, 4, 2, 2, 4 and 6 places** from port to starboard. The [comparison and its context](https://paullee.com/titanic/switch.php) support trying this arrangement. Original cabin numbers, exact door positions and the smaller fitting symbols remain uncertain.

## Why the location is provisional

Use the 750 × 370 comparison, bow right. Inspect columns 708–749 and rows 105–304. In the [No. 2 hatch registration](sprint176.md), station in metres is 2.69 + (614.5 − column) × 5.0292 / 65. An independent check spreads the distance between the model’s C and B bulkheads across columns 582–745.

| Control | From No. 2 hatch | From B and C | Model |
| --- | ---: | ---: | ---: |
| B division near column 745 | −7.41 m | −8.91 m | −8.9132 m |
| Inner cabin fronts near 721 | −5.55 m | −6.62 m | −6.08 m |
| Outer returns near 716 | −5.16 m | −6.15 m | −6.08 m |

The hatch registration puts B **about 1.5 m aft** of the current bulkhead. We retained the bulkhead and the [central passage](sprint472.md). The six rooms fit between wall axes at −8.84 and −6.08 m. This leaves 73 mm from the forward wall axis to B. The common doorway line simplifies the apparent steps near the ends of the original row.

Transversely, rows 159, 184, 205, 225 and 249 suggest offsets near −3.55, −1.62, 0, 1.54 and 3.40 m. The [eight cabins across the passage](sprint472.md) already use −4.17, −1.97, −0.44, 1.09 and 3.29 m. Reusing those offsets keeps the working doors clear of the beds. These divisions and the 710 mm door openings are fitted estimates.

## Keeping the stair and its light

The old landing wall at −6.46 m left only 2.38 m between wall axes. A 1.95 m longitudinal berth and a 0.59 m transverse berth need at least 2.54 m before allowing for partitions. We moved the inboard 2.63 m of wall aft by 380 mm, keeping the flight in place. The outer 1.08 m of landing keeps its former limit and [light 121](sprint477.md). See [study 478](sprint478.md) for the proposed berth frames and door swings.

The model now has **20 rooms and 64 places** in this compartment. Subtracting from the report leaves six rooms and 42 places, an average of seven per room. That is a reason to revisit the earlier hatch-side bays. The [current six-room trial](sprint176.md) occupies an area where the comparison suggests eight groups. Assigning seven berths to each remaining room would assume those earlier divisions and capacities were correct.

## Verification

Run `node viewer/check-476.mjs`. The register matches G088–G093 to R36-347–352 and the six moving doors. The test covers both approaches to the stair, the outer return and the route around the central cabins. It passed 270 walks at three speeds and three frame rates, 24 door targeting checks, and 3,990 clearance rays. The nearest fully open leaf hardware clears the tested 420 mm walking envelope by about 6 mm.
