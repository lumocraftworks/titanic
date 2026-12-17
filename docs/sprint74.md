# Study 74 · Forward cabin enclosures and through lights

## Registration

Continue [Study 70](sprint70.md) to the first wing rooms and the three
following pairs of branches on C Deck. Use the forward strip of
[Exhibit 14b](https://catalog.archives.gov/id/5722336), registered in
[Study 28](sprint28.md), and the [numbered schedule](spaces/cabins28.csv).
The plan controls relative arrangement. Coordinates in metres aft of
the forecastle break follow the fitted geometry.

| Starboard and port | Limits | Door station | Glazing |
| --- | --- | --- | --- |
| C-7 and C-8 | 15.24–18.45 | 18.45 | Single round at 15.85 starboard and 15.80 port |
| C-9 and C-10 | 19.53–22.96 | 22.96 | Inboard |
| C-11 and C-12 | 19.53–22.96 | 22.96 | Two per side at 20.80 and 22.65 starboard or 22.60 port |
| C-15 and C-14 | 24.00–26.96 | 24.00 | Two per side at 24.45 and 26.30 starboard or 26.25 port |
| C-17 and C-16 | 26.96–30.33 | 30.33 | Inboard |
| C-19 and C-18 | 26.96–30.33 | 30.33 | Two per side at 28.10 and 29.95 |

C-13 is omitted on this reading. C-19 retains an uncertain number even
though its modeled envelope passed. The small lights of C-7 and C-8 sit
about 0.61 m above the fitted deck. The low placement is inherited from
the elevation registration. [Study 30](sprint30.md) keeps the upper berth
inboard. The [1911 accommodation account](https://www.encyclopedia-titanica.org/passenger-accommodation.html)
and [Study 27](sprint27.md) support the large light family. The small
aperture ratio and exact stations still require independent evidence.
The checks found no reason to reposition the lights or enlarge them.

## Model checks

Run `node viewer/check-74.mjs` after exporting. On revision 651b1ea the
twelve enclosures passed 14,594 rays against shell.glb. Each room has
a 12 by 12 floor and overhead grid, seven wall heights, thirty positions
per wall and dedicated open threshold and lintel rays. Exclude the
registered recess from plain wall tests. For each of fourteen lights,
cast through the shell in both directions at 24 angles. Rays at 78% of
the local clear radius must see the transparent reveal pane alone.
At 116% require an opaque boundary. The radius uses the circular profile
with side flats for the larger openings.

The sixty scheduled footprints cleared each other and room limits.
Seventy-two crossing trials at 1×, 3× and 6× compared a closed leaf
with the same leaf fully open, from both sides. These checks address
the selected model surfaces. They leave joinery details, exact historic
dimensions, passenger restrictions, unsampled seams and a complete
furniture reconciliation open. Only Enclosed was signed off.

The [C-7 inspection record](views/review77/77-C132.jpg) shows the first
outboard enclosure in this group. The integrated register now has 18
enclosure passes. The number assigned to C-19 remains uncertain.
