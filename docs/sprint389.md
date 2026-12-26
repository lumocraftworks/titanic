# Section O · How much sleeping space is there on D Deck?

From the [starboard inner pair](https://rmstitanic.app/explore/?start=PAIR374SA), step into the aft return and cross to the [stern cabin](https://rmstitanic.app/explore/?start=PEAK370S). Those turns matter. A layout that appears to gain enough area for the published count would obstruct access to the cabins.

![D Deck stern plan with measured shell edges and four area trials](plan-389.svg)

## A contemporary check on scale

The [1911 table](https://www.encyclopedia-titanica.org/passenger-accommodation.html) gives 50 places in eleven rooms. [Study 384](sprint384.md) traces the numbering and the alternatives with 40 and 44 places. This study asks whether **the whole reservation**, even extended out to the shell, could plausibly accommodate that many people.

For a historical comparison use the [US Passenger Act amendment of December 19, 1908, 35 Stat. 583–584](https://www.govinfo.gov/content/pkg/STATUTE-35/pdf/STATUTE-35-Pg583.pdf). Section 1 covers steerage on voyages to the United States from ports such as Southampton. Its definition depends on allotted space, so treating the third-class schedule as steerage is an assumption. Section 3 takes effect January 1, 1909, before the voyage. The amendment contains no explicit grandfather provision for an earlier ship design.

* D was above the waterline. The [inquiry's 9 ft 6 in aft deck interval](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) exceeds the 7 ft threshold. Paragraph Eighth uses 18 ft² per passenger on such a deck, or 83.61 m² for 50. That is a deck allocation, including eligible shared spaces.
* [Paragraph Tenth](https://www.govinfo.gov/content/pkg/STATUTE-35/pdf/STATUTE-35-Pg583.pdf#page=2) allows certain exclusively designated public and sanitary areas to count and addresses permitted personal baggage. Use its lower 15 ft² figure as a sleeping-area sensitivity. At that rate, 40, 44 and 50 adult equivalents give 55.74, 61.32 and 69.68 m². Children under one were omitted and two aged between one and eight counted as one. For example, 34 adults and 16 children in that range would count as 42, or 58.53 m². No such passenger assignment is known here.
* The Act concerns people carried. Empty berths, child counts, baggage, passage allowances, subdivision and inspection practice prevent deriving a berth limit from the drawing. No ship-specific area certificate has been located here. These calculations test scale only.

## Reconstructing the envelope

Use both sides of the [inner rooms](sprint374.md) between stations 212.10 and 215.75 m, outside 1.78 m from centre. Add the [stern rooms](sprint370.md) at 217–220 m, outside 1.08 m. Extend outboard to the model shell, including the unfitted outer bays. The calculation excludes the central strips, the intervening return and everything forward or aft. It deducts no wall thickness, lining, furniture, service penetrations or unusable corners. The outer floor would still have to be built.

| Section used | Inner and outer bays | Stern pair | Total |
| --- | ---: | ---: | ---: |
| Slab underside, −115 mm | 36.23 | 19.65 | 55.88 m² |
| Walking floor | 38.09 | 20.97 | 59.06 m² |
| Lower frame, +330 mm | 43.51 | 24.89 | 68.40 m² |

The apparent gain above the walking floor comes from the flare of the hull. Crediting that overhang as deck would add more than nine square metres. The taper and longitudinal registration remain provisional.

## Testing a wider arrangement

At floor height the present station bands fall 10.62 m² short of the 50-adult comparison. Even taking the entire gap between the bands outside 1.78 m adds only 10.04 m² and removes the cross passage. Extending the forward edge alone instead reaches the comparison near 211.225 m, inside the bath footprint.

Try [the alternative transverse scale](sprint380.md) from the [comparison drawing](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf). Bring the central limits to 1.52 m at the inner rooms and use the model's narrow 0.66 m approach line throughout the stern pair. This generous trial yields 63.48 m². Extend the forward bank aft until only a nominal 700 mm return remains and the result rises to 68.39 m². Moving the front forward 125 mm finally reaches 69.95 m², with just 0.28 m² spare before deductions. At that position a continuous front wall with 40 mm on either side of its axis would leave 495 mm at the bath back and 145 mm against the outer turn. The latter assumes the front continues across that return. The trial therefore needs a different entrance arrangement. No walls or capacity changed.

## Which drawing would settle it?

Follow the [HNW-LOWER lead](sources.md) and the [existing archive request](spaces/evidence.md). The [National Museums NI inventory, page 3](https://cms.nationalmuseumsni.org/sites/default/files/2022-09/Digitised-Olympic-and-Titanic-Ship-Plans.pdf#page=3) lists **HOYFM.2010.73.79 and .80**. The [parallel descriptions on page 8](https://cms.nationalmuseumsni.org/sites/default/files/2022-09/Digitised-Olympic-and-Titanic-Ship-Plans.pdf#page=8) identify these as 1/32 inch to the foot lower arrangements for ship 401, extending to the saloon deck. Compare the D aft sector of both copies for a numbered compartment, usable deck edge and bath return. The catalogue does not establish that the numbers survive or that either copy reflects the final fitting. A contemporary compartment-area marking of the type described in paragraph Eleventh would independently test the measured footprint.

Run `node viewer/check-389.mjs` after the Blender export. The test integrates both hull sides at 25 mm intervals, iterating to the local camber, and compares the floor result with 50 mm sampling. Run with `--write` to regenerate the diagram.
