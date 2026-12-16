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
