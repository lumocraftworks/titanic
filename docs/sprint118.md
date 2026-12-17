# Study 118 · Turbine room frame and pump clearances

[The Shipbuilder, June 1911](https://www.encyclopedia-titanica.org/the-propelling-machinery.html) supports the three Quiggin evaporators and their duplex feed pump along with the oil cooling equipment. Compare [study 50](sprint50.md) and [the turbine room section](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/51-SectionThroughTurbineRoom.jpg). The arrangement of the coolers on the port wing, the exact frame positions, pump base dimensions and pipe elbows are estimates. This change resolves interference within the working model.

## Measurements from the previous export

Using the broad flats on both sides, a horizontal ray at 1.30 m above the inspection floor found the plate edge 9.930 m off centre. The inboard face of each frame flange is 9.5825 m off centre. At the last frame, station 157.5076 m, the old starboard pump foot reached 9.955 m, the port foot 9.860 m. The cylinders themselves also intruded. Cutting slots in the flat alone would leave clashes.

## Revised fit

Both wide flats now end 9.545 m off centre, with 37.5 mm nominal frame clearance. They still cover the [support beams](sprint114.md) out to 9.50 m. Keep all evaporator centres, cooler centres, pump strokes, drive radii and working heights unchanged.

| Pump | Revised offset | Soleplate width | Outer edge | Margin to plate edge |
| --- | ---: | ---: | ---: | ---: |
| Duplex feed | +9.270 m | 520 mm | 9.530 m | 15 mm |
| Cooling water | −9.180 m | 630 mm | 9.495 m | 50 mm |

The tandem feed cylinders need only one transverse footprint. Fit four anchors per base and retain the starboard header endpoints. Land the port elbow on the lower cooler connection at −8.970 m. No complete pipe circuit, maintenance clearance or structural capacity is established.

Run `node viewer/check-118.mjs` to compare all twelve frame stations against the exported flat edges, bound the pumps and local branches, inspect the anchors and return along both aisles. Repeat checks 50 and 114 for adjacent nominal bases and shaft bridges. The outboard pumps are behind the evaporators and coolers, so an aisle view alone cannot establish clearance.

[The inboard aisle by the cooler bank](views/review121/121-SEAT118.jpg)
