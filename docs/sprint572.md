# Cabin doors and their passage trim

Try the [C Deck link between cabins 69 and 71](https://rmstitanic.app/explore/?start=CLINK431). The door moves, the passage trim stays put and a visitor can select each door separately. Any reduction in download size needs to preserve those distinctions.

![Three cabin downloads comparing the previous door trial with the joint door and passage trim trial](plan-572.svg)

## A decision per region

Combining the two families in each cabin file could save another **6,445 bytes** when a visitor downloads all three. Almost all the gain comes from the forward cabins. Keep the previous option aft, where the new combination costs more.

| Cabin file | Delivered today | Best earlier local trial | Best local choice now | Extra saving |
| --- | ---: | ---: | ---: | ---: |
| Forward | 426,207 | 415,203 | 409,407 | 5,796 |
| Amidships | 312,984 | 309,060 | 308,411 | 649 |
| Aft | 240,727 | 236,906 | 236,906 | 0 |

These are Brotli bytes before decoder overhead. The reference for each local comparison is the better of the individual [whole-file trials](whole495.csv) and the [room door dictionaries](room538.csv). The viewer continues to use its existing delivery format.

## What can a shared download add?

We found 54 shapes in at least two files. We tried each shape alone, the sets common to two or three regions, and each pairing containing either of the two most promising single shapes. The empty control and those options give 162 distinct selections and [486 complete file trials](trim572.csv). Other pairings and larger subsets remain open.

Charging for the best separate download once would cost 544 bytes. That reduces the amidships file from 308,411 to 307,779 bytes, for a net saving of 88 bytes. Neither of the two other files benefits. It would be a poor trade for an additional network request.

## Integrity checks

[Check 572](../viewer/check-572.mjs) counts each cabin file once. [The encoder](../viewer/check-503.mjs) compares restored bytes with the entire original file before the viewer assigns animation, collision, visibility or feedback IDs. Ranges used by more than one primitive stay intact. Run with `--trim572 --browser572` to repeat the chosen examples on desktop and compact screens. The trial still needs an in-viewer memory and load-time comparison before adoption.

For the best separate download, the amidships file needed 2,746,264 bytes of references and 2,256 bytes of unpacked templates alongside the model buffer. After four warm-ups, Chromium restored it in 2.0 ms at the 95th percentile over 20 timed runs at 1,200 pixels and 2.1 ms at 390 pixels. Both tests ran on the same computer. They exclude network transfer, allocation, decompression and drawing.
