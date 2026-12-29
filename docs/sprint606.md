# How much of a firing aisle can travel together?

[Stand below the No. 4 receiver](https://rmstitanic.app/explore/?start=ORDER597). Look along the boiler fronts. The gauges, water levels, smokeboxes and furnace fittings repeat. The [receiver study](sprint597.md) uses [figure 69 in The Shipbuilder](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n257/mode/1up) and Cavell’s account. The [boiler fittings](sprint96.md) include fitted shapes. Matching geometry in these files cannot establish historical interchangeability.

![Comparison of the extra bytes saved within five firing files and across the three files that benefit from sharing](plan-606.svg)

## A local saving in five files

We tested five families together in eight complete compressed delivery files. Taking the best embedded result for each file against the [earlier furnace trials](sprint503.md) saved another **6,348 bytes**. Files 8 through 12 amidships benefited. The earlier choice held for file 7 and both bridge files. Adding up individual part savings would count the same delivery file more than once.

## When does a separate request help?

We tested 149 selections from 142 candidate shapes. Both decoders reproduced the original bytes in all 1,192 trials. The best shared selection contained one shape. Its dictionary costs 297 compressed bytes and expands to 1,128 bytes. Loading file 8 alone loses 18 bytes. Adding file 10 brings the saving to 251 bytes. Loading file 12 as well brings it to **514 bytes**. This excludes request overhead.

At 390 and 1,200 pixels wide the mixed decoder took at most 0.4 ms at the 95th percentile in our local runs, with 20 timed trials after four warmups. That measures assembly on the test Mac. It cannot predict a phone’s network delay or memory usage. Keep this an offline trial. The viewer retains its current delivery format, picking IDs and moving parts.

[Compare all selections](https://rmstitanic.app/research/firing606.csv) · [Whole files](https://rmstitanic.app/research/whole495.csv)
