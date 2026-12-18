# Study 269 · Registering the forward Grand across decks

**Keep the reading room in place. Test the lift gates at 53.4 m, the rear of the shafts at 55.6, the aft foot of the stair at 60.9 and the forward face of the No. 2 casing at 65.8.** These are independent trial controls for a later coordinated rebuild. No geometry moved in this study. The old 59.75 m wall leaves too little room on A and C. B already has a separate wall almost five metres farther aft. Translating every level by one amount would preserve the conflicting spans.

## What the ship actually contains in this build

From the repository root run `node viewer/check-269.mjs` with the current export in `dist/form`. The [check](../viewer/check-269.mjs) contains the raw readings so it runs without downloading drawings. It reports full precision for comparison. Pixel and station precision below describe the calculation.

| Deck | Gate axis | Shaft rear | Flight foot | Wall or casing | Gate to wall | Change to wall for trial |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| A | 49.14 | 51.08 | 56.17 | 59.75 | 10.61 | +6.05 |
| B | 49.14 | 51.08 | 56.17 | 64.60 | 15.46 | +1.20 |
| C | 49.14 | 51.08 | 56.17 | 59.75 | 10.61 | +6.05 |
| D | 49.14 | 51.08 | 56.17 | 65.15 | 16.01 | +0.65 |

The A–C rows correct the scope of [study 267](sprint267.md). Its 10.61 m finding applies to A and C. B continues into a return at 59.75. D is a check on vertical alignment, with a different open reception arrangement. The trial moves the common gate, rear and foot aft by 4.26, 4.52 and 4.73 m respectively. Gate to casing becomes 12.4 m. Shaft depth is 2.2 m, followed by 5.3 m to the foot and 4.9 m to the casing. Retaining the 3.14 m central run would leave a 2.16 m landing. Test headroom, transverse returns and the lower flights before adopting that split.

**Measurement.** At 1.44 m above each local floor, shoot aft through the three iron screens at transverse offsets −1.84, 0 and +1.84 m. Check the front of each structural lift block 26.5 mm behind its screen face and its rear against the opening in navigation. Read the first casing or entrance wall aft of the flight at x +0.43. Measure the axis of a thin wall and the near face of a solid casing. The flight foot comes from the navigation stair and well limits. All 40 shell rays agreed with navigation. Nine additional collision tests confirmed solid A Deck casing at 72, 76 and 78 m after restoration of the segment behind the port walk.

## Repeating the registration

Use [NARA 5722336](https://catalog.archives.gov/id/5722336), [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg). The measured 13,249 × 11,481 JPEG has SHA-256 `835da376c58c7232b58d9bff1f7aa854ef7e42fc017b003ce2c4c6bd30d27775`. Read from the upper left, bow to the right. Columns decrease as stations increase aft. For any two control columns a and b with stations u and v, use **s = u + (a − column) × (v − u) / (a − b)**. Keep the strips separate. They are projections on one exhibit and can share draughting errors. Its revision and exact as-fitted status are unknown.

| Strip | Stem | Forecastle break | Forward well return | After shoulder | Poop front | Stern |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| B | 12095 | 10515 | 9889 | 3172 | 2505 | 1189 |
| C | 12058 | 10507 | 9869 | 3180 | 2510 | 1195 |

Use centreline rows around 8100 and 9660. At the after shoulder follow the outboard deck break, excluding the projection of the second-class entrance. Compare the [1912 accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) and [hull reference](exterior.md). The break fit uses zero at the forecastle break and 198.9582 m at the poop front, from the adopted overall length less 125 and 105 ft. A second fit uses the 550 ft bridge deck between the shoulders starting after a 50 ft well. A third uses the full 269.0622 m outline with the stem at −38.10. Finally try 50 + 550 + 50 ft between breaks. This rounded sum shortens the interval by 0.8382 m. Projection of the extreme ends, approximate well lengths and what was included in the stated dimensions matter.

### Transferring A to B and C

Fit ordinary least squares to the following corresponding features. Hold the entire target stair group out of the fit. At each casing take the outer limit of the vent or fan group. Use the centre of the separate second-class lift.

| Control | A | B | C |
| --- | ---: | ---: | ---: |
| No. 1 forward | 9333 | 9323 | 9311 |
| No. 1 aft | 8753 | 8744 | 8735 |
| No. 2 aft | 7305 | 7288 | 7287 |
| No. 3 forward | 6460 | 6440 | 6440 |
| No. 3 aft | 5891 | 5870 | 5861 |
| Second-class lift | 4024 | 4013 | 4013 |

The B column is 1.0010065 × A − 21.673. The C column is 0.9991461 × A − 13.889. Root mean square residuals are 4.51 and 5.46 pixels. With each tie omitted in turn, worst prediction errors reach 17.48 and 16.70 pixels, about 0.43 m. The held-out gate and casing predict within 2.4 pixels. The rear lift line differs by up to 14.34 pixels. Retain that uncertainty.

### The entrance readings

Crop 720 × 380 at column 7800 and rows 6340, 7940 and 9510 for A, B and C. Use the forward-facing gate line, lift rear beside the return stairs, aft end of the central flight and the entrance boundary at the fan trunk. For the profile use 1030 × 1000 from (7500,2590). Read the shaft and stair projection near A level. Its sloping line ends at a different point from the plan's rounded nosing.

| Projection | Gate | Shaft rear | Flight foot | Casing | Gate to casing in pixels |
| --- | ---: | ---: | ---: | ---: | ---: |
| A | 8379 | 8280 | 8072 | 7881 | 498 |
| B | 8368 | 8281 | 8064 | 7865 | 503 |
| C | 8357 | 8267 | 8051 | 7858 | 499 |
| Profile | 8376 | 8286 | 8095 | 7871 | 505 |

| Fit in metres | Gate | Shaft rear | Flight foot | Casing |
| --- | ---: | ---: | ---: | ---: |
| A through B breaks | 53.38 | 55.85 | 61.02 | 65.77 |
| A through C breaks | 53.47 | 55.93 | 61.10 | 65.85 |
| B breaks | 53.33 | 55.49 | 60.88 | 65.82 |
| C breaks | 53.49 | 55.73 | 61.10 | 65.91 |
| Profile, measured break | 53.19 | 55.41 | 60.11 | 65.62 |
| Range including shoulder, overall and rounded alternatives | 53.10–53.85 | 55.26–56.00 | 60.11–61.35 | 65.55–66.26 |

As a separate sensitivity check, vary each direct B/C reading and both break columns by ±5 pixels, testing both break lengths. The resulting intervals are 52.86–53.74, 55.01–55.98, 60.38–61.35 and 65.30–66.15 m. Allowing 10 pixels total difference on the four local spans and using the scale extremes gives 12.01–12.91 m gate to casing. These are scenario ranges. They exclude systematic revision differences and do not constitute statistical confidence limits.

Read the A room walls at 7484, 6974 and 6264. B and C transfers place the reading room forward end at 75.64–75.71, the lounge division at 88.32–88.39 and its aft wall at 105.97–106.04 m. Current controls are 75.4, 88.1 and 105.9. The apparent 5.8 m discrepancy comes mainly from registering against the present Grand. At 65.8 the walk to 75.4 would measure 9.6 m. Leave the public room group intact while testing this entrance.

## Why the profile can disagree even when the scale matches

The exhibit title gives 850 ft between perpendiculars. At the keel ruler below the profile the AP and FP are near columns 1566 and 12096. Divide 10,530 pixels by 259.08 m for 40.644 pixels/m. Locate zero independently at the after end of the forecastle house near column 10538 in the profile, around row 3000. This gives the profile row above. The projected FP lies at −38.33 m. The forecastle house return, curved deck edge and forward perpendicular have different physical definitions. Keep that distinction when registering the ship.

* Using the midpoint of the perpendiculars at 6831 with the project's frame-zero value 92.06 shifts the whole result aft by 0.85 m, to 54.05 at the gate and 66.47 at the casing.
* Fit columns 9026, 8322, 7615 and 6908 at the keel ruler to the modeled E, F, G and H bulkheads. The [inquiry compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) supplies 57 ft per interval. The [model schedule](../plan/access.py) starts at an assumed −36.65 m. The scale is 40.642 pixels/m with 0.020 m root mean square error. Yet the measured break is now at +1.455 m and the gate and casing at 54.65 and 67.08. The change in bias across the entrance is only about a millimetre. This is an origin issue. An excellent local fit to the bulkhead spacing cannot validate the absolute station of the Grand.

Keep the break-based trial for the promenade. Carry the other two origin cases into the engineering review. Do not reset the frame datum or move bulkheads from this test.

## Roof and window cross-check

Compare [Bob Read's Titanic plans, sheets 3 and 6](https://titanic-cad-plans.website/titanic-plans/). These are modern reconstructions. They provide a second drawing set with possible shared source material. Treat the frame agreement as a cross-check.

1. On sheet 3 use the [study 10](sprint10.md) registration. Crop PDF points (4060,420) to (4680,1150) at 144 dpi. For crop column x use 92.06 + (3712 − 4060 − x/2) × 0.0508 m. The expansion line at 1043 gives 47.89 m. Entrance shoulders 727 and 327 give 55.92 and 66.08 m. The rectangular skylight runs from 725 to 400, about 55.97 to 64.22 m, centred near 60.11. The NARA Boat Deck crop at (7540,4400), 1170 × 1000, shows the curved stair opening from full column 8285 to 7958 and the aft wall near 7880. That suggests an 8.05 m opening within 9.96 m to the wall, compared with a skylight of 8.26 m within a 10.16 m roof. The skylight and floor opening need separate outlines. The current T opening is 51.08–57.63 m.
2. On sheet 6 crop the A detail in displayed PDF points (2193.235,1396.224) to (2961.158,2431.757) at 1.45 pixels per point. Frame 28F is near crop column 359 and the pitch is about 26.1 pixels. Use 27½ pitches to 28F from between the two frame 1 marks. The after wall at 386 is close to 29F, about 65.97 m. The 28F section looks forward at it. The forward corner at 673 gives 55.91 m. Side apertures at 425, 478, 530, 582 and 634 suggest arched sashes at 64.60 and 62.75 m, a door near 60.92, then sashes at 59.10 and 57.28. Reconcile these with the current [54.35 m entrance](sprint54.md). Register the side of the house independently of the gallery.
3. At the same scale crop (3537.101,1815.091) to (4182.854,2065.248). In the end view looking forward the centreline is near 434. The doors at 218 and 651 give transverse offsets −7.57 and +7.60 m. Two arches at 274 and 317 give −5.61 and −4.10 m between the port door and casing. The drawing shows round lights on the doors. This supports the provisional port leaf and the shape of that return. Check the corresponding starboard corner and both vestibules against the NARA plans before fitting them. Keep the aft-facing lights distinct from the four side sashes and from the outer promenade screen.

## Order of work for a later geometry trial

1. Lock the current baseline and introduce independent controls for the gates, shaft rear, foot, casing and roof. Keep the old and candidate paths reproducible. The script reports intersections with existing collision rectangles, counting a shared divider wherever it overlaps. The counts alone cannot distinguish a stair's own nose from unrelated furniture.
2. Resolve the [E entrance and baths](sprint215.md) first. The entire 1.34 m opening centred at 58.61 lies within the proposed stair's length. Check the true lower landing, guards, passage and bath approach against an E/F plan. On D the piano footprint at x +3.48 and station 60.02 overlaps the rectangular trial well by 0.32 m transversely and 1.405 m longitudinally before allowing for curved corners. Test an approach past it before moving the reception furniture.
3. Align all five lift banks and the centre flights together. Keep the B return and review both baize doors at 64.60. Reconcile the C cabin alley openings and front of the second uptake with the B and D casing. Maintain the separate after limits of these trunks until sections confirm their heights and steps.
4. On A, revise the narrow port service recess and the two lights near 71.70 and 74.42 only after the starboard corridor and port reading room return have been aligned. On T recheck the officers’ rooms, No. 2 casing, roof, dome and boat clearances. Exercise both sides of every entrance and the lifts, then repeat checks 17, 20, 25, 41, 54, 101, 215, 218, 241, 267–269 and the route and headroom surveys. A rendered alignment alone cannot establish that these connections still work.
