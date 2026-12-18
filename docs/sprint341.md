# Study 341 · Keeping the curved decks without paired interior faces

The deck slabs and partitions in the shell follow longitudinal sheer and transverse camber. [Study 296](sprint296.md) measured how much of this geometry the viewer must always load. This study changes the construction of subdivided solids. There is no change to the chosen hull surface, material assignments or walking heights.

## Which faces are visible?

The [original builder](https://github.com/lumocraftworks/titanic/blob/13f05f58ea403a477d9d114468a8e65008d16beb/exterior/build.py#L72-L86) split long solids into pieces up to 4.5 m long. Wide deck pieces were divided across the beam too. Each small box had four walls. At a shared boundary one end face exactly opposed another, both inside the solid. The faces made no contribution to its outer shape.

[The panel schedule](../exterior/panels341.py) preserves all top and bottom corners, the ends at both stations, the perimeter on both sides and the central galley panel. Each interior joint now has zero end walls. Individual solids remain separate even when they happen to touch. A doorway formed between independent walls retains its jambs.

## Verification

Run `python3 plan/check341.py`. It tests 240 cases, including the subdivision thresholds, central and offset galley pieces, and long, wide panels. The test compares total area, edge orientation, paired interior boundaries and perimeter length before applying the existing deck curve. Run `node viewer/check-56.mjs` on the final export, then the route survey to check physical floor, ceiling and body probes. The geometric simplification does not certify the historical slab thicknesses.
