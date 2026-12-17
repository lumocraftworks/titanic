# Study 232 · Grand Staircase widths and balustrade fittings

## What the period account establishes

[The Shipbuilder, June 1911, Grand Entrances and Staircases, figure 73](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes the forward stair's iron scrolls with bronze floral and foliate accents. It explicitly relates the after stair's style to the forward one, with the after flights limited to A through C. That supports carrying the treatment to both wells. Neither a casting schedule nor identical copies of each element can be established from this account.

## Compare the width controls

The published forward width of 16 ft converts to 4.8768 m. The following measurements use the [fitted stair controls](../exterior/controls.json), the [existing plan](views/grand14.svg) and the cap radius of 120 mm. Offsets are model minus published value.

| Candidate line across the forward stair | Model (m) | Offset (m) |
| --- | ---: | ---: |
| Upper centre flight, between post axes | 2.7000 | −2.1768 |
| Foot of flare, between post axes | 4.4600 | −0.4168 |
| Foot of flare, across outer cap edges | 4.7000 | −0.1768 |
| Whole rectangular well before curved infill | 6.1000 | +1.2232 |

The closest comparison still misses by nearly 177 mm. Widening the flare by 88.4 mm each side could force that match, but the account does not identify the outside caps as its reference. Retain both stair footprints. Keep [A033](spaces/grand215.csv) open pending a dimensioned section or a transverse scale on a registered yard drawing that identifies the endpoints. The forward dimension supplies no independent constraint on the after stair.

## Changes and review

The [earlier flight treatment](sprint34.md) only applied to the forward runs. Fit the same under-rails, turned collars and finials to the two central after flights and their four returns. Both staircases now use a fixed 83 mm flower radius in a local vertical plane tangent to the rail in plan. Previously the flower stretched with the pitch and slope. Fold a pair of leaves above alternating flowers. The profile, spacing, six petals and leaf placement are reconstruction choices. The turns share a single post where the centre rail meets the return. The prior mesh placed two posts at each of those fourteen joints.

Open **R10** at the C Deck foot of the after stair. Compare the two outer rails from below, then inspect each joint at the half landing. Run `node viewer/check-232.mjs` against the exported forward and after detail files. Check 42 finials, the 14 shared joints, 100 flowers and 116 leaves on 21 flights. Repeat checks 14 and 222 for the curved guards and the separate clock relief. These geometry checks do not authenticate the ornamental pattern.
