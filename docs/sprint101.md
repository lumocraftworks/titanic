# Study 101 · Forward entrance and whole journeys

## A wall between boarding doors

On [US National Archives 5722336, exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg), use the [study 54 crop](sprint54.md) of B Deck. In a 468 by 580 preview with bow right, follow the inner lobby walls at rows about 132 and 451 between B-48/49 and B-52/51. Both sides have **two** pairs of swing arcs. The outboard boarding openings and the baize passage doors are on other walls. Study 54 supplied two pairs per side but the adjoining study 30 wall already had a pair. That left three per side.

Map the forward and aft wall returns (columns about 317 and 133) to the existing stations 53.46 and 64.60 m. Door centres near 264 and 178 give roughly 56.67 and 61.88 m. Use 56.67 and 61.86 m for the two wall modules, retaining 1.68 and 1.75 m rough openings. Allow several tenths of a metre for line reading and registration. Neither the widths nor the light patterns are yard dimensions. X1177/1178 and X248/261 are the active pairs. Keep X792/793 as closed review markers on the intervening wall. The open floor across the foot of the stairs continues to both longitudinal passages.

The first eye-level comparison also showed an exposed strip above the forward leaves. Use the aft module’s 2.12 m lintel and 2.081 m leaf on both pairs. Match the circular panes provisionally. The exhibit establishes neither their presence nor their diameter. The lateral rays in check-17 test the two openings, the wall between, the seam and the heads. Check-53 inspects both faces of 23 glazed leaves across the model. Check-29 inspects the hardware and motion of the paired assemblies.

![Port wall from the foot of the stair](views/review101/101-WALL101.jpg)

## How a bedroom is reconstructed

Start with cabin number, boundary and doors on the registered plan. Check capacity, distinguishing a folding upper berth from an independent lower bed. Use an identified Titanic interior or a legible furniture plan when possible. Cross-check windows, communicating doors and the camera direction before assigning a headboard wall. A sister-ship picture establishes a possible layout. A photograph of one room cannot certify a whole row.

[Study 28](sprint28.md) uses a wall search for the repeated cabins. The [fitter](../exterior/fit28.py) normally tries a fore-and-aft bed first and gives transverse beds priority for the special C group. It tests space around doorways and existing fittings. Individual fits such as [C-41](sprint90.md) override the repeated pattern. The [study 98 register](spaces/returns98.csv) separates approach side from pillow end. C-95 has opposing heads. This is a feasible arrangement only. A direction derived from the mesh is evidence about the reconstruction.

[The Shipbuilder, June 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes washbasins in single-berth first-class rooms and in suite and special rooms. Check figures 91–93 and 105–111 before assigning a basin to a specific wall. A private bathroom is a separate question. The [numbered schedule](spaces/cabins67.csv) and the 215 repeated washstands checked in study 67 have different scopes. The bespoke suites use a separate generator. Refreshing the schedule also picked up the moved C-15 basin, now fitted with a mirror cabinet. That raises the tested cabinet count to 163.

[First-class stateroom styles](https://en.wikipedia.org/wiki/First-class_facilities_of_the_Titanic#Staterooms) include painted panels as well as richly worked woods. Use this as a research lead. The contemporary plates identify C-76 with Italian Renaissance work and C-84 with the Adam style. Before adding panel fields, mouldings and cornices, trace the visible bays relative to beds and lights. Leave undocumented species, colours and unseen walls open.

## Two benchmark rooms

| Criterion | C-76 · C077 | G Deck · R36-207 |
|---|---|---|
| Located | Pass for the numbered plan | Partial, after third-class bank with an inferred subdivision |
| Enclosed | Pass for tested surfaces and openings | Partial, needs the individual ceiling and wall ray survey |
| Accessible | Partial, Grand connection and six fixture returns | Partial, Boat network and 12.5625 m local approach |
| Furnished | Partial, two beds, vanity with basin, sofa, table and seat. Check separate dressing table and wardrobe room | Partial, two bunk units. Compare wash gear and luggage space |
| Detailed | Partial, turned posts and bed ends. Interior panelling remains to trace | Open, inspect berth rails, grille and hooks against the illustration |
| Verified | Open, need Titanic-specific comparison | Open, need room-specific evidence |

Compare [Robert Welch’s Olympic C-76, 1911](https://commons.wikimedia.org/wiki/File:Olympic_C-76.jpg) with the fitted heads under the two port lights. Both are transverse beds. The [third-class brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) is comparative artwork. See [study 59](sprint59.md). Neither benchmark earns a new historical sign-off.

![C-76 looking to port](views/review101/101-CABIN98.jpg)

## What a connected journey means

[Journey register](spaces/journeys101.csv) contains 27 route checks plus 311 fitted rooms. Rebuild with node viewer/check-routes.mjs --survey, python3 plan/paths37.py, python3 plan/access35.py and node viewer/check-101.mjs --write101. Run the last check without the flag to detect regressions. The graph joins sampled positions rounded to decimetres on the same viewer level. Each edge has a reverse entry. The count is graph steps, not metres. The level sequence includes internal stair and half-landing codes. Search chooses fewest edges. Same-level checks stay on that level.

Each fitted room needs a survey node strictly inside its bounds within 0.55 m of a local path endpoint, a graph path from Boat Deck, and a separate entry in the [stair trials](sprint93.md) or [return trials](sprint97.md). Survey edges assume open doors. These are connectivity tests, not continuous simulated playbacks with every door shut. Access permissions in service remain an independent historical question.

* Both promenades connect to bow and stern. The foredeck trial now passes aft of the [brake rods](sprint99.md) at station −16.42 before turning toward the stem.
* The forward and after B entrances connect on B alone. Both C benchmark approaches from the forward passage stay on C. The engine room, shaft tunnel and after return connect on the machinery level.
* Scotland Road reaches the crew wash area on E. The forward crew spiral connects E through F to G. The graph detours via passenger areas between those two tests. Investigate the forward division before claiming a direct crew passage.
* All six firing floors reach Boat Deck on the wider network. The dedicated casing escapes X295–310 at three-ID intervals remain illustrative. [Inquiry evidence](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) supports escape destinations. The [study 52 sections](sprint52.md) are excluded from graph edges. No automatic promotion of access status.
* The two closed wall markers raise unmatched points from 549 to 551. These are review locations, not 551 missing doors. Of 959 reservations, 834 have main samples, 13 separate samples and 56 are voids. The other 56 include 41 without a walking area and 12 without clear samples, plus the basin, a flight and one standing location.
