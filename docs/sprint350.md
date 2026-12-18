# Study 350 · Compare the same C Deck cabin in two layouts

Enter [C-95 on the main ship](https://rmstitanic.app/explore/?start=C95) and open **Viewpoints**. Choose **Compare C-95 in the C Deck trial**. The [comparison](https://rmstitanic.app/research/c-deck-323/?cabin=C-95) opens inside that room. Use the main ship link beside Research to go back. Try C-55 for the sitting room beside the communicating bath suite.

The cabin number is the common reference. The [White Star passenger plan](https://shiphistory.org/first-class-deck-plan-steamship-titanic/) and [court exhibit 14b](https://catalog.archives.gov/id/5722336) locate adjacent rooms differently from the original model in places. Reusing raw coordinates would place some visitors inside fittings or in a neighbouring room. Each viewer therefore uses its own tested arrival point. The links do not transfer eye direction or door states.

## Limits and checks

* The [extended comparison](sprint356.md) provides 79 numbered destinations. The study remains separate from the streamed ship. Only the published explorer offers the link in its viewpoint menu. The local standalone GLB viewer has no dependency on the research site.
* The comparison accepts a named cabin from its register. An unknown cabin opens the ordinary plan. The link back is hidden on the plan and in unpaired spaces.
* Run `node viewer/check-323.mjs --publish` to check the comparison starts against the shared list and door sweeps. Serve `dist/pages` on loopback port 4380 and run `node viewer/test-350.mjs` to verify the main ship labels and both browser directions at desktop and phone widths.
