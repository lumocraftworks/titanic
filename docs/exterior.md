# Exterior study 01 · geometry review

**Archived baseline.** See [study 02](routes.md) for the revised deck heights, sheer, apertures and routes. The current generator and controls build study 02.

This is a connected, full-length study of the April 1912 arrangement. The [editable scene](../exterior/Titanic.blend) and [controls](../exterior/controls.json) extend the [forecastle registration](forecastle.md). See [walkthrough](walkthrough.md) for the test route. The numbered controls below support comparisons. Do not treat the hull mesh as measured offsets or use the trial routes to draw conclusions about passenger access.

## Datum and scale

One Blender unit is one metre. The origin remains on the centreline at the aft forecastle break on B Deck. X increases to starboard, Y forward and Z up. The tables use s = −Y, distance aft of the break. The GLB maps (X,Y,Z) to (X,Z,−Y). The reference stem is s = −38.10 m. The local keel guide is Z = −22.45 m. Neither this baseline nor frame locations are approved for independent sections.

| Control | Evidence and use |
| --- | --- |
| Length overall | **Documented in secondary sources** · [Navesink Maritime Heritage Association](https://navesinkmaritime.org/page-1228203) and [Atlantic Liners](https://atlanticliners.com/white_star_home/titanic_home/) give 882 ft 9 in = 269.0622 m. Use for stem to stern. The stern ends at s = 230.9622 m. |
| Profile grid | **Inferred** · [NARA-DECKS](https://catalog.archives.gov/id/5722336), court exhibit 14, upper profile, date and revision unconfirmed. A.P. ≈ column 1566, F.P. ≈ 12096 on the 13,249 × 11,481 scan. The 850 ft B.P. title gives 259.08 m over 10,530 px. For a frame at column u, Y = 38.10 + (u − 12120) × 259.08 / 10530. The approximate stem is column 12120. Signed frame numbers and raw columns are in controls.json, positive forward. The central mark near 6830 lands at Y ≈ −92.06 m. |
| Frame controls | **Inferred** · 21 approximate labelled controls from 144 aft to 152 forward, sampled along the bottom of the upper profile. See the Blender collection named Frame controls. The changing pitch near both ends rules out repeating an assumed uniform interval. Confirm the numbering and each intervening frame against HNW-STRUCTURE before construction. |
| Width | **Inferred** · Title breadth 92 ft = 28.0416 m. C plan half-widths use approximately 81.6 scan pixels per metre of half-breadth, taking the full outside span and dividing by twice the transverse scale in the bow study. Centreline mirrored. At columns 1250, 1600, 2000, 2600, 4500 and 6000 the measured spans are about 449, 786, 932, 1049, 1131 and 1150 px. These give half-widths 5.50, 9.63, 11.42, 12.86, 13.86 and 14.09 m. Smooth and round to the maximum title half-beam of 14.02 m. Station positions are approximate, registered from the stern and stretched to the known breaks. |
| Vertical controls | **Inferred** · NARA title 64 ft 6 in to shelter deck = 19.6596 m. [BOT-1912](https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) Boat Deck paragraph gives about 92 ft 6 in above keel at its low point = 28.194 m. Trial levels C −2.75, B 0, A +2.90, Boat +5.74 m put C 19.70 m and Boat Deck 28.19 m above the local keel. These are approximate comparisons with different endpoints. The 4 cm C difference is retained. The chosen sea level −11.8 m is for context. |

## Breaks and upper works

**Documented** · BOT-1912 B and C paragraphs put the forecastle at 125 ft, the two wells at about 50 ft each, the continuous B section at 550 ft and the poop at about 105 ft. Their sum is 880 ft, 2 ft 9 in short of the overall length. **Inferred** · Preserve the forecastle length, forward well, central B span and poop and put the remaining 0.8382 m in the aft well. This is one convention for registration. Printed dimensions and outline extremities need not share endpoints.

| Part | Working s range in m | Basis |
| --- | ---: | --- |
| Forecastle | −38.10 to 0 | 125 ft |
| Forward well | 0 to 15.24 | about 50 ft |
| Central B Deck | 15.24 to 182.88 | 550 ft |
| Aft well | 182.88 to 198.9582 | residual ≈ 16.08 m, break rounded to 198.96 |
| Poop | 198.9582 to 230.9622 | about 105 ft |
| Bridge and Boat Deck | 19.81 to 172.2 | inquiry bridge setback 190 ft and about 500 ft overall. The central bridge starts at 19.8 and the outer platform starts at 23 to admit the trial stairs. |
| A promenade study | 19 to 176.4 | inquiry about 500 ft, model 157.4 m includes landing extensions. Review against the A plan and its aft projection. |

**Inferred** · On a profile crop from (800,900) at 1/8 resolution, stem ≈ 1416 and stern ≈ 48. With 1368 px for 269.0622 m, the lower funnel axes read approximately 1025, 843, 656, 476 px from the crop left. Use s ≈ 38.8, 74.6, 111.4, 146.8 m. Profile top near row 112 and keel near 382 give about 53 m above keel. Model funnel tops are at +30.4 m. The mainmast near 285 px gives s ≈ 184.4 m, rounded to 184.6. Mast heights and taper are nominal. The existing foreground foremast at s = −4.3 is a clearance placeholder. The profile suggests a foot closer to the break. Check the rigging plan and No. 2 hatch alignment before adopting a station.

**Inferred** · The Boat Deck plan and inquiry show four principal boat positions at each end on either side. The browser uses seven 30 × 9 ft envelopes and one 25 ft cutter per side, with provisional spacing and cutter beam. Collapsibles, detailed davits and working gear remain unresolved. The aft B and C sheets show paired stairs in the poop area. No surveyed landing coordinates were adopted. The teal stairs join the levels for review only. The original break stairs use the earlier bow evidence.

**Unresolved** · The side contours below the deck edge, stern counter, keel intersections and waterplane are schematic. The study uses flat central and after decks and keeps the earlier curved bow estimate. The public [Jensen hull reconstruction](https://www.36ft-dream.com/plans/osp_401_hull_lines_0.2.pdf) is secondary, not authenticated yard offsets. No offsets were taken from it. Check LOA endpoints, forward and aft sheer, camber, station pitch, house footprints and stair openings against HNW-LINES, HNW-STRUCTURE and HNW-RIG. Windows, stays, equipment shapes and provisional colours only indicate scale. No material or lighting pass has been made.

Codex prepared the original geometry, scripts and measurements. No scans are embedded. Source links, attribution and access notes are in the [register](sources.md). Human historical review is outstanding.
