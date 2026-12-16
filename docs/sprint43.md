# Sprint 43 · The after cabins and B Deck service rooms

Start at **BAFT** in the after Grand Staircase hall. Walk outboard to B-93 and turn aft past B-95 into B-97. On the port side the equivalent run ends at B-98. Use **E** or **Open** at each door. Search **WR58** to inspect the wardrobe from inside, **BT99** for an end bath, **BSCULL** for the scullery or **BVESTP** for the port second-class entrance.

## Reading the plan

On the [B Deck strip of court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) the bow is to the right and port is above the centreline. Read the small numerals and abbreviations alongside the [plan key](https://www.encyclopedia-titanica.org/deck-plan-key.html) and [passenger accommodation notes](https://www.encyclopedia-titanica.org/passenger-accommodation.html). The following stations are model coordinates in metres increasing aft. Partition positions are estimates fitted between existing landmarks.

| Area | Evidence and reconstruction |
| --- | --- |
| B-93 to B-98 | Three rooms on each side between the after hall and restaurant service bulkhead. The transverse entrance at 129.84 leads into a short alley. Three equal 2.40 m bays span 129.00–136.20. Each has a pair of 1.97 × 0.76 m lower beds. The three-berth marks in the last pair are represented by folded uppers. The folds, washstands and desk positions are inferred. |
| Outboard twins | Repeated W.R. compartments in the accommodation banks between the private promenades and the after hall. The model repeats a 1.42 × 1.49 m wardrobe at the inboard corner of each of 24 bedrooms. Each has its own leaf, shelf, rod and hooks. Exact joinery and repetition are inferred. |
| B-99 to B-102 | Four end baths face the crossings at 83.10 and 93.70. The cabin doors still face 88.40. The adjacent pockets at 79.84–82.55 and 94.25–98.15 contain a steward station, sanitary rooms, pantry and service WC. The distribution of small fittings and subdivisions is provisional. |
| Restaurant service | Follow the port galley past the fish store, larder, chef’s office and confectionery to the scullery. The opposite bank has the chef’s larder, fruit and flowers, wine room and company office. The connecting aisle at 140.70 clears the service spiral. Labels inform the grouping. The divisions, shelves, range and working surfaces are approximate. |
| Second class | Two promenade openings on each side lead to the entrance hall, one through a vestibule. The direct crossing stays at 162.60. The vestibule opening is at 163.88. The bar to port and lavatory to starboard project aft of the smoking room beside No. 4 hatch. The outer entrance leaves are represented by open thresholds. |

## Limits and checks

The model retains the existing starboard shell closure near 134.80 at B-97 pending better exterior evidence. Window placement, small sanitary stalls, working equipment, hardware and door swings need further evidence. The arrangement does not establish passenger permission to enter service rooms.

Run `node viewer/check-43.mjs` to check 101 distinct numbered spaces from B-1 through B-102 with B-13 omitted. This includes the two suite sitting rooms. The check also verifies wardrobe boundaries, lower beds in B-93 through B-102 and floor fitting separation. The atlas groups some individual rooms into larger reservations.

Run `node viewer/check-routes.mjs --survey`, regenerate the planning layer and run `python3 plan/paths37.py` before `node viewer/check-42.mjs`. The latter exercises both directions at 1×, 3× and 6× and checks the route graph from the forward hall. Use `node viewer/check-29.mjs` to exercise the moving meshes.
