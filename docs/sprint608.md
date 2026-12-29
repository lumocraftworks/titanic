# The third-class waiting room and surgery beside No. 6

Stand in [the third-class stair hall](https://rmstitanic.app/explore/?start=AFTERD) on D and face forward. The port door leads to [the waiting room](https://rmstitanic.app/explore/?start=WAIT608). Cross through the inner door to [the surgery](https://rmstitanic.app/explore/?start=SURGERY608) and return through its own hall door. The waiting room and surgery were the two unidentified compartments in [study 35](sprint35.md#after-third-class-entrance-and-lower-landings).

Look [up from the E Deck passage](https://rmstitanic.app/explore/?start=HATCH608) to see the other side of the partition. The enclosed cargo opening rises through D to the weather hatch. **The new door connects the two medical rooms. It gives no access to cargo.**

![Plan of the two rooms and three doors on D beside the enclosed cargo opening, with a section from E to the weather cover](plan-608.svg)

## How the rooms were identified

The [June 1911 Shipbuilder, Plate IV](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up) labels the port waiting room and starboard surgery immediately between No. 6 and the after third-class entrance. It shows two doors into the hall and a third door in the centre partition. This contemporary Olympic and Titanic publication predates Titanic’s completion. The [comparative D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) is less legible here. The [publisher](https://titanicverein.ch/titanic/bauplane-olympic-titanic/) warns that the arrangements could differ between ships.

For Titanic specifically, [a medical history of her surgeons](https://pmc.ncbi.nlm.nih.gov/articles/PMC13290243/) places the separate third-class dispensary farther aft on D. The centre drawing in [A Quiet Sea, *The Bonds of Service*, page 13](https://www.aquietsea.org/pdfs/THE%20BONDS%20OF%20SERVICE.pdf#page=13), credited there to Titanic Deck Plans, identifies both rooms and all three doors. It is a later reconstruction. The sources may share underlying drawings. [Olympic’s third-class dispensary](https://markchirnside.co.uk/to-the-editor/) supplies a sister-ship comparison. Together these support the room functions and connections with substantially more confidence than the individual fittings. The surgery is a consulting room. The hospital near the second-class dining saloon is separate.

## Registering the doors

Crop Plate IV at (630,3080), 1,800 × 982 from the 11,120 × 5,600 scan. Render page 13 at 4,500 pixels high and crop 890 × 760 from (1450,2450). In both crops the bow points right and port is above. Approximate readings are in local pixels.

| Reference | Hall wall → hatch | Door in centre partition | Port wall / centre / starboard wall | Hall doors near rows |
| --- | --- | --- | --- | --- |
| Plate IV | 909–1008 | 930–958 | 363 / 466 / 581 | 416, 532 |
| Titanic comparison | 160–459 | 211–279 | 73 / 397 / 718 | 240, 563 |

Use each room’s 2.74 m fitted width to scale its hall door offset separately. The port readings give 1.33 m on both drawings. Starboard reads about 1.57 and 1.42 m. The paired 1.35 m axes are a clearance fit, previously 1.98 m. The 0.90 m wall openings retain 0.84 m leaves. Both swing into the hall. Their hinges are on the inboard jambs.

Project the midpoint of each centre door from the hall wall towards the hatch as a fraction of the 2.28 m fitted length. This gives 0.81 and 0.65 m. The new 0.78 m leaf at station 200.52 m is 0.72 m forward of the hall partition. It swings into the surgery. The two offsets must not be read as absolute measurements. Scaling the rooms directly against the 10 ft hatch length gives about 2.7 and 2.6 m respectively. The [separate hall and outboard registrations](sprint368.md) remain unresolved.

The later drawing suggests two slatted seats against adjoining waiting-room walls, a couch against the forward surgery partition and a cupboard beside it. The model fits a 1.50 × 0.536 m couch and reserves the cabinet as one unit. Its exact subdivision and hardware are unknown. The small square against the after starboard corner is represented as a **possible basin**. No item here has a verified Titanic photograph or measured profile.

## What the hatch evidence allows

[Exhibit 14b, Titanic profile](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg), in the [study 602 crop](sprint602.md), carries the vertical boundaries through the D level. The page 13 drawing marks the hatch as trunked. The four D partitions remain intact. Narrow fitted returns and an internal lining replace the temporary horizontal head above E. The lining stops 12 mm inside the forward wall and 10 mm ahead of the 48 mm after wall projection. Those are modeling clearances. The C weather cover and the [provisional E cover for passenger service](sprint605.md) remain closed. There is no walkable D floor within the enclosure.

[The dock rules and testimony](sprint541.md) support access while loading. [Roches’ account](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/) describes ladders in enclosed trunks and partial walls at E, F and G here. A [discussion of No. 6](https://www.reddit.com/r/titanic/comments/1dp8g4c/) suggests lower portable barriers and a forward ladder. The underlying detailed drawing was unavailable for verification. The D drawing gives no ladder axis, working clearance or lower landing. A working ladder could coexist with closed covers between loading operations. Its arrangement and availability at sea are unresolved. X337 remains proposed and [Orlop026](sprint338.md) remains separate from the shaft tunnel and the passenger walk.

## Verification

Run `node viewer/check-608.mjs` after the export and route survey. The test checks all three swings at one-degree intervals, the medical circuit in both directions at 1×, 3× and 6×, manual and guided operation at 20, 30 and 60 Hz, and seated and standing views. It checks 1,537 columns between the E boards and C steel, the four sides of the trunk and the separate cargo graph. The two original assemblies retain numbers 422 and 423. X1872 adds assembly 1643. Historical hardware and the detailed layout remain partial in the audit.

[Browser test 608](../viewer/test-608.mjs) opens X1872 from the waiting room, enters the surgery and backs out. It checks the room identity on each side and the streaming diagnostics at 6× speed in both desktop and touch layouts.
