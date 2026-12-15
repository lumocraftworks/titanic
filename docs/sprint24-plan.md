# Sprint 24 proposal · D Deck dining and service routes

Start at P6, where the [second-class walk](sprint23.md#what-the-evidence-supports) stops. Trace the path a steward could take between the dining saloon, pantry, galley and service stair. Check the passenger approaches separately. Keep the inspection lighting and defer textures.

## Establish the deck heights first

The second-class walking surface starts at −5.6388 m and the general D Deck plan uses −5.9436 m before sheer and camber. The difference is exactly one foot. Compare both with the hull reference, side openings, deck beams, finished floors and adjacent stair landings at matching stations. Check whether the discrepancy comes from different reference surfaces, a modeling error or an actual change of level. Record residuals and leave the disputed transition adjustable if unresolved. Avoid adding a step or ramp solely to make the walk work.

## Reconstruct one connection at a time

Use the [space register](spaces/spaces.csv) and [access records](spaces/access.csv) as hypotheses. Register Titanic plans and inquiry descriptions first. Compare dated Olympic and Britannic evidence where it helps, recording configuration differences and uncertainty.

1. **Second-class end.** Recheck the P6 lobby threshold X389 against the saloon aisles. Locate pantry X820 and scullery X823. The proposed opening to hospital attendants X1006 needs independent evidence before opening it for circulation.
2. **Galley and first-class end.** Fit preparation areas D033 and D029 around casings and structural boundaries. Trace food service and dish returns independently. Test the proposed first-class pantry door X549 against the adjacent dining saloon and verify the passenger approaches from reception.
3. **Between decks.** Align the modeled service flights X088 and X089 through E059, D026 and C038. Measure tread rise, turns, landing heights, rail returns and headroom. Investigate X189 separately. Keep proposed emergency connections X182 and X183 distinct from routine circulation.
4. **Walking-distance details.** Once the boundaries fit, add supported door frames, thresholds, serving hatches, counters, ranges, worktables, columns and stair fittings. Recheck clearances with furniture installed. Record where access was restricted or remains unknown.

## Review and repeat

For each connection, compare the plan overlay and measured model, correct the smallest discrepancy, regenerate and reopen the Blender scene, validate the GLBs and repeat the walk without jumping viewpoints. Test both directions at 1×, 3× and 6× with keyboard and touch. Check closed boundaries, seated and standing views and existing passenger routes. Record actual devices or emulation used.

Update the atlas, route tests and [source register](sources.md) alongside each [evidence-backed commit](../CONTRIBUTING.md#evidence-belongs-with-each-commit). Finish with a route diagram distinguishing walkable, restricted and unresolved sections. Stop revising an uncertain feature when the available sources cannot distinguish the alternatives. Record what would settle it.
