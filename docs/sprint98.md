# Study 98 · C-74, C-76, C-78, C-80 and C-95 through C-116

## Sources and limits

[Exhibit 14b](https://catalog.archives.gov/id/5722336) anchors the accommodation plan. Use the current atlas stations. The original [suite study](sprint26.md) records its earlier registration and unresolved as-fitted status.

[The Shipbuilder, June 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) illustrates C-76 and C-80 types in figures 101 and 103. The text distinguishes dressing furniture from a wash basin, describes a pair of beds and allows for a separate wardrobe room. Figures 109–111 illustrate three-berth arrangements. These are class comparisons. The article cannot establish the head of every bed, placement of every basin, or a service-day door swing aboard Titanic.

The [approach ledger](spaces/returns98.csv) records which long side is accessible separately from the modeled pillow end. The four bespoke rooms have transverse beds with their heads to port. The other rooms follow the local bed axes in fit28. All remain provisional. The pilot vanity includes a basin, mirror and taps. Do not count it as evidence that a separate dressing table has been supplied. The other 22 rooms have one matched washstand each. [Study 67](sprint67.md) documents the later Olympic sale evidence and its limits.

## Geometry changes

* The chair footprint crossed the vanity by 65 mm in C-76 and 30 mm in C-80. Shift each table and chair together toward mid-room by 115 and 80 mm respectively, giving 50 mm clearance. Inspect C-76 from x −10.625 m, station 100.20 m looking starboard.
* In C-107 and C-114 move each wardrobe 70 mm toward the bed to allow a standing position beside the basin. Existing bed and washstand dimensions stay fixed.
* Move the chair in C-115 toward the forward partition and match the C-116 chair to the C-109 position on the opposite hand. These are collision-based fits.

## Reproduction

Run node viewer/check-98.mjs after Blender export. The four bespoke rooms use their registered 760–860 mm openings and measured collision footprints. The 26 rooms pass 30,481 shell probes including 17 lights, 134 footprint checks and 234 threshold trials. The room totals count shared openings from each adjacent room. Only Enclosed advances.

The return check extends [study 94](sprint94.md) with a 25 mm interior grid and treats transverse entrances separately. C-111 and C-113 require targeting from along the narrow alley to stay outside the hinge radius. The 134 approach checks include a return with entrance operation from both sides. They do not establish service restrictions or wardrobe swing clearance. Re-run the earlier study 94 test as well. Its table and chair samples have been refreshed.

## Integrated inspection

[Berths in C-76](views/review101/101-CABIN98.jpg) · [Bed direction and evidence](sprint101.md)
