# Study 186 · Forward B Deck partitions and baths

Look up inside B-50 on the port side of the forward lift lobby. Compare the deckhead with the partition tops. In B-30 through B-35, look down at the joints where the partitions cross station 40. These two defects had different causes.

## Evidence and limits

The B Deck strip of [Titanic court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) shows the paired B-16 and B-17 returns alongside the UP stairs, opposite B-14 and B-15. It distinguishes the forward baths, port gentlemen’s lavatory, starboard pantry and adjacent service divisions. [Study 41](sprint41.md) gives the registration through to the lifts. [Reconstruction sheet 7](https://titanic-cad-plans.website/titanic-plans/) is comparative evidence for the two return lights.

The bath outlines include additional divisions. Our forward bath records still represent one enclosure per side. The scan does not establish every inner threshold clearly enough to place doors here. The same caution applies to the small subdivisions beside the pantry. A successful enclosure test says nothing about missing subrooms. The opaque outboard backing aft of the stair returns still needs a separate opening-by-opening registration, particularly at the s 49.10 light near the partition at s 49.17.

The [berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) supports optional sofa provision in B-11, B-12, B-14 and B-15. Bed headings remain a fit to those room footprints. Basin presence and placement remain separate working assumptions. No furniture, glazing, stair openings or routes were changed.

## Measured in the export

On the preceding model the 26.80 m deckhead crossed the ship in a single chord. Its underside measured 2.500–2.504 m above the walking surface in B-50 and both lift lobby baths, and as little as 2.508 m in B-18. The model calls for 2.570 m. The 69.6 mm centre loss follows from the existing 76.2 mm camber and 28.0416 m beam. These are model checks, not historical measurements of cabin headroom.

The replacement limits transverse spans to 1.60 m, reducing the theoretical chord error below 0.25 mm. Partitions and overhead panels break at the actual changes in sheer. Partition feet and tops overlap the adjoining slabs by 2 mm. This preserves the original collision footprint and clear openings. The walking floor already agreed with the samples within 1 mm and stays in place.

## Reproduction

Run `node viewer/check-186.mjs` against a fresh export and rerun `node viewer/check-182.mjs` for the adjoining ten cabins. The new test covers 39 numbered cabins from B-11 through B-50, omitting B-13, plus nine sanitary and service envelopes. It probes both slabs at 256 points per envelope and samples the wall faces in both directions at six heights, following the stepped B-14 and B-15 walls. Before the fix, 218 probes at 5 mm and 70 at 2.545 m missed the expected wall distance. These are repeated samples of seams and overhead interference, not a count of missing walls.

Thirty-six rays check the two stair return lights through all three exported layers. Another 2,400 probes test leaves, jambs, heads and sills. The 144 local return walks open just one door at a time at 1×, 3× and 6×. These short crossings complement the longer passage and staircase tests in studies 40 and 41.

![Forward B Deck cabin ceiling](views/review189/189-LIFT186.jpg)
