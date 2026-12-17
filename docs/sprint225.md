# Study 225 · Restoring publication and crossing the forecastle

## Publication checks

The [first failure](https://github.com/lumocraftworks/titanic/actions/runs/50113917974) and [second failure](https://github.com/lumocraftworks/titanic/actions/runs/50122523516) both stopped during the static build before a Pages artifact was uploaded. The runner measured 9.16 MiB gzip for the shared shell against 9 MiB. The older 9d8ff43 site remained available. In the initial browser walk on E Deck all 25 requested model responses succeeded. This does not rule out streaming delays on other devices or routes.

Keep the existing [budgets](../CONTRIBUTING.md). [Study 226](sprint226.md) moves the expense closer to the visitor. Run the static build, then `node viewer/verify-225.mjs` to validate every required geometry file, including the new aft promenade, and compare every decompressed Brotli payload byte for byte. The local server refreshes its list of allowed deck packages after a rebuild introduces a new one. For the published site run `node viewer/verify-225.mjs https://rmstitanic.app/explore/` from the published revision. Check the build identifier and file headers, then repeat the [interactive tests](sprint228.md). Headers alone do not prove a walk works.

## Stepping over low gear

At **CHAIN225**, walk straight across the straight cable lead. Repeat both directions on both sides. The [windlass and compressor evidence](sprint99.md) supports the equipment arrangement. The new crossing widths and eye movement are visitor aids. They make no claim about safe or permitted work practices aboard Titanic.

The former collision rectangles blocked each entire rod and cable. Keep the raised tongue, stoppers, hawse mouths, windlass controls and rod joints solid. Divide the brake linkage at 17.61 and 19.42 m forward of the break and allow the straight portion of the trough centered 24.513 m forward. Retain the existing walking margin beside each end. The body rises slightly and smoothly across the gear without changing deck elevation. No general height exception applies to low railings, hatch surrounds, the anchor well or the breakwater.

Run `node viewer/check-225.mjs`. The 820 downward probes sampled peaks of 296 mm at the linkage and 440 mm at the cable. The 350 and 460 mm test ceilings apply only to those nominated spans. The checks cover 120 directional passes at 1×, 3× and 6× and verify the adjacent barriers.
