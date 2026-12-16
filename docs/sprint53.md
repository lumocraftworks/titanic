# Study 53 · Evidence for rooms and doors

Select the evidence button under the location in the walkthrough or press **Shift R**. Aim at an operable door to include its station and the limits of the reconstruction. In Plan, expand a door or threshold record to see linked moving panel numbers and candidate openings across the ship.

## What each source can establish

* **Purpose.** Locate the room label and neighbouring features on a dated Titanic plan. Check the deck, side and revision. The B Deck strip of [court exhibit 14b, NARA 5722336](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) supports the numbered rooms. See the [B-93 through B-98 registration](sprint43.md). On F, the [British inquiry](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) establishes a group of 64 second-class rooms. It does not locate each partition. The precise assignment in a repeated bank can still be provisional.
* **Boundaries and access.** Register a plan against two fixed landmarks and check a third independently. Record offsets, uncertainties and drawing conflicts. A passage line may lead through an open arch. Look for a jamb, door symbol, swing or explicit schedule before adding a moving panel. Record each side independently.
* **Appearance.** Seek a located photograph, door elevation, yard specification or surviving fitting with provenance. Match the opening by its neighbours and the direction of view. Record leaf count, glazing, width, hand and finishes separately. The [Shipbuilder illustrations](https://www.encyclopedia-titanica.org/passenger-accommodation.html) inform period detailing. The [Hahn model guide, A5 and B4–B5](https://titanic-plan.de/downloads/photo-etch-guide.pdf) distinguishes several door types. Neither reference establishes a specific glass diameter at the forward Grand. Olympic and Britannic comparisons must identify the vessel, date, refit status and local differences.
* **Fit.** A mesh test or a successful walk only verifies the model. Preserve the source URL, archive ID or page, registration, reviewer decision and unresolved properties when updating viewer/evidence.js. Rooms without an individual attribution remain unverified even if a nearby room is well documented.

## Door findings

| Access | Current treatment | Evidence still needed |
| --- | --- | --- |
| Boat X776 and X777 | Two moving leaves each side. The [Boat Deck plan](https://www.encyclopedia-titanica.org/titanic-deckplans/boat-deck.html) guides the side entrances. | Confirm the division, round lights and swing against the entrance elevation. See [Study 35](sprint35.md). |
| A X784–787, B X792–793 and E X858–859 | Eight Grand Staircase access records with route samples nearby and no moving leaf linked. | Distinguish open passage, missing link and missing joinery. Keep the unequal transverse offsets on E under review. |
| B X1222–1225, X680 and X684 | Six passage leaves, three places on each side. [B Deck registration](sprint42.md) uses the baize doors at the passage ends. | Confirm finishes and hand. An interior baize door need not match a weather entrance. |
| B X248 and X261 | Two boarding lobby pairs with mirrored hardware. | Exact glazing, width and finish remain provisional. |
| A X245 and X258 | Removed solid walls behind both registered leaves at station 62.5. Starboard reaches the existing forward gallery. Port enters a 1.90 m long trial recess ending at x −4.91 m. | Check the [comparative A plan](https://titanicverein.ch/wp-content/uploads/2012/12/planadeck.pdf) against a yard arrangement before extending into service space. The recess and both lights are estimates. |

## Reproduction

The [opening register](spaces/openings53.csv) compares 826 door and threshold records with the [assembly schedule](spaces/doors32.csv). Of these, 242 lack a linked moving leaf. These include open passages and possible schedule omissions. Each row is an opening, so a reflected pair normally contributes two rows. A candidate must be on the same deck and within 150 mm of the reflected transverse and longitudinal coordinates. This is a search tolerance. Matching families do not certify hand, style or historical symmetry. See the [officers’ exits](sprint32.md) for a documented offset.

Run node viewer/door-audit.mjs, python3 plan/openings53.py and node viewer/check-53.mjs. After reviewing a schedule change regenerate each register with --write. The mesh test checks the 19 round-glazed leaves from each face at the centre, inside the pane, on the metal lining and on the timber. The old solid panel with discs could not pass this test. The aperture has one transparent pane. The retained 274 mm clear diameter is a modelling estimate.

The integrated survey includes 3,923 directed traces and 1,255,288 body probes. The landing inside A034 establishes access to its edge only. No E–G gap reopened. Use check-29 for all moving assemblies, check-35 for the Boat Deck pairs and check-30 for the boarding lobby.
