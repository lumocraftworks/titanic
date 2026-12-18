# Study 347 · The initial ship download

The viewer first requests the [Brotli](https://www.rfc-editor.org/rfc/rfc7932.html) file on supported browsers. A smaller intermediate GLB can still mean a slower download. On the local 807,830-triangle test ship, extending [meshopt](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression) to the interleaved normal data increased the Brotli file from 3,787,877 to 4,107,001 bytes. Gzip also grew from 4,604,767 to 4,922,935 bytes. Retain the original position and index coding.

## Comparing the same 22,882,540 bytes

| Brotli quality | Transfer bytes | Build time, seconds | Local decode, ms |
| --- | ---: | ---: | ---: |
| 7 | 3,787,877 | 0.28 | 34.05 |
| 9 | 3,732,942 | 0.49 | — |
| 10 | 3,460,837 | 12.50 | 43.73 |
| 11 | 3,344,000 | 26.05 | 41.55 |

Use [quality 11](https://nodejs.org/api/zlib.html#compressor-options) on the published shell alone. This saved 443,877 bytes (11.7%) in the trial, about 0.36 seconds of transfer at 10 Mbit/s. The tradeoff is extra publishing time. Local Node decode times are the upper median of twelve runs after warmup with rotating order. These measurements are specific to this export and computer. They do not predict frame rate or mobile decode time.

## Check

Run `npm run build -- --static`, then `node viewer/check-296.mjs` to compare the delivery copy with a fresh quality 7 compression of exactly the same bytes. Run `node viewer/verify-225.mjs --published` to check decompression against every original file. Both fallback GLBs and the existing decoded size, gzip and triangle limits stay unchanged by this setting.
