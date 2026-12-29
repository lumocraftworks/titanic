# Where the E Deck working passage ran aft

At bulkhead N, the two drawings place the centre of the port passage **3.62 and 3.79 m from centreline**. Farther aft at O they put it about **3.2 m** from centreline. Our previous route stayed 5.78 m to port through both divisions. That misplaced the alley beside the electrical and shaft tunnel escapes. [Study 543](sprint543.md) corrects the N section. The O section remains provisional.

![Measured alley widths beside N and O, compared with the previous lane and the refit at N](plan-542.svg)

## Reproduce the measurements

Use the [1911 Shipbuilder Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) at 11,120 × 5,600 pixels. Crop 2,380 × 1,200 at (670, 4250). Render the [comparative E Deck sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) at 13,000 pixels wide. Crop 2,550 × 1,650 at (950, 0). Both have the bow to the right and port above. All readings below use the top left of each crop. These drawings may share an original. The [publisher](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) cautions that the subdivisions varied.

Use [54 ft between N and O](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) and the [project datum for the bulkheads](sprint133.md). Read the columns where the divisions cross the port lane. Plate IV has O at 1025 and N at 1664. The comparison has O at 662 and N at 1470. Scale per pixel is 16.4592 m divided by the column difference. Subtract the scaled distance to the right of O from station 194.0836 m. Apply that scale across the drawing as a first approximation. Measure to port from the local centreline through the hatches. The hull midpoint provides a second check on the centreline, within 0.17 m at all four locations.

| Drawing | Division | Hull rows | Centre row | Lane rows | Lane centre to port | Wall spacing |
| --- | --- | --- | ---: | --- | ---: | ---: |
| Plate IV | N | 87–1078 | 579 | 409–468 | 3.62 m | 1.52 m |
| Comparative E | N | 177–1430 | 800 | 575–653 | 3.79 m | 1.59 m |
| Plate IV | O | 145–1028 | 586 | 438–491 | 3.13 m | 1.37 m |
| Comparative E | O | 247–1361 | 796 | 601–669 | 3.28 m | 1.39 m |

Moving each scale column, centreline and lane edge independently by up to five pixels gives an overall range of 3.31–4.04 m at N and 2.83–3.53 m at O. This tests reading error only. The [inquiry’s accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) gives about 8½ ft for the general working passage. It does not establish a constant clear width through the after accommodation.

## Compare the door positions

[Brad Payne’s table of lateral doors](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) gives a port centre of 12 ft 9 in (3.89 m) at N and 11 ft 3 in (3.43 m) at O. These are door centres. They need not fall exactly halfway between the passage walls. The table uses reconstructed bulkhead drawings and includes estimates.

The same table puts the starboard crossing at N 12 ft 3 in (3.73 m) from centreline. Using the same local references, the starboard lane runs between rows 705 and 752.5 on Plate IV, and 951 and 1014.5 on comparative E. Their centre distances of 3.86 and 3.72 m agree much better with the table than the current 6.85 m. Refit the adjoining rooms and stair approach before moving that door marker.

## Where the lane changes

The inboard wall steps at the forward edge of No. 5 hatch around station 186.85–186.89 m. The outboard wall follows around 187.73–187.80 m. The two changes leave a wider turning space. The current stair enclosure reaches 187.15 m. Refit that corner and check the hatch and both stair approaches before continuing the new passage aft.

Two controls argue against shifting the entire layout the same distance. The port doorway beside the after second-class stair projects to 181.22–181.27 m, close to the modeled 181.42 m. No. 6 hatch projects to approximately 196.02–199.13 m, within 0.2 m of the [current hatch limits](sprint343.md). The cross passage to the gangway projects to 163.10–166.03 m across the two sheets. Our centre is about 1.2 m forward of theirs.

The short branches at 173.80–174.77 and 191.48–192.41 m lead **outboard** toward the port rooms. They cannot justify a service corridor inboard to the possible escape trunks. The [shaft study](sprint540.md) separates the witness evidence for the escapes from the uncertain position of their heads. Keep those landings under review.

## Check the shell before fitting O

Run `node viewer/check-542.mjs` after export. The check projects the marks above and casts horizontally from outside the shell. It repeats each cast at the E floor height of the last hit until the position follows the deck crown.

At N the exported deck edge meets the hull at 12.75 m to port. The drawings give about 12.76 m. At O the mesh gives 10.04 m and the drawings give 11.35–11.37 m. Even a higher cast, 250 mm above the floor at 3.8 m to port, gives only 10.18 m there. The outside of the plan may represent a different height or envelope. Inspect the hull sections and the upper bulkhead positions before adjusting the taper. Scaling the central rooms to the narrower hull would move the proposed O lane farther inboard.
