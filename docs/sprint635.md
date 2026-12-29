# When two cabin files share the same bunks

[Visit the forward port compartment](https://rmstitanic.app/explore/?start=FD496). Its fittings arrive in several downloads. The [bunk and washstand generator](https://github.com/lumocraftworks/titanic/blob/930f5ecf29bbe982277c4d3a29f83f0e9282c671/exterior/berths63.py) leaves a different distance behind the washstand tank and mirror depending on the lining. A shared shape must preserve those differences.

![Download cost of the two forward F Deck files individually and together](plan-635.svg)

## What a visitor would save

The [earlier case study](sprint629.md) combined washstand backs with permanent berths. We kept the best self-contained result for every file, then tested cabin bunks alongside the backs. We count a file only once. The first forward F Deck download falls from 28,554 to 28,405 compressed bytes. The other twenty files keep their previous choices.

Two bunk shapes also work across files. Storing them separately costs 268 bytes. The first forward file saves another 188 bytes and the second saves 125. Either alone would cost more. Even when both load, only **45 bytes** remain before request overhead. Keep the experiment offline. This comparison does not combine the savings from separate dictionaries.

## Reproduce the trial

Refresh the [compressed file register](whole495.csv) and previous trials through 629. Run [the encoder](../viewer/check-503.mjs) with `--bunk635 --browser635` and [check the result](../viewer/check-635.mjs). The [18,018 comparisons](bunk635.csv) test 858 selections across 21 files. They include all 213 individual candidates, frequency groups, pairs involving either winning shape and each single change to the pair. Other combinations remain open.

The decoder restored complete files byte for byte. In Chromium at 390 and 1,200 pixels, the slowest 95th percentile for restoring a file was 0.4 ms across 20 timed trials after four warm-ups. The largest reference buffer held 220,840 bytes, plus 1,104 bytes of unpacked templates. These figures exclude transfer, decompression and drawing. No runtime asset changed.
