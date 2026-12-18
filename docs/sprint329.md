# Study 329 · The two solid divisions on F Deck

To reach linen, descend **LINEN300** from Scotland Road. For the stewards’ accommodation use **COOKS300**. The forward third-class alley remains connected through the D bulkhead. There is no passage from those cabins through E to linen, nor from the cooks’ end through G to the dining service rooms.

## Reading the columns

Read the [British inquiry, printed page 9](https://dai.mun.ca/PDFs/cns_tools/ShippingCasualtiesLossOfTheSteamshipTitanic.pdf#page=13) and [US printing of the same report, page 14](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=14) across the rows headed **E** and **G**. The F-to-E column is blank in the first printing and dotted in the second. The ones on those rows belong to the engine and boiler spaces. Preserve those bunker passage doors, including X150 and X155, on their own levels.

[Study 290](sprint290.md) recorded the discrepancy. In order C, D, E, F, G, H, J, K, L, M, N, O the F Deck schedule now reads 1, 1, 0, 2, 0, 2, 2, 0, 0, 1, 1, 0. Its total of ten is a count of documented openings. It does not establish ten exact working replicas. [Halpern's figure 4](https://www.titanicology.com/Titanica/LifeboatLaunchTimesList%26TrimPart1.pdf#page=9) supports separate stair approaches, and [study 300](sprint300.md) records the comparative plates and model fits.

## Changes to the register

| Reference | Change | Remaining uncertainty |
| --- | --- | --- |
| X149, assembly 1033 | The D crossing joins F007 and F011. Align the two alley ends at station 22.1764 m. The old 22.18 m rounding missed one side by 3.6 mm. | The existing hinge stands in for a [horizontal slide](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php). The exact transverse location and gear need study. |
| X151, retired assembly 1034 | Close the old port opening at station 38.6356 m. Leave the assembly number unused. The two walking traces now approach the wall independently. | The survey station is a model control and the equipment on the wall is unknown. |
| X153 and X154 | Retain the [pair at F](sprint327.md) on the starboard upper return. X153 remains assembly 1035. | Sill and control geometry are estimated. |
| X156 | Retain the existing solid G end wall at 73.21 m. | Its face assembly is centred 173 mm forward of the nominal 73.3828 m bulkhead station. This difference remains unresolved. |

X151 and X156 remain searchable as closed boundaries. Neither is a door, a proposed crossing or a reason to add a passage. The marker survey can still show that no approach comes within 350 mm. That is expected at a solid wall.

## Route checks

Before retiring the leaf, remove the single graph edge across E on a copy of the [327](sprint327.md) survey. From the E Deck head of the linen stair, the same 30,102 vertices remained reachable in that trial. The new traces terminate short of the wall. Counts of sampled points can change with their lengths.

After rebuilding the survey and door register, run `node viewer/check-329.mjs`. It verifies the vacant assembly number, both ends of X149, the E and G walls at five offsets and three heights from each face, and every sampled port alley vertex between D and G. Check 290 isolates each staff flight in turn and checks the schedule against the two printings. Check 300 tests stair clearance and turns. Check 36 walks the two separated routes at 1×, 3× and 6×. These establish model connectivity, without implying passenger access to staff areas.
