# Sprint 27 · Matching the view from both sides

## Port C Deck

Use **W27** for the view between the beds in C-76. Compare [standing](views/review27/W27-standing.png) and [seated](views/review27/W27-seated.png), then step back to [the bedroom](views/review27/C76-standing.png) or visit [the bath passage](views/review27/CBATH-standing.png).

[The Shipbuilder, passenger accommodation](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes the paired first-class lights and gives 22 × 17 inches. We read that as 559 mm upright by 432 mm across, using the flats visible on [Bob Read’s port elevation, sheet 2](https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf). The drawing is a modern reconstruction. The clear aperture interpretation, recess, sill, hardware and 78% clear diameter on the small round marks are estimates.

On sheet 2 the bow points left. At 216 dpi use s = 92.06 + (pixel x / 3 − 2889) / 19.685 metres. The crop starting at (7560,4155) shows small marks at local x ≈ 570 and 624, then six large lights. Those first two land at 82.96 and 83.87 m. Follow the same row aft to the next small pair at 96.55 and 97.50. As a direct check, at the same resolution crop (8680,4155) to 1100 × 140 pixels. The ten marks at local x ≈ 38, 146, 254, 308, 362, 470, 577, 685, 793 and 901 follow the two large, two small, six large pattern. In [US National Archives exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) the bow points right. Match the narrow bath and WC between C-74 and C-76 to this second pair. The six large lights before the next small pair serve three bedrooms. This is a proposed registration. The rhythm repeats.

| Space | Station interval m | Centres m aft |
| --- | --- | --- |
| C-74 | 92.06–95.51 | 92.90, 94.75 |
| Bath | 95.51–97.04 | 96.55 |
| WC | 97.04–97.98 | 97.50 |
| C-76 | 97.98–101.15 | 98.40, 100.25 |
| C-78 | 101.15–104.80 | 102.05, 103.90 |
| C-80 | 104.80–108.04 | 105.70, 107.55 |

This supersedes the absolute stations in [study 26](sprint26.md). At 0.0246 m/px, anchoring exhibit column 6621 to 97.025 m predicts 92.50, 95.75, 98.30, 101.63, 105.02 and 108.19 m for the six main partitions. The fitted partitions differ by up to 0.48 m to keep frames clear. The cross passages at columns 6837 and 6587 would project to 91.71 and 97.86 m. The wider circulation study still has 88.4 and 95.5 m. Resolve these against a common shipyard frame before extending this registration.

The shell and lining take their cuts from the same ten records. Walking collision remains continuous. Run node viewer/check-27.mjs on a fresh export for five through-rays and four border rays per opening, including fine detail. Run node viewer/check-26.mjs for the twelve connecting thresholds and node viewer/review-27.mjs for paired browser views.

## D Deck inner windows

[The Shipbuilder](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes groups of six and four outer lights behind special diffusing inner glazing in first-class dining and reception. [The separate elevation schedules](skin.md) show stacked pairs, some up to 50 mm apart longitudinally after rounding. For each lower centre in the 60–107 m study find its unique upper neighbour within 60 mm. Average their absolute heights and stations. This registers 28 inner panels per side to 112 outer marks. The rhythm is particularly clear at 75.65–89.40 m with groups of two, three, two and three columns. The reception end is less regular. The joinery pattern and division into individual panels remain estimates.

The former 0.93 m panes with 1.17 m heads overlapped at pitches down to 0.85 m. Cap width at pitch minus 140 mm and keep the last reception frame clear of the 73.2984 m bulkhead. Reduce the span of the full-height bay dividers by 250 mm at their outer ends to leave the lining clear. This preserves [the seating plan](sprint25.md) and its inboard divider stations. It is an inferred construction detail. At the second-class saloon, 13 port and 12 starboard inner lights now use the individual elevation heights, including the port-only mark at 156 m.

These windows retain closed backing. The checks compare registration and visibility of the room faces. The special optical glass and concealed light wells still need sections.

## Shipwide audit

The [audit CSV](spaces/windows27.csv) has 2,000 rows. These count model components, open frames and rejected candidates. A single opening may have several rows. Even a perfect match to these controls could miss something absent from the source register.

| Area | What was checked | Limits |
| --- | --- | --- |
| Both hull sides | 607 port and 601 starboard centres match the [profile register](../exterior/openings.json) individually. Five rays per surface light check the pane against the hull mesh. | 1,198 remain surface treatments. The other ten have through cuts. Two further candidates at 55.70 m conflict with D landing doors. |
| Large C lights | 66 port and 65 starboard symbols above 600 mm outer diameter. Eight in the fitted cabins and 123 elsewhere use the 22 × 17 inch interpretation. The 123 have 984 independent probes on the inner bead. | Applying the large-light pattern beyond the fitted rooms is an inference. A 3 mm overlap on each side holds the surface pane behind the bead. |
| D and lower rooms | 56 first-class double rows, 25 second-class singles, 29 lower dining and 21 forward shelter singles. | Interior panels can conceal differing exterior rhythms. The test verifies centre correspondence. |
| B | 140 exterior widths and stations, including 29 private promenade bays. All 21 restaurant-side inner panels match an exterior bay. | [Private promenades](sprint12.md) and [restaurant](sprint22.md) have different treatments. Width does not establish the sash mechanism. |
| A | 22 straight inner sashes match exterior stations and widths. 18 projected faces match reading and lounge outlines. 32 paired faces represent 16 smoking-room windows. | See [public rooms](sprint20.md) and [smoking room](sprint21.md). The 84 lowered promenade sashes are frame positions. |
| Open frames | 16 covered C lights, nine bridge shelter openings, five wheelhouse lights and six wing cab lights. | Derived from [bridge and profile controls](skin.md) and [covered promenade](sprint10.md). Open frames describe the viewer state. |
| Other glazing | 306 components include stair domes, cabin fronts, gym, officers’ rooms, door lights, screens, deck lights and skylights. | These retain their existing study evidence. Each needs an independent drawing or image check before claiming as-fitted accuracy. |

Run `node viewer/window-audit.mjs` after the viewer build. Use `--write` to regenerate the register and inspect its diff. The script reads every exported glass and pane group and joins connected triangles within each mesh. It excludes 1,324 components assigned the same material on lamps, glasses, mirrors and equipment. Curved shells and connected domes can span multiple panes. Frame-only entries come from layout controls. Future windows using other materials or names require explicit additions.

Stations increase aft. Negative x is port. The vertical band uses centre height relative to local B sheer and approximate deck breaks, so split levels and roof lights may belong to rooms below. Span is the larger horizontal bounding extent. Rise is the vertical extent. Open-frame rows use nominal dimensions. Blank coordinates are unmeasured. The suppressed rows give symbol size. The probe column reports five broadside rays for surface lights or four local wall-clearance rays on 359 side panels. Blank cells have no such test. These probes exclude furniture and moveable fittings.

Blender 4.5.17 LTS reopened the regenerated scene. The GLB build, checks 09–27, skin and travel passed. The route run covered 1,066 directed paths. The depth survey after the dining window changes flagged zero of 4,215 camera stations. The subsequent exterior bead revision was checked separately with the registration, ray and route tests.
