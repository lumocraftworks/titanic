# Eight third-class cabins beside the G Deck stair

[Stand at the foot of the single stair](https://rmstitanic.app/explore/?start=GCORE472). Walk towards port. Four doors lead into the forward row of cabins. Turn left at the end of the passage, then left again to reach the opposite row beside No. 2 hatch. You can return to the stair without going through a cabin.

![Two rows of four cabins connected by a port aisle and the starboard stair landing. The end cabins have paired stacks and each middle cabin has a single stack.](plan-472.svg)

## Reading the eight rooms

The [British inquiry’s accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places **26 rooms for 106 passengers** between the firemen’s quarters and the compartment containing the baggage room and racquets court. Its D Deck description identifies a single flight to G on the starboard side. The [comparative G Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) shows open berths here, in conflict with the room count.

The [Titanic panel in Paul Lee’s comparison](https://paullee.com/titanic/g_deck_comp.jpg) shows a central group of eight rooms between the stair and the port aisle. Two rows of four have doors opening onto opposite passages. Reading the [berth symbols](https://www.encyclopedia-titanica.org/deck-plan-key.html) from port to starboard gives four, two, two and four places per row. [Lee’s discussion](https://paullee.com/titanic/switch.php) provides context for the changed layout. The small reproduction leaves the cabin numbers and the purpose of several paired squares unclear.

## Fitting the drawing

Use the right panel of the 750 × 370 comparison, bow right and port above. As in [study 176](sprint176.md), measure from the centre of No. 2 at column 614.5 and row 205. The 5.0292 × 6.096 m projected opening spans approximately 65 × 79 pixels. Two pixels correspond to about 0.15 m. The coloured annotation is excluded from the measurements.

| Control in the image | Reading in metres | Model wall axes in metres |
| --- | --- | --- |
| Forward wall, shared wall, aft wall at columns 707, 680, 656 | −4.47, −2.38, −0.52 | −4.98, −2.88, −0.78 |
| Port through starboard at rows 160, 184, 205, 224, 248 | −3.47, −1.62, 0, 1.47, 3.32 | −4.17, −1.97, −0.44, 1.09, 3.29 |

Two 1.95 m berth stacks end to end would need at least 4.048 m between outer wall axes once the 74 mm partitions are included. The drawing suggests only about 3.95 m. We used two 2.10 m runs, retaining the [existing crossing](sprint468.md) ahead of the hatch.

The port end room appears about 1.85 m wide. Using the [study 474](sprint474.md) bed frames would leave just 0.55 m between the two stacks there. To fit the beds and working doors, the model holds the stair wall fixed and extends the group about 0.70 m farther to port. The middle divider consequently lies 0.44 m to port of centre. **These are fitted dimensions.** The hinge positions and 706 mm clear width of the port aisle also remain estimates.

In the first trial the 680 mm openings left too little room for someone to pass the hinge hardware. At the forward port doorway, the exported hinge and trim intruded into the tested walking envelope 210 mm off the centreline. We widened all eight openings to 710 mm, giving 675 mm leaves. The nearest fully open hardware now clears that envelope by just 6 mm. This is a clearance adjustment to the reconstruction. The drawing cannot distinguish a 30 mm change.

The forward passage now reaches the stair landing through a 1.10 m opening. G079 records the passage and G080–G087 record the cabins. The numbers on the diagram refer to R36-339 through R36-346 in the [fitted room schedule](spaces/rooms36.csv).

## What remains

The eight rooms add 24 places. With the existing six trial cabins beside the hatch, the model has **14 rooms and 40 places** here. The arithmetic remainder is 12 rooms and 66 places. Assigning all of them to the empty forward end would ignore the side branches.

The panel appears to show eight room groups beside the hatch, eight in the central group, three to port and one by the stair, and six farther forward. That gives 26 groups. The existing hatch-side trial represents only six of the apparent eight and uses different divisions. Several occupancy figures are too blurred to reconcile the 106 places independently. The next comparison should address these branches before assigning more berths.

## Verification

Run `node viewer/check-472.mjs` after export. The eight doors passed 32 targeting checks from both sides at seated and standing height. The test walks each cabin and the circuit with doors opened individually and together, in both directions at three speeds and three frame rates. All 324 walks passed. The exported floor and 6,075 clearance rays were checked on three offset lines. A further 1,776 rays cover the sides of the walking envelope at 10 mm height intervals. The open leaves and trim are also checked vertex by vertex against the same limit. [Study 474](sprint474.md) separately checks moving leaves against the actual berth fittings.
