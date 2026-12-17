# From deck reservations to individual spaces

Use [accuracy.csv](accuracy.csv) to pick a reservation, [access.csv](access.csv) to locate each opening, and [components.csv](components.csv) to find smaller rooms or equipment still to place. The first register covers 959 volumes, including 56 voids. The second contains markers for proposed as well as modeled links. Neither gives a count of Titanic’s rooms. The component inventory contains 26 research records. Some describe a type shared by many spaces.

Use the [six checks](../sprint69.md) and [space progress](progress69.csv) for whole-space reviews.

## Reading the register

Lengths and breadths are bounding boxes in metres. The hull clips them. Follow the strips in [manifest.json](manifest.json) for actual plan limits. An atlas estimate, a supported historical dimension and a successful walk are three independent claims. Model links include reconstructed positions. Closed leaves and fixed lifts have separate columns. Other links include proposals, exterior openings and partial fits. Read the individual basis in the access register before relying on any link.

The two review dates concern the named scope only. A reviewed stair in a mixed-use reservation says nothing about an adjoining bathroom. A walk date denotes a sampled path through the reviewed part. A blank means no such review recorded here. Earlier sprint studies remain valid references. The 391 scoped geometry reviews do not measure a completion percentage. After updating the atlas run `python3 plan/audit.py`. Check IDs against names after any renumbering and update the review notes and dates only after repeating the checks.

## Cabin research method

1. Start with C-74 and C-76. [DOBBYN](https://www.encyclopedia-titanica.org/rare-titanic-deck-plan-hints-at-astor-cabin-location.html) supports a pair of numbers in a proposed booking. It cannot establish a connecting door, the final occupants or which corridor leaf serves each room.
2. Register the [BONNELL passenger plan dated 29 March 1912](https://www.encyclopedia-titanica.org/titanic-plan-first-class-accommodation-caroline-bonnell.html) against the stair ends, casings and shell openings. Compare the [December 1911 A–F plan](https://www.christies.com/en/lot/lot-4720832). These listings establish that the plans survive. Obtain legible copies before tracing. Use at least three non-collinear controls and a fourth held back for checking distortion. Record the scan, pixel coordinates, scale, offsets and residuals in metres. Keep an unmatched number unplaced.
3. [SB, The Shipbuilder 1911, passenger accommodation](https://www.encyclopedia-titanica.org/passenger-accommodation.html) gives examples in figures 98, 99 and 101. The suite description includes three communicating rooms, two wardrobe rooms, bathing and lavatory facilities. Figures 100 and 102–104 concern special rooms. Distinguish a built-in wardrobe from a walk-in room. Use the approximate 11 by 18 ft room family as a check, never a repeated pitch. SB followed by digits denotes a figure number.
4. Give every traced enclosure its own ID and parent, including the linen cupboard, private bath and service recess. Assign one shared opening ID to the spaces on its two sides. Record clear width, sill, hinge side, direction, access restrictions and confidence separately. Keep a closed leaf closed until its destination and floor are safe. Of the original 94 C leaves, 90 remain placeholders. [S26](../sprint26.md) uses the numbered NARA14B court exhibit for the first four cabins and associated service rooms. SB51–58 refer to the machinery chapter linked there.
5. Close a deck by overlaying polygons on the usable hull section. Account for leftover slivers as structure, void, fitted storage or unresolved area. Check both sides of every wall, compare shell lights against room partitions and trace pipes, flues and stairs vertically. Review in both directions at seated and standing height. Keep unexplained gaps visible in the issue list.

## Machinery and service spaces

[MACH, inquiry machinery report](https://titanicinquiry.org/BOTInq/BOTReport/botRepMach.php) gives cylinder bores and stroke, two condensers flanking the centre turbine and associated pumps. [The ship description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php) ties the two wing engines to the K–L compartment. Hold017 and Orlop020 represent different heights of the same engine space. Hold018 and Orlop021 represent the turbine space. The [first machinery study](../sprint26.md#machinery-spaces) spans those levels. A cylinder bore is an internal dimension. Start at the shaft axes, tank top and foundations before sizing external castings, gratings, ladders and pipe runs. Keep the crane clearances and shaft tunnels in the section study.

[YARD, National Museums NI inventory](https://cms.nationalmuseumsni.org/sites/default/files/2022-09/Digitised-Olympic-and-Titanic-Ship-Plans.pdf) lists the following leads. These are catalogue records only. All accession numbers below have prefix **HOYFM.2010.73.**

| Item | Request and use |
| --- | --- |
| 79, 80 | Yard 401 lower general arrangement, tank top through Saloon Deck, 1/32 inch to a foot (1:384). Compare legibility and revision marks. Treat the two copies as one design unless changes are visible. |
| 93 | Tank top working drawing. Locate machinery and bunker boundaries. |
| 103, 56 | Turbine seating and additional columns. Tie the centre shaft and foundations to successive platforms. |
| 148 | Saloon deck girders between casings and forward hatches. Compare the structural grid with interior supports. |

[Archive enquiries and reproduction terms](https://www.nationalmuseumsni.org/collections/hw-archive) apply. Record the yard number, revision and date on receipt. Britannic and Olympic comparisons require checking differences in beam, outfitting and refit date. Keep licensed scans outside the repository. Commit measured observations, citations and original diagrams where permitted.

### Draft archive enquiry

> We are reconstructing Harland & Wolff yard 401, Titanic, in April 1912. Could you confirm the revision dates, legibility and availability of HOYFM.2010.73.79 and .80, including whether both faces are available and which copy best shows small partitions and labels? We would also like to identify the applicable ship numbers and revisions of .93, .103, .56 and .148. Are there associated accommodation or joinery plans showing cabin numbers, wardrobes, sanitary arrangements, D Deck dining furniture, lift shafts, service hoists or engine-room platforms? Please advise research-copy costs and terms for publishing original measured diagrams and derived 3D geometry in an open-source project.

## Other source keys

[INQ, British inquiry](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) anchors deck functions and routes. [PIANO, Steinway](https://www.steinway.com/news/articles/rms-titanic-five-steinway-pianos-for-the-ages) identifies the reception instrument. The local studies [S14](../sprint14.md), [S18](../sprint18.md), [S19](../sprint19.md), [S24](../sprint24.md) and [S25](../sprint25.md) explain registration, inferred access, comparisons and remaining conflicts.

[S27](../sprint27.md) registers the four fitted C Deck rooms and service pair to the port elevation.
