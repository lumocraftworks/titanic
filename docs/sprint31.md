# Study 31 · C-39 and the starboard return

## What changed

In [study 30](sprint30.md), C-35 and C-39 shared the 3.86 m strip between the Grand and the starboard lining equally. After wall clearance that left only 1.76 m per lower bed. That was an artefact of carrying a rectangular entrance hall too far forward.

On [NARA 5722336, Titanic exhibit 14b, Shelter Deck C](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg), locate the starboard block immediately forward of the purser's office. Read toward the right, with the bow forward. C-39 lies against the shell, C-37 forward of it, C-35 inboard with the bath and WC aft of C-35. Door symbols indicate a short approach by the office. The sheet supports this ordering and three places per room. Its revision and final installation remain uncertain. The [June 1911 Shipbuilder, figs. 109–111](https://www.encyclopedia-titanica.org/passenger-accommodation.html) gives a comparison for the lower pair and stowed upper.

| Control | Previous | Current |
| --- | --- | --- |
| C-39 longitudinal limits | 49.25–52.62 | 49.68–52.62 |
| C-39 transverse limits | 11.31–13.24 | 9.38–13.24 |
| C-35 longitudinal limits | 49.25–52.62 | 48.00–50.57 |
| C-35 transverse limits | 9.38–11.31 | 6.45–8.62 |
| C-35 and C-39 lower bed lengths | 1.76 | 1.97 |
| C-39 approach | Through C-35 | From the Grand via the 0.76 m branch |

All values are model metres. The adjustable partition fit in exterior/accommodation.py holds the office boundary at 52.62 and the C-39 lights at 50.05 and 51.90. It continues the forward alley boundary at x 6.45 and uses a rectangular branch in place of the tapered divisions on the drawing. The 0.70 m clear opening, swing choices and shared sanitary compartment are inferred. The bath door opens to the hall in this version. Service access and possible private communicating doors remain unsettled. Do not infer a standard bed length from the numeral 3. The 1.97 m frame matches the longer trial beds already used on this deck.

Each room has a washstand and two lower beds with an upper folded against the forward partition. C-37 and C-39 also have writing tables and chairs. The selection and fit in exterior/fit28.py are comparative and provisional. See the [inventory](spaces/cabins28.csv).

## Check the fit

Search C39 and step out into the branch. Turn forward to C-37 or aft to the Grand. Walk inboard around the bath to reach C-35. The old Grand slab supports the new inner spaces. C334 is its starboard return in the atlas. Access IDs may shift with regenerated thresholds.

Run node viewer/check-31.mjs for both directions at 1×, 3× and 6× with C-35 closed and open. The C checkpoint passed 36 walks, 263 threshold checks at three speeds both ways, 835 furniture bounds, 850 through-light and 680 edge probes. The grid walk with room doors open reached every C start and threshold. The mesh survey passed 1,616 directed walks. Reproduce with viewer/check-28.mjs, viewer/check-29.mjs, viewer/reach-28.mjs --doors and viewer/check-routes.mjs --survey after rebuilding Outfit and Spaces.

## Furniture review

[C-39](views/review31/C39.png) · [C-35](views/review31/C35.png) · [C-37](views/review31/C37.png)

The same furniture generator serves 160 basin stands and 64 desks in the C Deck fit. The basin now has an inner surface, rim, drain and two downturned taps with handles. A drawer face and pull sit below the top. These are adjustable interpretations based on the [comparative furniture study](sprint29.md). The fittings and tap arrangement have no cabin-specific attribution.

## Behind the starboard gym doors

[From the entrance](views/review31/FIT.png) · [Paired cycles](views/review31/CYCLE.png)

The former solid block ran from 62 to 80.4 m. The doors both opened against that block. The [Browne exterior](https://commons.wikimedia.org/wiki/File:Titanic_outdoor_gym.jpg) and [Read sheet 6](https://titanic-cad-plans.website/titanic-plans/) support the starboard face. See [study 16](sprint16.md) for registration. In exterior/gym31.py each station is the expansion reference plus (909 − column) × 0.9144 / 23.57 m. Columns 466 and 419 put the doors at 65.0762 and 66.8996 m.

[The Shipbuilder, June 1911, passenger accommodation](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes a 44 × 18 ft gymnasium, 9 ft 6 in high, aft of the entrance. The comparative dimensions convert to 13.41 × 5.49 × 2.90 m. Holding the casing and deckhouse fixed and placing a division between the doors at 66.22 gives Boat040 an envelope of 14.18 × 5.16 × 2.88 m before linings. That leaves about 0.77 m extra length and 0.33 m less width. A narrower division fit would need evidence for the entrance recess or a different casing boundary. Boat078 covers the 4.22 m forward remainder. Its separate use, shelf and bench are provisional. X303 remains an inferred fidley escape marker on the casing boundary. It does not establish a door into the gym.

The journal mentions eight windows. [Read's Titanic window comparison](https://rms-titanic.fr/otb/glossaire/titanic_windows_boat_deck_first_cl_entrance_%26_gymnasium.pdf#page=7) supports the six starboard arches and one aft light already registered in [study 18](sprint18.md). Retain those seven, with clear openings through the wall, 0.66 m sills and 30 × 64 inch frames. No position has been assigned for an eighth.

[Browne's photograph of McCawley](https://commons.wikimedia.org/wiki/File:Titanic-gym.png) documents rowing aboard Titanic. The Shipbuilder describes cycling, rowing and riding machines. [Jody Rosen, Two Wheels Good, chapter 12](https://erenow.org/modern/two-wheels-good-history-mystery-bicycle/12.php) describes the paired cycles, flywheels, shared 440-yard indicator, rowing machine and camel. The common dial uses two hands and 44 simplified ticks. Its exact scale markings, the machine shapes, the pulley, bars, bench, orientations and floor positions are working assumptions. The apparatus is static. Keep a clear central route from the starboard entry to the aft window.

## Reproduction

After rebuilding, run `node viewer/check-31.mjs` for cabin and gym routes and `node viewer/check-30.mjs` for B Deck isolation. The first trial placed the forward bench across the partition. Turning it athwartships keeps the footprint inside Boat078. A B Deck traversal also caught an erroneous gym door collision below the Boat Deck. The two leaves now act only on T. Check the window openings with `node viewer/check-18.mjs` and `node viewer/window-audit.mjs --write`. Capture the five views with `node viewer/review-31.mjs` against the preview on port 4184.

Final checks passed 36 cabin and 18 gym traversals at three speeds, 84 B suite traversals and 1,622 directed survey routes at 4,983 camera stations. The C Deck grid reported zero unreachable targets over 154,292 samples. Seven gym panes cleared four wall rays each. The atlas has 877 volumes and 1,203 access records. Its 73 existing hatch intersections remain open for review.
