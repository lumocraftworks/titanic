# Study 569 · The fan store beside the turbine casing

[Stand in the recess facing the fan store](https://rmstitanic.app/explore/?start=FAN569). Open the door and step inside. Return by the same door. The fan store is a small room off E Deck’s working passage. **Neither plan shows a way through it to the electrical store.**

The distinction matters for the [turbine ladder](sprint565.md). A person climbing from below can reach the electrical store in the model. The nearby door symbol on the working alley belongs to the next room aft. It cannot establish how the crew got from the ladder to the alley.

![Two plan readings and the fitted fan store, showing the offset of the working passage and the closed partition beside the electrical store](plan-569.svg)

## Reading the two drawings

Both drawings have the bow to the right and port above. Stations increase aft from the forecastle break. The transverse measurements below are distances to port from the centreline.

| Feature | 1911 Plate IV | Comparative E plan | Model |
|---|---:|---:|---:|
| Forward partition | 149.17 m | 149.23–149.36 m | 149.43 m |
| Aft partition | 151.02 m | 151.30 m | 151.25 m |
| Alley door centre | 149.76 m | 150.01 m | 150.06 m |
| Distance between end walls, measured on their axes | 1.85 m | 1.95–2.08 m | 1.82 m |

**Plate IV.** On the [1911 Shipbuilder scan](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up), 11,120 × 5,600 pixels, crop 1,050 × 540 from (2830, 4550). All readings here start at the top left of that crop. Use the [57 ft between L and M](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) at columns 914 and 238. For each pixel to the left of L add 17.3736 ÷ 676 metres to station 141.0484 m. The fan store lies between columns 526 and 598. Its swing projects into the alley at columns 563–587. Measuring up from centreline row 268 to rows 217 and 158 gives about 1.31 and 2.83 m to port. The adjacent sanitary compartments are inboard of the store.

**Comparative plan.** On the [E Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) use the native 2,055 × 266 pixel plan image, PDF object 11. Bulkheads K and L lie near columns 827 and 665. Divide the 21.0312 m interval by 162 to get about 130 mm per pixel. The fan store spans columns 586 to 601 or 602. Its swing appears around column 596, rows 99–102. The separate paired mark around column 629 is farther forward, beside the turbine casing at about 145.72 m. [Study 539](sprint539.md) explains why that mark remains unresolved.

These are comparisons from the Olympic class. The sheets may share source artwork and the [publisher notes differences between the ships](https://titanicverein.ch/titanic/bauplane-olympic-titanic/). The table gives reproducible readings. A few pixels of uncertainty at this scale can move a partition by several tenths of a metre. The width of a printed swing gives no reliable measure of the clear opening.

## What the witnesses establish

In [Thomas Ranger’s examination, questions 3989–91](https://www.titanicinquiry.org/BOTInq/BOTInq05Ranger01.php), the Attorney-General asks about the fan store and identifies the electrical store aft of the turbine casing. Ranger places his work beneath the emergency dynamo. His later evidence at 4022–29 distinguishes fan rooms on F Deck and fans in the dummy funnel. It gives no inventory for this E Deck store. Its contents remain open.

[Frederick Scott, 5718–21](https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php), describes reaching the working alley from the turbine room. [Edward Wilding, 19921–23](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), describes ladders at the base of the after funnel. Neither identifies a route through the fan store. The fitted exit X1213 from the electrical store remains conjectural. A Titanic drawing showing all three partitions and the port landing would help locate the actual exit.

## The fitted recess

R36-371 occupies a 1.82 × 1.49 m bay. Taking the Plate IV position literally would put the forward wall about 18 cm inside the existing electrical store. The fitted forward wall meets the passage turn just beyond that store. The new X1864 leaf opens out toward the alley. Its 765 mm width, hinge and fittings are estimates.

The [working passage sits too far outboard here](sprint180.md). Its present inboard lining is 4.4846 m to port. The model keeps the store entrance 2.80 m to port and bridges the difference with a **1.68 m recess**. The recess is a modeling choice. It preserves the full passage width and the existing doors while leaving room for a future realignment. No opening has been cut through the partition shared with the electrical store.

## Verification

Run `node viewer/check-569.mjs` on the regenerated export and route graph. Check the outward swing, approach from the alley, closed returns, clearance inside the room and the connection to the main walking network. Repeat checks 29, 36, 50, 51, 97, 101, 180, 532, 539 and 565. The combined export passed nine round trips at 1×, 3× and 6× across 20, 30 and 60 Hz. Those trips took 1,593 movement steps. The detailed pass checked 106 floor and headroom positions and 848 body probes. The survey connects two points inside the fan store to the main walk. The only way back crosses the same threshold.
