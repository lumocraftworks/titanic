# Study 70 · C-1 through C-6 enclosure review

## Scope and evidence

[Exhibit 14b](https://catalog.archives.gov/id/5722336) as registered in
[Study 28](sprint28.md) identifies the six inboard rooms forward of
the transverse passage. See the [scan](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg)
and [cabin schedule](spaces/cabins28.csv). The model fits three mirrored
pairs from station 15.24 to 18.45 m, 3.1625 m wide each. None abuts
the outer shell. C-7 and C-8 occupy the outboard ends and need separate
inspection of their lights and hull interfaces.

| Starboard | Port | Thresholds to C086 |
| --- | --- | --- |
| C-1 · C129 | C-2 · C087 | X406 and X405 |
| C-3 · C130 | C-4 · C088 | X407 and X404 |
| C-5 · C131 | C-6 · C089 | X408 and X403 |

## Fixed head correction

The [rough openings](../exterior/passenger.py) begin their lintel at
2.17 m above the deck. The [moving leaves](../exterior/doors29.py)
end at 2.04 m. A horizontal ray at 2.16 m through the centre of the
first entrance missed the shell above the panel. Fit a stationary
130 mm head within each of the 269 C room frames. Its 81 mm depth
clears the surrounding trim. These are modeling dimensions. The plan
does not establish the frame construction or whether a transom was glazed.

## Sign-off limits

After Blender export run Node on [check-70](../viewer/check-70.mjs),
[check-28](../viewer/check-28.mjs) and [check-29](../viewer/check-29.mjs).
The new check samples each head independently. For the six rooms it
compares the model and registered boxes, traces one threshold to the
passage, checks the floor and ceiling on a 12 by 12 grid and probes
each wall at 30 positions and seven heights. It distinguishes the
intentional opening from adjacent wall, trim and head. The total is
6,840 shell rays plus 269 independent head checks. The six rooms passed
the modeled enclosure criterion. Sampling cannot rule out every small seam.

All 30 selected furniture footprints stayed inside the rooms and clear
of each other. Closed leaves blocked the sampled walks. Open leaves
allowed both directions at 1×, 3× and 6×. Access remains partial pending
a check of passenger restrictions, returns and final door placement.
Furniture assignments, optional upper berths, detailed joinery, exact
partitions and whole-room verification remain open.

The [combined review](views/review73/73-C129.jpg) shows C-1 after the enclosure check.
