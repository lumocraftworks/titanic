# Aft E Deck · The two six-berth rooms in Hart’s section

**Update from [study 543](sprint543.md).** The passage now runs farther inboard. The printed rooms clear its centreline, but their boundaries still extend into both neighbouring cabins. The diagram and measurements below show the earlier layout.

Start in [the first port cabin](https://rmstitanic.app/explore/?start=AFT135), leave through the door behind you and turn aft along Scotland Road. The next two cabin doors face the passage. [Look forward from the other end](https://rmstitanic.app/explore/?start=LANE393) to see the spacing. The comparative drawing shows two doors facing **each other** across a short recess. The difference reaches across the passage to the linen room.

**Retain the four provisional cabins for now.** A firsthand account supports two rooms for six people in this part of E Deck. The drawing suggests a possible pair. Transferring those walls directly would block Scotland Road. The alternatives below preserve the passage by changing other parts of the plan.

![Four views at the same scale show the existing cabins, the projected pair across Scotland Road, a shift into neighbouring rooms and a narrower trial](plan-393.svg)

## What the witness could identify

[John E. Hart, third-class steward, questions 9853–61, 9863–68 and 9882–85](https://www.titanicinquiry.org/BOTInq/BOTInq09Hart01.php) covered section K and part of the adjoining M on E Deck aft. He described doubles, fours and two six-berth rooms. His approximate count of 58 included children. It gives the number of people he looked after. It cannot establish the total number of berths or which rooms held six. Keep the passenger sections separate from the watertight bulkhead letters used for measurement.

The [inquiry’s E Deck account](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) places third-class accommodation off the port working passage aft. A [later discussion of cabin numbers](https://www.encyclopedia-titanica.org/community/threads/third-class-cabins-on-fdeck.1788/) initially places rooms 101–103 forward on F, then corrects them to the after group in K. [Daniel Klistorner’s comparison](https://www.encyclopedia-titanica.org/community/threads/third-class-bed-styles.17300/) puts K and M to port. These are secondary leads. R36-117–120 are project identifiers. Assign no passenger names or historical room numbers to them. The [D Deck Section O discrepancy](sprint389.md) remains separate.

## Registering the pair

Render the [comparative E sheet](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) at 13,000 pixels wide. The [publisher](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) warns that room divisions changed. Crop 1,790 × 740 at (1960, 90), bow right and port above. Look aft of POTATOES, immediately inboard of the sanitary rooms. Both compartments carry a 6. The diagram reverses the alongship direction to show forward at left.

Use the [63 ft between M and N](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) and the [project datum](sprint26.md). Full-sheet columns 3347 and 2420 give 48.275 px/m. Station aft equals 158.422 + (3347 − column) / 48.275 m. For the cross-ship check crop 651 × 1620 at (2460, 0). Use local centreline row 803, visible through the central rooms. Applying the same scale transversely is an assumption.

| Full-sheet marks | Reading | Trial measurement |
| --- | --- | --- |
| Columns 2938 and 2609 | Outer partitions | 166.89–173.71 m aft |
| Columns 2799 and 2753 | Recess sides | 169.77–170.73 m aft |
| Rows 576 and 445 | Passage front and sanitary partition | 4.70–7.42 m to port |
| Rows 530 and 490 | Approximate door centre and end of recess | 5.66 and 6.48 m to port |

Five pixels represent about 0.10 m. Shifting centreline and side readings independently by five pixels leaves at most 49 mm beside a room within the current passage. This tests possible reading error only. The relative positions of the passage, sanitary rooms and hull need independent registration.

## What each layout costs

**A · Existing model.** The [four port rooms](sprint135.md) each have two stacks and a basin. At this station the walk runs between wall axes 4.86 and 6.70 m to port. Its 1.84 m separation is already smaller than the inquiry’s general description of about 8½ ft (2.59 m). The inquiry does not give the local width at these doors.

**B · Direct transfer.** Both rooms span the full passage. The proposed return would be close to the present R36-310 linen room entrance at station 170.00 m. Restoring through travel needs a different line for the alley or the rooms.

**C · Move the pair 2.00 m outboard.** Keep the drawn room depth, short return and longitudinal positions. Put one stack against each side and a third across the far end. With the model’s 825 mm leaves hinged inboard, the moving leaves strike the inner stacks. Moving both door axes another 280 mm outboard clears the trial furniture. The pair still takes 996 mm of R36-117 and 559 mm of R36-120 along the ship, including approximately 93 mm of the first door’s closed span. That last overlap is within the uncertainty of the print. The unused outboard space needs a separate sanitary layout. This trial omits basins.

**D · Keep the outer rooms.** Hold the shared walls at 167.89 and 173.15 m. Cut a 940 mm return centred at 170.52 m and extend it to the outer lining. Each room has 2.16 m along the ship. Add one fore-and-aft stack next to the passage, retain the transverse pair and basin and use opposed doors at 8.10 m to port. The 720 mm aisle leaves just 33 mm either side of the 654 mm basin rail. This fit changes the proportions and removes the short end of the printed recess. It would also occupy the area shown as sanitary rooms.

## Reproduction and limits

Run `node viewer/check-393.mjs` after export. Add `--write` to regenerate the diagram. The check uses exported room and obstacle records, the operating doors and the walker. All four existing cabin thresholds and the linen door passed return walks at 1×, 3× and 6× with a through walk along the bank each time.

| Unbuilt trial | Path samples | Minimum path centre to wall or fitting | Minimum leaf axis to fitting during swing |
| --- | ---: | ---: | ---: |
| C, shifted doors | 853 | 430 mm | 100 mm |
| D, narrower rooms | 1,390 | 360 mm | 268 mm |

For C and D the check uses plan rectangles, 1.95 × 0.64 m stacks and the viewer’s moving leaf calculation. It samples paths at intervals up to 10 mm and tests 101 positions along each leaf at 101 animation times. Handles, trim, deck camber and vertical clearance require a later mesh test. Neither alternative changes the live model.

Next compare the E Deck M–N interval on both [ship 401 lower arrangements, HOYFM.2010.73.79 and .80](https://cms.nationalmuseumsni.org/sites/default/files/2022-09/Digitised-Olympic-and-Titanic-Ship-Plans.pdf#page=3). Request the alley, sanitary rooms, opposite transverse boundaries and any passenger section markings together. The catalogue does not establish that either sheet contains cabin numbers.
