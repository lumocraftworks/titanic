# Eleven views through the forward E Deck side

> **Update.** [Study 444](sprint444.md) moves the seated positions beside the new washstands. [Study 446](sprint446.md) also moves the viewpoint at 16.25 m. The ledger follows the current model.

[Look across E-5 to its light](https://rmstitanic.app/explore/?start=ELIGHT428). The room turns around the end of E-6. A solid partition at station 24.00 m separates the two close lights. The forward one opens into E-3. The one just aft opens into E-5.

![Forward starboard lights, three different lining widths and seated sightlines in E-5 and E-8](plan-430.svg)

## What moved

The [White Star plan](https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg) in the [Love collection](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) shows paired marks. [Study 424](sprint424.md) compares twenty of them with the [profile](https://titanic-cad-plans.website/titanic-plans/). The revised [branch positions](sprint428.md) preserve the exterior opening centres. Three different widths of inner lining now meet the side. At 21.70 m the partition moved clear of the sleeve, allowing a straight opening of 149 mm nominal radius in place of the former 102 mm radius and 84 mm offset. The openings at 23.55 and 24.45 m now meet different lining faces.

The [sightline ledger](spaces/sightlines430.csv) gives the model envelope and the tested eye positions. At 16.25 m the view currently reaches E-2. The first numbered assignment is at 18.05 m. The forward mark remains unexplained. At 32.70 m the next room is still provisional. No E-9 label or communicating door follows from this test. The lining faces, bore dimensions and furniture placements are estimates.

## Standing and seated

From a standing eye at 1.65 m all eleven centres are visible at the listed positions. From 1.15 m the lower edge of a deep reveal can block the centre. In E-4 and E-6 the test looks 90 mm above centre, and in E-8 it looks 120 mm above centre. Elsewhere it looks at the centre, sometimes from farther inboard. Each sightline crosses transparent hull glazing. These are selected viewpoints, not a promise of an unobstructed view from every berth.

Run `node viewer/check-430.mjs` after export. It checks 22 eye rays, 528 paired aperture rays, 264 rim locations and all eleven atlas neighbours. Studies 245 and 259 retain independent checks of the adjoining partitions and collars.

## Stream changes

The [earlier delivery study](sprint426.md) measured 24 lower and machinery files. The last generic fitting in the forward E bay retired with the provisional rooms. The current [register](spaces/blocks426.csv) covers 23 files. The former 12,000-byte bay and 289,366-byte lower file became one 291,916-byte Brotli file, a net reduction of 9,450 bytes across those two files. A visitor who previously needed only the lower file now downloads 2,550 additional bytes. The branch walk in `viewer/test-228.mjs --quick --branch` checks requests in both directions.
