# Contributing to RMS Titanic

Research, archival transcription, 3D modeling, materials, viewer code, and review are all welcome. Human and AI-assisted contributions follow the same evidence and review requirements.

## Evidence belongs with each commit

Every new commit needs an `Evidence:` line explaining what supports the change and at least one `Source:` line containing a public HTTP or HTTPS URL. Put these in the body, including on merges, reverts and small fixes. Give each source its own line. Use direct links to historical material for historical claims. For code, deployment or documentation, link to the relevant specification, issue, test report, or a permanent link to the affected file at a supporting revision. Never include private review links, credentials or personal data.

Write a short subject in everyday language. An optional `Update:` line gives visitors a separate one-sentence summary for What’s New. Use a `Topic:` line to select Rooms, Routes, Exterior, Explorer, Research or Project. Source URLs appear publicly alongside the update.

### Show the change aboard

For a visible change, frame the feature in the explorer, then right-click and choose **Copy location**. While walking you can also use **Viewpoints → Copy location**. Paste the public explorer URL after a short label in the commit body. Use a separate line for each distinct place. A named viewpoint works too.

```text
View: Cabin D-38 | https://rmstitanic.app/explore/?start=D38
View: Rudder quadrant | https://rmstitanic.app/explore/?start=RUDDER355
```

Leave space around the feature, keep the horizon level and check the sightline with doors in their default positions. Reopen each link at desktop and phone widths. Check that it shows the change immediately. Use the public site address even if you captured the query string locally. The links show the current ship and may change as research advances.

Explicit views take precedence. Without them, What’s New uses up to three distinct walking or exterior starts from newly published studies in the research archive. It skips review screens and plans. Keep nonvisual updates free of unrelated views. To correct an older entry, add its full commit ID and views to `site/change-views.mjs`. Keep the evidence and sources with every update.

### Checking commits

Install the local check with `git config --local core.hooksPath .githooks` if you have no custom hooks. Otherwise call `node tools/evidence.mjs --message "$1"` from your commit-msg hook. Run `node tools/evidence.mjs` before opening a PR. CI checks all commits after `24535b2` without rewriting earlier history. The check validates structure. Reviewers still need to open the links and confirm support for each claim. Preserve the fields when squashing or merging.

Include the detailed evidence below in the same commit or point to a specific section of a tracked study in the commit body.

| Include | What a reviewer needs |
| --- | --- |
| Change | Deck, side, room or access ID, what changed and the previous and revised dimensions where applicable. |
| Source | Ship, date or revision, archive ID or stable link and exact sheet, figure, page or photograph detail. Identify the feature used to align the source with the model. |
| Confidence | Label each claim **documented**, **comparative** (another ship or configuration) or **inferred**. Explain conflicts, assumptions and what could disprove the choice. Keep inferred dimensions adjustable. |
| Verification | Show the source-to-model comparison, commands and results. For a route, give a reproducible start, both directions, adjacent boundaries and any checks still missing. |

For example, a commit revising the second-class dining saloon could include this body using the [Sprint 23 study](docs/sprint23.md#what-the-evidence-supports).

```text
D Deck, D044–D046 and D048. Set wall centres at 154.69 and 176.03 m aft
of the forecastle break. Model span 21.34 m.

Update: The second-class dining saloon now follows the inquiry’s 70-foot measurement.
Topic: Rooms
Source: https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php
Source: https://www.encyclopedia-titanica.org/passenger-accommodation.html
Evidence: docs/sprint23.md, “What the evidence supports”, D saloon row.
Documented: Titanic inquiry gives 70 ft (21.336 m).
Comparative: 1911 Shipbuilder account gives 71 ft.
Inferred: wall-centre interpretation and absolute position. Lining thickness open.
Checked: node viewer/check-23.mjs passed. See P4 seated and standing views.
```

For viewer-only changes, include reproduction steps and test results. For documentation or tooling, give the relevant source or check. Reviewers should request missing evidence before merging. A passing collision test establishes that a route works in the model. Historical access needs its own evidence.

## Credit in Git

Commit with your name and an email linked to your GitHub account. Use your GitHub-provided private commit address if you prefer. Add a `Co-authored-by: Name <email>` trailer for each person who co-authored the work, using the address they provide. Preserve author trailers when squashing. [GitHub commit attribution](https://docs.github.com/en/pull-requests/how-tos/commit-changes/creating-a-commit-with-multiple-authors).

For work contributed by Lumo Craftworks LLC, add `Contributed-by: Lumo Craftworks LLC` to the commit message alongside the individual author credit. Note substantive AI assistance in the commit or pull request. Record archival and asset credits in the source register or related research notes, where they stay with the material.

GitHub can also display an organization badge on signed commits using an `on-behalf-of:` trailer. GitHub requires organization membership and commit and organization email addresses in a domain verified by the organization. [GitHub organization attribution](https://docs.github.com/en/pull-requests/how-tos/commit-changes/creating-a-commit-with-multiple-authors#creating-a-commit-on-behalf-of-an-organization).

## Keep walking routes responsive

After exporting from Blender, run `npm run build -- --static` before pushing geometry changes. The Pages build runs the same check. It warns at 90% of each limit and stops publication above the limit.

| Geometry | Decoded MiB | Estimated gzip MiB | Triangles |
| --- | ---: | ---: | ---: |
| One streamed file | 24 | 5 | 500,000 |
| Required pieces in one region at any walking height | 52 | 10 | 1,050,000 |
| Shared ship shell | 48 | 9 | 900,000 |

The [streaming build](docs/sprint296.md) writes a delivery copy to `dist/pages/explore`. Keep the original geometry and triangle count for the decoded limits and use the delivered GLB for transfer size. Run `node viewer/check-296.mjs` and `node viewer/verify-225.mjs --published` after the static build. Copying the local inspection files over the published folder would undo the compression.

Keep batches local to a deck and region. Blender automatically assigns whole objects in the bridge, amidships and after regions by elevation. A batch spanning many decks loads at every height. Separate those batches at the source and keep moving assemblies intact. Put small decorative fittings in room or close-detail groups. Reserve the shared shell for shipwide geometry.

If a check fails, use the reported file or region to find the expensive geometry. Check the affected route at 1× and 6× in both directions with an empty browser cache, including adjacent stairs. Record loading stops and visible gaps with the contribution. Changes to limits should include before-and-after measurements in Chrome and Safari or WebKit.

## Running parallel sprints

Start each thread from the same recorded commit on its own branch and
[linked worktree](https://git-scm.com/docs/git-worktree). Assign an owner to each
module and list shared files before editing. For example, one thread can study
the bridge, a second can work on machinery and a third can test viewer controls.
Give each study a distinct notes file and image directory. Agree on coordinates,
IDs and interfaces before splitting work that crosses decks.

Run `npm ci` in each checkout. Generate local assets for testing and give each
preview its own port, for example `npm start -- 127.0.0.1 4177`. Share the commit,
source links, test results and remaining uncertainties with the integration thread.
Sign commits with the evidence above. Keep generated changes to
`exterior/Outfit.blend` and the ship-wide window inventory out of parallel branches.

One integrator reconciles shared controls and route changes, rebuilds the combined
model and inventory, runs the full checks and reviews the affected views before
publishing. Rebuild binary files from the merged source if branches disagree.

## Preparing a contribution

1. Define the scope by deck, frame range, and compartment or object. In an issue or pull request, link nearby sections and state which boundaries, stairs, and openings need to align.
2. Register sources before committing to geometry. Record the ship, date and revision where known, archival identifier, and the location of the relevant detail within the source. Record discrepancies and missing evidence as they arise.
3. Submit the editable Blender source, the material inputs, and instructions for reproducing the web export. Include an annotated drawing comparison or a written mapping to the relevant dimensions, plus views from normal visitor eye height. Follow the [asset standards](docs/asset-standards.md).
4. Describe original work and list external inputs with credit and redistribution terms. Include generative tools and the affected assets where applicable. A human contributor is responsible for verifying dimensions, provenance, and output. A generated image or model does not establish a historical claim.
5. Ask reviewers to check the evidence, fit with neighboring sections, close-up appearance, and browser behavior. Where a change affects a doorway, stair, or section boundary, walk through it in the viewer and include the result.

Original contributions are submitted under the [MIT license](LICENSE). Link archival scans when redistribution terms are uncertain. Keep working copies in `research-local/`, which Git ignores.

## Room and doorway evidence

Record room use, boundaries, connections, opening type, glazing, hinge side and furnishings as separate claims. Cite the vessel, date, drawing or photograph identifier, URL and the specific place to examine. Mark estimates explicitly. Preserve differences between decks and sides unless the sources establish repetition. See [Study 53](docs/sprint53.md) for the review method and examples.

When changing openings, check both faces and both approaches with the door open and closed. Regenerate the assembly schedule with `node viewer/door-audit.mjs --write` and the comparison register with `python3 plan/openings53.py --write`. Review the diff and run `node viewer/check-53.mjs`. A missing register link is a research question. Do not add a duplicate door solely to satisfy symmetry.

### Recording whole-space reviews

Use the [six checks](docs/sprint69.md) when changing a space. Regenerate the
[progress register](docs/spaces/progress69.csv) with the current export and
commit the affected rows. Add dated, source-backed decisions to
[reviews69.csv](docs/spaces/reviews69.csv). Recheck prior decisions when
a wall, opening, fixture or historical interpretation changes. Keep
uncertain details visible in the study even after a successful walk.
