# Study 244 · Portlights from D to G Deck

## Comparing the two sides

Use [Read's starboard profile, page 1](https://titanic-cad-plans.website/titanic-plans/) and [port sheet, page 2](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf). The [existing transcription](skin.md) gives station, offset from local B sheer and nominal outside diameter. Preserve the differences between sides. The two suppressed marks at the D landing are still excluded. A closed symbol can represent another fitting. The 1,210 symbols are candidates from a modern drawing, not a verified yard count.

For a visual check, compare the port side near the stewardesses' quarters at station 64.65 m with the starboard second-class rooms at 80.25 m. Look from the passage side toward the shell, then inspect both from outboard. [Project 401](https://titanichg.com/project-401) lists separate crew and passenger galleries. Use these to investigate whether port surrounds were recessed into paneling and where hinges and dogs were set. No measured correspondence with an individual rendering is established. Hinge position, fastening ears, collar section, brass tone and iron finish remain comparative. No textures or moving deadlights were added.

## Disposition of 853 previously backed marks

The [survey](../exterior/ports244.json) stores side sign, station, measured centre height, nominal outer diameter, deck and treatment or observed blocker. Match to the [compartment register](spaces/ports237.csv) by side, station, height and deck. A nearest reservation is a search lead, even where its plan gap is zero.

1. Probe the original shell and six regional exports from 100 mm beyond the pane to 1 m inside it. Use three offsets on each axis, at zero and ±25% of the measured pane width or height. Of 466 positions with only the loft behind the glazing, two at station 91.50 m intersect the model waterline. Hold those. Open 464 with short sleeves following the local skin.
2. For E Deck check the 13.50 m outboard wall in [the lower room model](../exterior/lower36.py). At 66 more stations, a five-by-five grid at 0, ±25% and ±49% picks up both 13.463 and 13.537 m faces without another opaque obstruction except the outer frame and hull. Extend those sleeves through the lining. Preserve furniture and partitions.
3. Stream collars by region and deck, hinges and dogs in the near-detail files, and the earlier [187 screened sleeves](sprint237.md) by region. The aperture and glazing remain in the permanent model. Bore radii of 38.3% of the symbol diameter, or 31% for the large flattened frames, leave room for the retaining bead. These working dimensions remain adjustable. The first eye-level check at PORT244 showed an angular rim. A 24-sided inner ring now fits within the eight-sided structural cut. Its radius is the cut radius times cos(π/8). Hinge ends and fastening ears follow the local surface. Their exact forms are provisional.

| Treatment | Count |
| --- | ---: |
| Opened on D / E / F / G | 115 / 184 / 148 / 83 |
| Remaining lining or furniture review | 250 |
| C Deck upper plating | 65 |
| Stern rim interference | 6 |
| Loaded draft conflict | 2 |

The 323 holds remain visibly backed. Reconcile the individual room faces, upper strakes, stern curvature and loaded draft before cutting them. The 170 C cabin lights and 187 screened lights were already open. There are now 887 modeled through ports across these three groups.

## Reproduction

Run `node viewer/window-audit.mjs`, `node viewer/register233.mjs` and `python3 plan/ports237.py` for the inventories. The raw exterior disc tag remains constant. Use the grouped disposition in the review menu for the opening test. Run `node viewer/check-237.mjs` and `node viewer/check-244.mjs` against the exported ship. The latter checks 9,540 local two-way probes and 2,120 rim samples. All 9,540 cross both shell and aperture. Of these, 9,538 clear the entire test segment. At light 1429, starboard E Deck station 130.40 m, the lower forward offset in each direction meets a bunk at x 13.325–13.360 m, at least 95 mm inboard of the collar. Preserve the bunk pending a room-specific furniture comparison. A local sightline cannot establish access to the room or visibility from every berth.
