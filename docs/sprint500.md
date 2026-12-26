# Study 500 · The port door between the second-class stairs

[Face aft at bulkhead N](https://rmstitanic.app/explore/?start=NPORT500). Open the ribbed plate, watch it slide inboard and follow the alley to the after second-class stair. [Look forward from the other side](https://rmstitanic.app/explore/?start=NBACK500) to see the difference between the two faces. The starboard alley still ends at the division.

![Port passage and trial pocket at bulkhead N on F Deck](plan-500.svg)

## Count the doors by deck

Read the [US printing of the inquiry report, pages 13–14](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=13). On page 14 the N row reads **one in the engine and boiler spaces, one from Orlop to G, one from F to E and two from E to D**. The F column gives a single passage. Page 13 describes horizontal hand operation at the door and from above, and distinguishes the refrigerator access on the orlop. Compare [the original printing, page 9](https://dai.mun.ca/PDFs/cns_tools/ShippingCasualtiesLossOfTheSteamshipTitanic.pdf#page=13) and [study 329](sprint329.md). The two F alleys were previously blocked at both ends of a 140 mm gap in the floor.

## Which side and how wide?

The [lateral-door table](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) lists F Deck, N, number 13, port. It gives **12 ft 3 in** from centreline and **6 ft 6 in high × 3 ft wide**. The author describes reconstructed drawings and includes estimates. These dimensions are secondary. There is no direct shipyard measurement here of the pocket, hand or stopping point.

Render the [comparison sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) at 6,500 pixels wide. Use the [321 controls](spaces/hatch321.csv) at columns 1274 and 1731 for N and M, with the bow to the right. At N the port alley runs between about rows 267 and 300. Assuming equal scales in both directions, its centre is about (376 − 283.5) × 19.2024 / 457 = **3.89 m** to port. The thinner stroke through this alley is consistent with a crossing. There is a dark return toward the centreline on the forward side. The plate cannot distinguish the precise mechanism or settle the 0.15 m difference from the table. Preserve the [publisher’s caution over attribution](https://titanicverein.ch/titanic/bauplane-olympic-titanic/).

## What now connects

X175 joins **F059 to F064**. Its old point at 5.78 m to port lay in the two broad cabin reservations. The new point is 3.7338 m to port at station 177.6244 m. The longitudinal datum comes from the [lower register and the 63 ft compartment](sprint321.md). The upper line remains uncertain. Leave the [No. 4 hatch projections](sprint318.md) and the separate orlop access X174 untouched.

Fit the [D pattern](sprint333.md) to the forward face. The 18 mm covered sill and 36 mm overlap at each end are reconstruction choices. Assembly 1616 starts 115 mm forward of N. It travels 1.0464 m inboard, parking at 2.6874 m from centreline and leaving 96 mm beyond the clear opening. The opposite travel would hit the present outboard lining. The new pocket stops short of the walking surface on the inboard side. The operating spindle, fixed pinions, protected guide and clipped wrench follow the published type. The spindle terminates at the lining. No operating station on the upper deck is claimed.

## Test both approaches

Run `node viewer/check-500.mjs` on the exported model. The checks compare the moving parts to the fixed meshes at 54 positions, excluding the intended pinion contacts. They exercise seated and standing targeting, a blocked closure, the covered sill and lintel, and the two retained stop walls on starboard. Seven tracks in each direction at 1×, 3× and 6× and 20, 30 and 60 Hz give 126 guided walks between stair landings. Each starts with the door closed. Across 4,095 headroom probes, minimum sampled clear height was 1.9812 m. The route does not call for the lowered eye height of [the C crossing](sprint488.md).

These checks establish clearance in this model. The upper drive, sealing hardware and actual closing time remain unverified.
