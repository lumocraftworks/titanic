# Study 258 · D Deck saloon windows and sideboards

## Four fitted sideboards

Stand in the [starboard dining aisle](https://rmstitanic.app/explore/?start=FAN258) facing port. Look at the stepped arch and the ends of the radial ribs. The existing four cabinets at stations 76.70 and 101.90 m, each 3.36 m off centreline beside the uptakes, now have a half-round hub, two concentric mouldings, fluted uprights and paired raised fields. The three cupboard fronts and three drawer collars on each cabinet have shaped profiles. The new relief streams in two nearby room files. It stays inside the original handle projection and leaves the walkable aisle unchanged.

[The Shipbuilder, 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes Jacobean ornament, white walls, oak furnishings and sideboards. [Figure 75](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/72-BayWindowInFirstClassDiningSaloon-500.jpg) shows the radial fan, crest, paired fields and narrow fluted pilasters in a **window bay**. We adapted those motifs to the existing [study 25](sprint25.md) sideboards by analogy. Their positions, number, dimensions and ornament remain proposals. The [Project 401 gallery](https://titanichg.com/project-401) remains a visual comparison for relief. No measurements were transferred from its renders. No textures were added.

## Checking the saloon against the reception room

Keep the [study 254](sprint254.md) 22 dining groups and test eight additional reception groups against the same [figure 76](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/73-PlanOfFirstClassDiningSaloon.jpg). In the 1,000 px scan, read the dark spans along row 34 at columns 697, 730, 760, 798.5, 846, 881, 915 and 952.5. Match them aft to forward to the port lower centres at 72.90, 71.05, 69.25, 67.40, 64.65, 62.85, 61.00 and 59.20 m. Each of the 30 candidate stations on each side has two outer lights. The model's vertical separations are 710 or 720 mm. Some upper marks are offset longitudinally by 50 mm.

Use station + (column − 34) × length/640 for each trial aft boundary. The [1912 inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives a 112 ft dining saloon. The earlier account gives 114 ft. The earlier length better explains the drawing's internal scale. Retain the inquiry length for Titanic.

| Length used to scale fig. 76 | Mean from dining marks, port | Mean from reception marks, port | Difference |
|---|---:|---:|---:|
| 112 ft | 108.743 m | 108.096 m | 0.647 m |
| 114 ft | 109.049 m | 108.847 m | 0.202 m |

A separate check ties the [comparative D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) to the two side doors. At 144 dpi on [Read's starboard profile](https://titanic-cad-plans.website/titanic-plans/) the door centres are near columns 7579 and 7723. Their mean station is 53.198 m by [study 57](sprint57.md). At 6,600 px width on the D plate use 4342 for the approximate divide between the two doors, 3834 for the front dining partition and 3000 for its aft end. At 24.25 px/m this gives 108.54 m aft. Fitting 834 px to 112 ft gives 108.13 m. The drawing's round stern outline, dashed return below the overhang and raked stem make a full-length fit unreliable. Aligning the outermost plan tips at columns 119 and 6535 with the ship's extremes gives 110.1 m, well aft of the local fits.

## Why the walls remain fixed

The four marks at 107.55 m likely complete the last dining group. The 59.20 m stack on each side may belong behind a reception screen. Neither assignment yet warrants moving walls. The present 56 inner screens remain in place.

The inquiry gives successive lengths of 83, 112, 56, 45, approximately 54, 70 and 88 ft for the reception and stair group through the second-class accommodation. A trial dining end of **108.32 m** projects the dining front to 74.1824. Subtracting the earlier account's 54 ft reception room alone gives 57.72 m for the side wing, close to 57.73 m from D plate column 4232. The fitted wing currently ends at 59.75 m. These numbers are tests of consistency, with no claim of measured precision.

For each trial boundary compute the smallest longitudinal distance to a D light centre on either side less half its outer diameter. The trial at 108.32 leaves a minimum of about 179 mm across the eight boundaries before accounting for wall thickness. A translation to 108.743 instead overlaps the outer symbols at 156.00 and 204.10 m. The approximate 54 ft service interval permits other fits. Even 108.32 would coincide with the forward edge of the existing 1.36 m serving opening centred at 109 m. Reconcile the entrance wing, fixed stair trunks, uptake clearances, pantry returns and serving thresholds together before cutting the four lights.

Run `node viewer/check-258.mjs` for 60 pairs, three trial registrations and 124 exported profile probes. Recheck the dining tables and aisles with study 25, the screens with 237 and the pantry with 254.
