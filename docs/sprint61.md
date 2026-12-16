# Sprint 61 · Searchable research and stationary inspection

Open Research archive from the home page, What’s New or the Viewpoints
menu. Search across studies, select a sprint and share the resulting URL.
Expand a result to follow original and revised notes, individual commits
and direct source URLs. Results show a matching passage when possible.
For example [Study 20](sprint20.md) directs readers to the revised smoking
room dimensions in [Study 21](sprint21.md).

## Retrospective index for 01–08

These are the earliest committed versions of each subject study. Their
titles support the grouping. The first four share a checkpoint and their
individual sprint boundaries are uncertain.

| Sprint | Original notes |
| --- | --- |
| 01 | [Exterior](https://github.com/lumocraftworks/titanic/blob/3a1b374/docs/exterior.md) and [forecastle](https://github.com/lumocraftworks/titanic/blob/3a1b374/docs/forecastle.md) |
| 02 | [Routes](https://github.com/lumocraftworks/titanic/blob/3a1b374/docs/routes.md) |
| 03 | [Hull form](https://github.com/lumocraftworks/titanic/blob/3a1b374/docs/form.md) |
| 04 | [Raised decks](https://github.com/lumocraftworks/titanic/blob/3a1b374/docs/raised-decks.md) |
| 05 | [Fittings](https://github.com/lumocraftworks/titanic/blob/82988d0/docs/fittings.md) |
| 06 | [Deck equipment](https://github.com/lumocraftworks/titanic/blob/726f990/docs/outfit.md) |
| 07 | [Foredeck](https://github.com/lumocraftworks/titanic/blob/3f78d69/docs/foredeck.md) |
| 08 | [Openings](https://github.com/lumocraftworks/titanic/blob/a44bfd5/docs/skin.md) |

## Scope and verification

Run `npm run news` after committing, then `node site/test-research.mjs`.
The generator uses [Git’s committed tree](https://git-scm.com/docs/git-ls-tree)
and file histories. Local observations, attachments and untracked research
stay out of the index. The test checks the newest numbered study, touch
and keyboard access, source links, mobile width, corrections and empty
results. Supply the local archive URL as the test argument to check
[shareable filters](https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState).

A confidence term is quoted from the paragraph when recognized. It can
describe just one feature within that paragraph. Direct links apply to
the study as a whole. The index flags absent studies and missing URLs.
It cannot establish that every claim is sourced, detect all superseded
claims or reconstruct undocumented decisions. Later studies are suggested
from explicit cross-references. Viewpoints cover selected studies only.

The viewer now stores the last eye position for each streamed group.
Turning in place skips unchanged distance checks while door state keeps
updating. Movement, a change of height and new groups trigger a fresh
check. Run `node viewer/check-16.mjs` to verify zero repeated calls on
the monitored frame bounds and a new test after moving. Also run
`node viewer/check-17.mjs` and `node viewer/check-skin.mjs`. This measures
work avoided, without claiming a particular frame rate or download speed.

The integrated index includes the counter and hull-marking studies with Sprint 56. The links for 58, 59 and 60 open Hawse, BERTH59 and HALL respectively.

![Research archive filtered to third-class cabins](views/review61/research61.jpg)
