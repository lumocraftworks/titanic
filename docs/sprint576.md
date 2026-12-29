# When a cabin door shares a download with a table

The aft cabin file contains moving door leaves, fixed passage trim and passenger tables. An encoding that improves one of those families can change how well Brotli compresses the other two. We measured the complete file each time.

**Study 635 recheck.** The revised aft file now falls from 252,716 bytes to 244,873 with the earlier treatment, then to 243,556 locally. The best separate template saves 69 more bytes across the five files. Using the dining furniture trial where it performs better raises that saving to 197 bytes. The original measurements follow.

![Aft cabin download sizes and the cost of two shared templates](plan-576.svg)

The [table trial](sprint560.md) brought the original 240,727 bytes down to 233,175. Encoding all three families together locally reaches **231,721 bytes**. That is another 1,454 bytes saved with no dependency on another region. Keep the [previous choices](sprint572.md) for the two other cabin files. These are offline measurements. The viewer continues to load the existing files.

## Is another request worthwhile?

We added seven table shapes to the 54 recurring door and trim shapes. The [2,315 trials](aft576.csv) cover five files for each of 463 choices. They include a local control, all single shapes, each distinct threshold for how many files use a shape, and every pair involving a table. Larger combinations remain open.

The strongest separate dictionary in that comparison costs 1,151 bytes. A visitor loading both the aft cabins and lower bridge region could save 518 and 796 bytes respectively before paying that cost. The extra download would save just 163 bytes overall. Either region alone loses.

We also compared the actual dictionary bytes with the pair from study 560. They match. Using that study’s dining-room encoding in the amidships service file saves another 128 bytes with those same two templates. **291 bytes** is the combined net saving across all three downloads. It would be easy to count the bridge file twice by adding the studies together.

## Verification

Run [the encoder](../viewer/check-503.mjs) with `--combined560 --browser560` and `--aft576 --browser576`, then [check 576](../viewer/check-576.mjs). The shared dictionary occupies 5,712 bytes before compression. For the winning pair the aft cabin reference data occupy 1,161,656 bytes during assembly, in addition to the model. The test restores the original bytes, including identities and geometry. Restoration timing excludes loading, allocation and drawing. The small extra benefit does not justify adding a network dependency.
