# Study 123 · Main generating engines on the dynamo axis

[The Shipbuilder, June 1911, Central Station, figures 122–124](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) describes four 400 kW W. H. Allen sets. Each direct-coupled vertical compound engine has three cranks, one 17 in high-pressure cylinder, two 20 in low-pressure cylinders and a 13 in stroke. The 100 V and 16,000 A station rating gives 1,600 kW in total. The two small auxiliary sets described separately are outside this study.

## Correction

The [previous installation](sprint48.md) reused a winding engine. Its lower shaft lay 580 mm above the floor, while the shaft through the dynamo lay at 1,360 mm. The resulting 780 mm offset contradicted direct drive. Keep the [study 64](sprint64.md) bed centres and the larger shaft datum. Fit one common axis, raised crankcase, bearing bosses, two mating flanges, six handhole covers per engine, stays and three unequal cylinder jackets. At 25.4 mm per inch, the nominal bores are 431.8 and 508 mm and the stroke is 330.2 mm. Each outer jacket includes a 46 mm radial allowance and 173 mm total end allowance.

The centre high-pressure order, 790 mm cylinder pitch, enclosing case, rails, inspection covers, fasteners and flange details are adjustable comparisons. Neither the shaft height nor the longitudinal orientation has been verified against a dimensioned Titanic installation drawing. No crank motion, internal poles, steam circuit, oil system or equalizer wiring is modeled here. In particular the existing external fasteners do not indicate the dynamo pole count.

## Checks

Run `node viewer/check-123.mjs` on the after hold export. Check shaft ends, flange faces and dynamo rings on the same axis, twelve cylinder envelopes, 144 head fasteners, 24 inspection covers and four 1.90 m aisle returns. Use DYNAMO123 to look from the starboard centre aisle towards the coupling. Repeat checks 48, 51 and 64 for adjoining machinery and gallery access.

[Generating engine and direct coupling](views/review125/125-DYNAMO123.jpg)
