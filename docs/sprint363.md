# Four baths behind the forward funnel on D Deck

Start in the [port bath passage](https://rmstitanic.app/explore/?start=DBATH363). Face the port alley. The door on the right leads to the forward bath and the door on the left to the after bath. Turn inboard to visit the [ladies’ lavatory](https://rmstitanic.app/explore/?start=LADIES363). The other entrance leads to a second pair of baths. Either outer alley continues aft to the forward Grand Staircase.

![Four bath rooms, two alley returns, the lavatory and service rooms on D Deck](plan-363.svg)

## What the passenger plan shows

The [White Star Line passenger plan](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) in the Steamship Historical Society of America’s Vincent M. Love collection shows a blank centre **between** two lavatories. The original D011 reservation extended into the aft rooms. On [sheet 6](https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg), with bow right and port up, inspect columns 1568–2016 and rows 1682–2344 of the 6000 × 4000 scan.

* Four rooms labelled BATH have longitudinal tubs along their outer walls. Each pair opens onto a short passage from a first-class alley. Each passage also meets a break in the lavatory wall.
* The ladies’ room has five closet symbols against the forward wall and six divider lines. We read the two single oval marks in the aft corners as basins. The twin mark midway along the aft wall and the square marks in the bath rooms remain unidentified and unmodeled.
* STEWARD-ESS appears on the starboard side immediately aft of D-49. Across the casing, the narrower space aft of D-50 has a break in the alley wall and no readable function. D164 and D168 have separate entries. Both await furnishing evidence. The [British inquiry’s account of D Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places first-class rooms around the funnel but does not resolve the unlabelled space.

## Fitting the drawing

Stations increase aft in metres from the forecastle break. The transverse origin is the centreline, positive to starboard. The [sheet registration](sprint291.md) and [entrance return](sprint337.md) give the following local fit.

| Sheet control | Model station or extent in metres |
| --- | --- |
| Common aft wall, column 1568 | 48.69 |
| Passage edges, columns 1692 and 1737 | 46.70 and 45.78, with 0.84 clear between faces |
| Forward lavatory wall, column 1775 | 45.25 |
| Forward bath wall, column 1862 | 43.84 |
| Port recess and starboard stewardess entries | 43.34 and 43.21 |
| Casing sides carried aft | −3.04 to +3.02 across the ship |

The tub door centres need particular caution. Rows near 1757 and 2271 relative to row 2015 at 60.4 and 60.66 pixels per metre suggest transverse offsets of −4.27 and +4.22 m. The fitted centres are −3.74 and +3.74 m. These shifts of roughly half a metre allow a 0.70 m leaf to swing past the 1.63 × 0.69 m bath. Widths, swings, raised rails, handles, tap sets, cisterns and pipe runs are reconstruction choices. The diagram shows the fit used in the viewer. Cubicle fronts and individual latches remain unresolved.

## A closed casing

The passenger sheet does not describe the machinery within columns 1775–2681. The [comparative D plate](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) separates the central uptake from banks of narrow compartments. At 6600 pixels wide, columns near 4847 and 4620 give stations about 32.39 and 41.78 m using the [frame fit](sprint270.md). The model carries these transverse planes and four divisions at each end on approximately 1.5 m centres. The [drawing collection](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) covers both Olympic and Titanic and may omit late changes. We have no verified service door, duct section or vertical connection here. X1654 marks an unresolved location inside D011. It grants no passage through the casing.

## Reproduction

The first geometry pass left an alley handrail across the port recess door at station 43.34 m. Both alleys now use the wall openings to interrupt the rails and skirting. Run `node viewer/door-check54.mjs` for the exported body clearance checks.

After exporting, run `python3 plan/diagram363.py` to draw the fitted plan and `node viewer/check-363.mjs` to test D160–D168. Eight operable doors and two open returns replace the generic access assumption. The test walks each door independently in both directions at 1×, 3× and 6×, checks the eight sweeps against the fixture footprints, samples floor and overhead geometry, probes four transverse walls and compares the viewer against the atlas. The measured minima were 2.993 m overhead across 790 clear samples and 0.176 m of swing reserve against the modeled footprints. Run `node viewer/check-337.mjs` for the adjoining entrance routes.

Cubicle closures are unresolved. The five divisions are shown open for inspection. The lack of modeled doors is not evidence of permanently open cubicles aboard Titanic.
