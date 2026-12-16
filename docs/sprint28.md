# Sprint 28 · C Deck accommodation

## Registration and evidence

[US National Archives 5722336](https://catalog.archives.gov/id/5722336), [exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) is the numbered arrangement used here. On the 13249 × 11481 scan inspect the strip from row 9080 to 10250. Forward is right, port above. Read columns 7530–9900 for the fore branches and Grand, 5640–7410 for the two outer rows, bathrooms, linen and inner cabins, and 3120–5940 for the staff saloon, barber, after stair, doctors and surgery. This is a working fit of a plan whose revision and final outfitting remain uncertain. The historical source is the scan, not the generated CSV.

Following [study 27](sprint27.md), register the bath pair at column 6621 to s 97.025 m. Using 0.0246 m/px locally, centres at 7097, 6837 and 6587 give 85.32, 91.71 and 97.86 m. This adds the forward crossing and moves the former 88.4 and 95.5 m crossings. The transverse opening at the medical group around column 4350 requires a separate fit. Its 153.18 m centre is provisional. Retain the existing hall, stair and casing controls rather than applying one longitudinal stretch to the full scan. A yard frame overlay is still needed to settle absolute stationing.

[Profile controls](skin.md) constrain exterior openings. Port and starboard have separate marks and the same number of through cuts in this interval. The 131 large lights follow [The Shipbuilder](https://www.encyclopedia-titanica.org/passenger-accommodation.html). Small symbols are interpreted as round lights at 78% clear diameter. Lining offsets step at 34.25 and 59.75 m. The bands, 0.86 m internal openings and rectangular approximations to bevelled partitions are modelling choices. [Updated window audit](spaces/windows28.csv) supersedes study 27. The 306 miscellaneous components still require individual source checks.

## Arrangement

[Accommodation schedule](../exterior/accommodation.py) supplies walls, floor, ceiling, collision, aperture ownership and the [space register](spaces/spaces.csv). The four fitted suite rooms retain their detailed schedule. The forward C-19 reading is inferred from the sequence beside C-17. C-13 is omitted. Odd numbers stop at C-127 on the reading used here. Label C-55 and C-62 as sitting rooms. The private dressing arrangements, bath partitions, C-64 and C-57 frontage, office boundaries, after stair flank doors, sanitary compartments, steward and machinery interfaces require better drawings. Several closets, fan trunks and WCs remain grouped. Open doors indicate inspection access and imply no passenger privilege. The service stair remains separate.

The new reservations begin at C086. C085 is the added crossing. Retired generic reservations have gaps in the numbering. Access IDs have changed with the new doors. Use the current room name and threshold coordinates when comparing older studies.

## Reproduction

Rebuild the outfit, then run Blender on plan/blender.py and run python3 plan/check.py, python3 plan/audit.py and npm run build. Run node viewer/check-28.mjs for threshold traversal at three speeds and GLB probes from both linings. Run node viewer/window-audit.mjs to compare the exported geometry to the audit. The checks cannot establish the historical authenticity of the fittings.
