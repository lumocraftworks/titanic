# Study 512 · Two working sliding doors at bulkhead L

[Walk aft on the port side](https://rmstitanic.app/explore/?start=EPORT512). Open the plate ahead and follow the working passage toward the provisions stair. [Try the starboard alley](https://rmstitanic.app/explore/?start=ESTBD512) to see the narrower opening. Each door slides toward the centre of the ship. The opposite door stays shut.

![Plan detail comparing the two openings at L with the secondary estimates for their centres](plan-512.svg)

## Which doors belong on E Deck?

The [inquiry table, page 14 of the US printing](https://www.govinfo.gov/content/pkg/SERIALSET-06179_00_00-019-0933-0000/pdf/SERIALSET-06179_00_00-019-0933-0000.pdf#page=14) gives L two watertight doors between E and D. The machinery opening below is a separate entry. Its marker X166 still connects the two machinery spaces. The [accommodation account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) describes the port working passage and the passenger alley. The [ship description](https://titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) supports a hand-operated lateral mechanism here.

The [secondary reconstruction of the door schedule](https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html) supplies the working dimensions used in this fit. Both openings are 6 ft 6 in high. That schedule also places a smaller opening at the engineers’ passage. Its assignment conflicts with the inquiry count. We have left that location closed pending a drawing that identifies the third opening and its level.

| Passage | Clear width | Secondary offset | Model offset |
| --- | ---: | ---: | ---: |
| X167 · port | 4 ft 6 in | 26 ft (7.9248 m) | 8.54 m |
| X168 · starboard | 3 ft | 25 ft 6 in (7.7724 m) | 8.31 m |

## Why the centres differ

On the [comparison E plan](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf), render the sheet at 13,000 pixels wide. Crop from column 4020, row 135, with the bow on the right. L falls near column 186 of this crop, K near 1210. The working passage lies approximately between rows 235 and 341, the passenger alley between 1006 and 1074. Using 14.02 m for the half beam and row 670 for the centreline places the axes about 8.0 m and 7.7 m from centre. These estimates agree more closely with the secondary offsets than with the fitted walls. The [publisher’s notes](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) limit how precisely we can apply this sheet to Titanic.

In the existing model the inner finished wall faces stand 7.2856 m and 7.681 m from centre. Using the secondary offsets would put the inner edges of the clear openings about 47 mm and 366 mm into those walls. The doors therefore follow the [existing passage centres](sprint133.md), 615 mm farther outboard on port and 538 mm on starboard. Revisiting the two cabin banks and the engine casing together is the next step for resolving that discrepancy.

The atlas retains station 141.0484 m aft of the forecastle break. The fitted wall is 61.6 mm aft of that line. Each plate runs 115 mm forward of the wall. The pocket, parking direction, guide and rack details are estimates. Each pocket interrupts the handrail, while the lining still stops a visitor from walking into the mechanism. The model does not establish the operating gear above the ceiling.

## Verification

Run `node viewer/check-512.mjs` against the export. Both leaves cleared the surrounding structure in 81 sampled positions apiece, allowing for intentional contact with the drive. The minimum measured headroom across 450 probes was 1.9812 m. The check targeted both doors from both directions at seated and standing heights. It tested 108 manual stops against closed leaves and 108 guided crossings at 1×, 3× and 6×, with 20, 30 and 60 updates per second. The [service route](sprint157.md) also operates the port door on the way to the G Deck stores and back.

The guided escape from the dynamo landing also crosses L. The [escape test](../viewer/check-52.mjs) starts each of nine E Deck approaches with both slides closed. At 1×, 3× and 6× it checks that the guide finishes at the escape stair and opens only the port door when the route crosses L.
