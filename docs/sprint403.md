# Sharing the fixed ends of lower beds

Look toward the head of a lower bed in [C-69](https://rmstitanic.app/explore/?start=C69). The curved rail, panel and posts form part of the same frame as the lower panel at the foot. Both beds in this cabin use the 1,970 × 840 mm model size. Twenty-two frames in this download share that geometry.

![Head and foot elevations of a fitted lower bed with panel test heights](plan-403.svg)

## Which frames match?

[The Shipbuilder's accommodation account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) illustrates different classes of first-class stateroom. [Exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) informs the cabin layout. Neither establishes exact dimensions for every bed. The [frame register](spaces/fixtures403.csv) compares the fitted geometry of the model. This study changes how existing beds reach the browser. It adds no historical claim of standardized manufacture.

* In 17 B Deck files, 133 beds can share fixed frame parts. In nine C Deck files, another 154 can share them. Each file carries the sizes it needs.
* The C-41 and starboard doctor bedroom frames occur only once at their sizes in their respective files. The 108 other beds in the two inventories have openwork ends or posts adjusted to the slope of the deck. They retain their existing geometry.
* Each shared span contains 726 triangles for the panels, rails, posts and collars. The brass caps, bedding, folded upper berths and trim remain separate. The more detailed openwork headboards in the forward cabins showed differences in how their surfaces were divided into triangles. Replacing those would risk changing the surface numbers recorded in viewer feedback.

## Delivery and feedback

The comparison holds the [C Deck](sprint395.md) and [B Deck](sprint399.md) sanitary fittings constant. It compares the same export with and without frame sharing.

| Affected files | Previous raw bytes | Shared raw bytes | Saved |
| --- | ---: | ---: | ---: |
| B Deck | 23,401,280 | 20,412,804 | 2,988,476 |
| C Deck | 51,234,120 | 46,301,784 | 4,932,336 |

Together the files shrink by 7,920,812 bytes before compression. At Brotli quality 7, the B Deck files save 512,177 bytes. Applying the same compression locally to the optional C Deck files saves 946,358 bytes. Actual transfers depend on the route, cache and server encoding. The viewer restores the original material batches, triangle sequence and visibility bounds. The full decoded geometry still counts against the streaming limits.

The test compares every corner of the shared spans. Maximum displacement was under 0.018 mm and the largest change in normal direction was under 0.062°. A ray aimed precisely along the 582 mm top edge of the foot panel could hit either the trim or the backing after rounding. All 578 rays aimed inside the head and foot panels returned the same face numbers. The frame drawings show the test heights.

## Browser cost

A local headless Chromium run alternated the two versions of each file for 20 measured trials per version after four warm-ups. These medians cover parsing and reassembly. They exclude transfer, rendering and GPU upload.

| Sample room | Previous | Shared |
| --- | ---: | ---: |
| B-42 | 0.40 ms | 0.90 ms |
| C-48 | 3.55 ms | 4.00 ms |
| C-56 | 3.30 ms | 3.80 ms |
| C-69 | 2.00 ms | 3.10 ms |

All four files retained their mesh counts and the browser picked the same headboard faces. The added CPU time warrants checking mobile performance before extending sharing to more components.

Run `node viewer/check-403.mjs --published` after the static build and `node viewer/test-bed403.mjs` for the browser comparison. The latter prepares both versions in memory. The checks for studies 395 and 399 also compare the complete delivery against the inspection geometry, including the merged B Deck batches. After reviewing an intentional change to the frame inventory, use `node viewer/check-403.mjs --write403` to update the register.
