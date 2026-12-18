# Study 333 · Port sliding door at D bulkhead

[Open the D bulkhead view](https://rmstitanic.app/explore/?start=DPORT333) on F Deck. Face forward and open the door. The ribbed plate travels to port along the aft face of the bulkhead, leaving a clear passage into the forward accommodation. The same plate can be operated from the other side.

![F Deck port crossing and the rejected forward parking position](plan-333.svg)

## What fixes the door

- **Count.** In the [British inquiry, printed page 9](https://dai.mun.ca/PDFs/cns_tools/ShippingCasualtiesLossOfTheSteamshipTitanic.pdf#page=13), read the F-to-E column of the row for D. There is one opening. [Study 329](sprint329.md) distinguishes the openings through the machinery spaces and records the two neighbouring solid divisions.
- **Motion.** The [British report on watertight doors](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) describes horizontal hand operation at the door and above it, except in the boiler and engine rooms. This door is in the accommodation. A downward machinery gate or a swinging cabin leaf would give the wrong clearance test.
- **Position and size.** In the [lateral door table](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html), read F Deck, bulkhead D, number 4. The port offset is 12 ft 5 in to the centre. The opening is 6 ft 6 in high by 3 ft wide. The table cites reconstructed bulkhead drawings after Harland and Wolff for offsets and MT9-920-A-1 for dimensions. We have not checked the original drawings for this individual leaf. Keep the offset and size as secondary evidence. The shorter C bulkhead opening on the preceding row is a different door.

## Testing a port approach

Keep X149 between F007 and F011 at station 22.1764 m aft of the forecastle break. Keep assembly 1033, the retired 1034 slot and X153 at 1035. The assembly register uses the moving plate centre 115 mm aft of the opening, at 22.2914 m. The port offset is 149 × 0.0254 = **3.7846 m**, 645.4 mm inboard of the previous alley axis.

The clear opening spans 3.3274 to 4.2418 m off centre. The old inboard wall at 3.65 m would run into it. At station 19.80 m turn the wall toward the racquet court. The new 74 mm partition at 3.165 m meets the existing outer court face at 3.128 m. This leaves the court and stair intact. Fit the short return and steer the test path into the door between stations 20.40 and 21.32 m. After the opening the crossing is beside F079, the passage ahead of the fans.

Use the [287 slide](sprint287.md) and [327 level guide](sprint327.md) as comparative patterns. Keep the 18 mm sill rise including the 3/16 in protective cover. The level lintel sits 1.9812 m above this surface. Preserve 36 mm plate overlap at each end and move the plate 0.9144 + 0.132 = **1.0464 m**. When open its centre is 4.8310 m to port, its outboard edge 5.3242 m and its inner edge 4.3378 m. It clears the outer jamb by 96 mm. The permanent cabin lining begins at 5.713 m, leaving 388.8 mm beyond the parked plate.

Reflecting that travel to the forward face puts the plate into the end of the cabin bank at 5.05 m. The aft face passes the physical test. This rejects one competing installation in the present model. It does not prove the historical hand. Preserve that distinction if the forward berths are resurveyed.

## Operating equipment

The [secondary description and diagrams](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) support ribbed cast plates, rollers, two racks, the spindle and the protected lower groove. Adapt the upper bracket to a 2.19 m lining and keep the clipped wrench beside the inboard jamb. Local interaction moves the plate and its attached detail. The pinions, spindle and protective cover are static. The taper, sealing surfaces, crank motion and closure time remain unverified.

The spindle projects to 4.2898 m off centre at station 22.4204 m, inside E053. The inboard face of the current E Deck wall is 4.4436 m off centre. A projected 12 in diameter deck plate would miss that face by only **1.4 mm**. The offset uncertainty is much greater than this. Leave the E Deck control unplaced pending better evidence, as with [317](sprint317.md).

## Recheck

Rebuild the model, atlas, door audit and survey. Run `node viewer/check-333.mjs`, checks 36 and 329, and the full route suite. Check 333 compares the moving geometry against fixed meshes at 54 positions, excluding the intended pinion contacts, and requires the mirrored forward trial to intersect a fitting. Test closed and parked faces from both sides, targeting, an occupied closure, the spindle, sill and lintel. Seven lanes at 1×, 3× and 6× give 42 directed crossings. Sample 4,095 overhead rays relative to the local deck or sill. These are sampled checks of the model, without any claim of watertight performance.
