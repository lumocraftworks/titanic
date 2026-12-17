# Study 150 · E Deck forward passenger accommodation

## Registration before furnishing

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes four first-class and eight alternative rooms opening off the starboard passage. The [Titanic deck plan key](https://www.encyclopedia-titanica.org/deck-plan-key.html) names individual E Deck rooms where an extra upper berth was possible. Treat a count of rooms off the passage separately from beds and cabins reached from smaller lobbies. No equivalence between R36 model IDs and Titanic berth numbers follows from that count.

Read the [E comparison plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) at 6,500 pixels wide. Take the lower edge at (3990, 520), 1190 × 298 pixels. [Study 151](sprint151.md) places K at column 2615 and L at 2103 on this rendering. Extrapolating their scale of 24.35 pixels per metre puts the 25–47.92 m modeled frontage near columns 4928 to 4370. The repeated layouts have narrow returns and offset divisions. For example, near full-sheet column 4629 two door symbols sit on opposite sides of one short passage near the main alley, with another pair farther outboard. The model still has single full-depth boxes opening onto the alley. The comparison makes a repeated bedroom fit premature.

* **Berths.** No choice of bed direction or upper berth in R36-129–140. [The Shipbuilder](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes tandem arrangements. The key gives no warrant for fitting the same Pullman to each reservation.
* **Washstands.** Leave these twelve unset. Numbered room plans, basin symbols and service lines need their own registration.
* **Lining.** The plain [C-41 trial](sprint103.md) informs a reversible skirting and stepped crown on the two transverse returns and outboard face. The five sections project 16–33 mm. Leave the door face clear. Profiles and dimensions are comparative. This makes the unresolved room boundaries visible without asserting a decorative scheme.

## Geometry and checks

Previously the long outboard wall spanned the change of sheer at station 40 m. At stations in the middle of the bank the deck rose up to about 37 mm above the tested walking height. Break the mesh at the sheer and passage grade changes. Keep short sections across the camber. At the Grand Staircase end the ray from below encountered a separate 26 mm lining before the deck. Start the underside probe 102 mm below the walking plane in the clear gap, and the upper probe 12 mm above it beneath the skirting. Keep the same target slab thickness of 85 mm.

Run `node viewer/check-150.mjs`. The twelve passenger reservations passed 21,852 enclosure probes with 266 mm minimum sampled hull margin, 180 moulding checks and 36 return walks at 1×, 3× and 6×. Four neighbouring spaces, R36-085–087 and 128, passed another 7,236 enclosure probes with minimum 339 mm. These results concern the modeled shell. No historical room verification follows. Inspect LINING150 looking from the outer part of R36-132 toward its entrance.

[Skirting and crown inside R36-132](views/review153/153-LINING150.jpg)

## Mesh check

Cut the E banks at actual longitudinal changes of grade and reserve the short subdivisions for the camber across the ship. Against the first lined export this reduced the common shell from 856,454 to 837,122 triangles. The navigation file remained byte-identical. Twelve extra checks immediately around station 40 m found the exported deck within 1 mm of the walking plane.
