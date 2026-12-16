# Sprint 59 · Inside the third-class cabins

The [Sprint 36](sprint36.md) doors led into empty compartments. This pass
fits the after E row, forward F rows and the after G returns. Existing
partitions, approaches and door positions remain unchanged. Search GROOMS
and follow the after return in either direction to inspect both capacities.

## What the sources show

The [Library of Congress Olympic and Titanic brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22)
shows a separate four-person third-class cabin. The illustration shows
opposed bunks with raised fronts, pillows towards the far partition,
a water vessel, tap, bowl, small framed glass, wall hooks and a low grille
between the bunks. These details guide the larger rooms. The depicted loose
luggage, coats and towel are omitted. This is promotional artwork for two
ships. It cannot assign a particular washstand to a particular Titanic cabin.

[The Shipbuilder, June 1911, third-class accommodation and berths](https://www.encyclopedia-titanica.org/passenger-accommodation.html)
describes mostly two- and four-person rooms, some larger capacities and
spring and chain mattresses. Its account of galvanized berths in open
steerage does not establish the precise construction of enclosed berths.
The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php)
and the [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf),
[F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and
[G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf)
plates inform the earlier compartment study. The regularized footprints
are still inferred.

## Placement trials

| Zone | Rooms | Two-tier stacks | Washstands |
| --- | ---: | ---: | ---: |
| E aft | 17 | 31 | 14 |
| F forward | 6 | 12 | 6 |
| G aft | 20 | 32 | 4 |

These are model counts only. No cabin numbers, passenger totals or
individual berth allocations can be deduced from this trial.

[Geometry controls](../exterior/berths59.py) reserve 1.95 × 0.64 m for
each stack, bed frames at 0.33 and 1.23 m and a 0.40 m centre offset from
the partition. Feet follow the local grade. In short G branches under
2.70 m wide the stack faces the door across the room. In the three narrow
port E rooms near stations 189.30–198.87 m it runs fore and aft. Elsewhere
paired stacks flank the entry path. Washstands are limited to side-entry
rooms with space between paired stacks. Dimensions, section profiles,
materials, placement and the washstand allocation are inferred. Additional
permanent rooms by the court and the second-class ranges remain separate work.

## Checks

After Blender saved, reopened and exported the outfit, `node viewer/check-59.mjs`
checked room extents, fixture separation, collisions and both mattress levels
plus the tanks across four GLBs. The first audit confused two vertically
overlapping rooms. Testing elevation as well as plan position resolved this.
`node viewer/check-36.mjs` passed 319 shut-door and targeting checks and
2,334 traversals at 1×, 3× and 6×. This checks existing route endpoints,
not every standing position beside a berth.

Use **BERTH59** to start inside the four-berth example. The 24 mirrors are excluded from the ship’s window inventory.

![Four-berth G Deck cabin](views/review61/view59.jpg)
