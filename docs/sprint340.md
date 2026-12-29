# Study 340 · Walk under No. 6 to inspect the after peak

[Study 609](sprint609.md) replaces the former 686 mm centre shaft with the published line and tail diameters. The earlier measurements below are retained for comparison. The port and starboard walks remain separate.

From **TAIL**, face aft and walk beside the centre shaft. **PEAK340** opens on the rising footway. The rail stops the visitor just under the strip behind the cargo lining, about 1.27 m forward of bulkhead P. Return forward to **TAILEXIT** for the steering gear cutaway. There is still no continuous route to C Deck.

![Side view showing the fitted inspection walk in relation to the shaft and cargo floor](plan-340.svg)

## What moved and why

The [1912 compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) lists a 57 ft tunnel between O and P. There is one engine-space door at O. P reaches the underside of D with no doors listed. The [court profile, exhibit 14b](https://catalog.archives.gov/id/5722336) shows one tunnel under the cargo, terminating at the peak tank. The old stop at station 200.25 m was the [study 51 inspection limit](sprint51.md). Neither source places a watertight division there.

* Remove that end panel. A transverse rail still stops the port inspection walk. Continue only on the connected starboard side. This choice follows the [fitted door at O](sprint122.md). It does not establish the side of an escape.
* Fit the lower part of P to the exported hull at the registered station 211.4572 m. See [the profile alignment](sprint335.md). Leave both the [No. 6 end and Orlop flat](sprint338.md) intact. P above this flat is a separate alignment question. The [structure report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) allows for steps and watertight returns. Extending the plane vertically into populated decks would prejudge those returns.
* Follow the centre shaft through a bore with two [study 161 packing covers](sprint161.md). The bore, 100 mm visual assembly depth, flange and fasteners are model allowances. The 1 mm inset against the loft avoids showing internal plating on the outside of the ship. No human passage is cut here.

## Test fit

[The footway](../exterior/approach340.py) rises 1 m from station 200.32 to 210.45. The outer edge tapers from 1.46 m to 1.02 m off centre. The inner edge stays at 0.50 m. Its slope, plate thickness and guards are provisional. The rail ends represent the limits of this inspection. The visitor follows the outboard edge as it narrows. A first clearance pass found the old return rail inside the outermost shoulder sample. Moving the allowed walking edge inboard 60 mm at the join cleared it.

The footway reaches under the 1.35 m strip identified in study 338. [Wilding, questions 19924–28](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php), distinguishes a passage past a support web from a watertight bulkhead. He identifies the steering gear house but gives no transverse offset or hatch station. This is insufficient evidence to cut the flat, the peak or the stair structures above.

On the new approach the largest sampled gap above the centre shaft is 1.767 m, before allowing for any step or grating. Our 1.82 m standing visitor cannot cross there. Farther forward the [63 in double bottom](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) suggests testing a crossing **under** the shaft at N–O. The [inquiry overview](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) places the aft limit of the full-width inner bottom 20 ft before P. A clear section alone would not locate a stair. Keep the [separate port loop](sprint161.md) until the plate height, bearing foundations and route are established.

## Reproduce

After export, run `node viewer/check-routes.mjs --survey`, `python3 plan/paths37.py`, then `node viewer/check-340.mjs`. Repeat studies 48, 51, 122, 161, 315 and 338. The isolated pilot measured 9,840 perimeter probes, 1.926 m minimum overhead on the permitted walk and 115 mm minimum vertical separation of the outer tread surface from the hull. The exported lower P passed 1,592 pairs of rim checks and 64 bore and cover checks. Six guided traversals and twelve straight out-and-back walks passed at 1×, 3× and 6× with O shut. Route connectivity to D assumes O can be opened. The graph must still exclude the steering cutaway.
